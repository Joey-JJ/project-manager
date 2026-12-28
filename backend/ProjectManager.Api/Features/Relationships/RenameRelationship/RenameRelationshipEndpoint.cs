using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.RenameRelationship;

public static class RenameRelationshipEndpoint
{
    public static void MapRenameRelationship(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/relationships/{relationshipId:guid}", async (
                Guid workspaceId,
                Guid relationshipId,
                RenameRelationshipRequest request,
                RenameRelationshipHandler handler,
                CancellationToken ct) =>
            {
                var command = new RenameRelationshipCommand(
                    workspaceId, relationshipId, request.Name, request.InverseName);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("RenameRelationship")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
