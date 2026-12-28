using System.Security.Claims;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Workspaces.GetWorkspaces;

public static class GetWorkspacesEndpoint
{
    public static void MapGetWorkspaces(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces", async (
                ClaimsPrincipal principal,
                GetWorkspacesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetWorkspacesQuery(principal.GetUserId()), ct);
                return result.ToHttpResult();
            })
            .WithName("GetWorkspaces")
            .Produces<GetWorkspacesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized);
}
