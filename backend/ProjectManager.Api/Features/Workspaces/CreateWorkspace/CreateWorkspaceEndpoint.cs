using System.Security.Claims;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Workspaces.CreateWorkspace;

public static class CreateWorkspaceEndpoint
{
    public static void MapCreateWorkspace(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces", async (
                CreateWorkspaceRequest request,
                ClaimsPrincipal principal,
                CreateWorkspaceHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateWorkspaceCommand(principal.GetUserId(), request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateWorkspace")
            .Produces<CreateWorkspaceResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized);
}
