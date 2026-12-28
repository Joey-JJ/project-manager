using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Members.AddMember;

public static class AddMemberEndpoint
{
    public static void MapAddMember(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/members", async (
                Guid workspaceId,
                AddMemberRequest request,
                AddMemberHandler handler,
                CancellationToken ct) =>
            {
                var command = new AddMemberCommand(workspaceId, request.Email, request.Role);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("AddMember")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
