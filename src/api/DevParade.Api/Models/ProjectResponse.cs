namespace DevParade.Api.Models;

public sealed record ProjectResponse(
    string Id,
    string Name,
    string Description,
    string? Language,
    string RepositoryUrl,
    string? DemoUrl);
