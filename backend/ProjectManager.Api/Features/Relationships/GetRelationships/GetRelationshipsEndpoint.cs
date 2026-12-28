using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.GetRelationships;

public static class GetRelationshipsEndpoint
{
    public static void MapGetRelationships(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/relationships", async (
                Guid workspaceId,
                GetRelationshipsHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetRelationshipsQuery(workspaceId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetRelationships")
            .Produces<GetRelationshipsResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
