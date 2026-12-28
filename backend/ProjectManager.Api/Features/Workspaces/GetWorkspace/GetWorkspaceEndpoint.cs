using System.Security.Claims;
using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Workspaces.GetWorkspace;

public static class GetWorkspaceEndpoint
{
    public static void MapGetWorkspace(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}", async (
                Guid workspaceId,
                ClaimsPrincipal principal,
                GetWorkspaceHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetWorkspaceQuery(workspaceId, principal.GetUserId()), ct);
                return result.ToHttpResult();
            })
            .WithName("GetWorkspace")
            .Produces<GetWorkspaceResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
