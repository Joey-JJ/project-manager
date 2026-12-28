using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Members.ChangeMemberRole;

public static class ChangeMemberRoleEndpoint
{
    public static void MapChangeMemberRole(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/members/{userId:guid}/role", async (
                Guid workspaceId,
                Guid userId,
                ChangeMemberRoleRequest request,
                ChangeMemberRoleHandler handler,
                CancellationToken ct) =>
            {
                var command = new ChangeMemberRoleCommand(workspaceId, userId, request.Role);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("ChangeMemberRole")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status400BadRequest)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
