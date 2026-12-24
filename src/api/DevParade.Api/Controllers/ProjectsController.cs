using DevParade.Api.Models;
using DevParade.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DevParade.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class ProjectsController(GitHubProjectsService projectsService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<ProjectResponse>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status502BadGateway)]
    public async Task<ActionResult<IReadOnlyList<ProjectResponse>>> GetProjects(CancellationToken cancellationToken)
    {
        try
        {
            var projects = await projectsService.GetProjectsAsync(cancellationToken);
            return Ok(projects);
        }
        catch (HttpRequestException)
        {
            return Problem(
                title: "GitHub projects are temporarily unavailable.",
                statusCode: StatusCodes.Status502BadGateway);
        }
    }
}
