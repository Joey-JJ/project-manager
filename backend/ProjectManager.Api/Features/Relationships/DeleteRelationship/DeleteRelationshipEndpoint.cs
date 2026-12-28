using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.DeleteRelationship;

public static class DeleteRelationshipEndpoint
{
    public static void MapDeleteRelationship(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/relationships/{relationshipId:guid}", async (
                Guid workspaceId,
                Guid relationshipId,
                DeleteRelationshipHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeleteRelationshipCommand(workspaceId, relationshipId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteRelationship")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
