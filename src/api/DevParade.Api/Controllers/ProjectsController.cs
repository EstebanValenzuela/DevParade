using DevParade.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace DevParade.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class ProjectsController : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<ProjectResponse>), StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<ProjectResponse>> GetProjects()
    {
        // Repository selection and GitHub synchronization will be added in a later step.
        return Ok(Array.Empty<ProjectResponse>());
    }
}
