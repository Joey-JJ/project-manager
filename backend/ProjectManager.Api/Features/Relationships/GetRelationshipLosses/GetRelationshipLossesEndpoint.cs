using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.GetRelationshipLosses;

public static class GetRelationshipLossesEndpoint
{
    public static void MapGetRelationshipLosses(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/relationships/{relationshipId:guid}/losses", async (
                Guid workspaceId,
                Guid relationshipId,
                GetRelationshipLossesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetRelationshipLossesQuery(workspaceId, relationshipId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetRelationshipLosses")
            .RequireModeller()
            .Produces<GetRelationshipLossesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
