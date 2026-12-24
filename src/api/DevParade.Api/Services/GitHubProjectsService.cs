using System.Net.Http.Json;
using System.Text.Json.Serialization;
using DevParade.Api.Models;
using Microsoft.Extensions.Caching.Memory;

namespace DevParade.Api.Services;

public sealed class GitHubProjectsService(
    HttpClient httpClient,
    IConfiguration configuration,
    IMemoryCache cache,
    ILogger<GitHubProjectsService> logger)
{
    private const string CacheKey = "github-selected-projects";
    private static readonly TimeSpan CacheDuration = TimeSpan.FromMinutes(10);

    public async Task<IReadOnlyList<ProjectResponse>> GetProjectsAsync(CancellationToken cancellationToken)
    {
        if (cache.TryGetValue(CacheKey, out ProjectResponse[]? cachedProjects) && cachedProjects is not null)
        {
            return cachedProjects;
        }

        var repositories = configuration.GetSection("GitHub:Repositories").GetChildren();
        var projectTasks = repositories.Select(async repository =>
        {
            var owner = repository["Owner"];
            var name = repository["Name"];
            if (string.IsNullOrWhiteSpace(owner) || string.IsNullOrWhiteSpace(name))
            {
                throw new InvalidOperationException("Every GitHub repository needs an owner and name.");
            }

            var repositoryUrl = $"https://github.com/{owner}/{name}";
            try
            {
                var response = await httpClient.GetFromJsonAsync<GitHubRepository>(
                    $"repos/{Uri.EscapeDataString(owner)}/{Uri.EscapeDataString(name)}",
                    cancellationToken);

                if (response is null)
                {
                    throw new HttpRequestException($"GitHub returned no data for {owner}/{name}.");
                }

                return new ProjectResponse(
                    Id: $"{owner}/{name}",
                    Name: response.Name,
                    Description: string.IsNullOrWhiteSpace(response.Description)
                        ? "Project details are coming soon."
                        : response.Description,
                    Language: response.Language,
                    RepositoryUrl: response.HtmlUrl,
                    DemoUrl: string.IsNullOrWhiteSpace(response.Homepage) ? null : response.Homepage);
            }
            catch (HttpRequestException exception) when (exception.StatusCode is null)
            {
                logger.LogWarning("GitHub could not be reached for {Repository}; showing its repository link instead.", $"{owner}/{name}");
                return new ProjectResponse(
                    Id: $"{owner}/{name}",
                    Name: name,
                    Description: "Open the repository to learn more about this project.",
                    Language: null,
                    RepositoryUrl: repositoryUrl,
                    DemoUrl: null);
            }
        });

        var projects = await Task.WhenAll(projectTasks);
        cache.Set(CacheKey, projects, CacheDuration);
        return projects;
    }

    private sealed record GitHubRepository(
        [property: JsonPropertyName("name")] string Name,
        [property: JsonPropertyName("description")] string? Description,
        [property: JsonPropertyName("language")] string? Language,
        [property: JsonPropertyName("html_url")] string HtmlUrl,
        [property: JsonPropertyName("homepage")] string? Homepage);
}
