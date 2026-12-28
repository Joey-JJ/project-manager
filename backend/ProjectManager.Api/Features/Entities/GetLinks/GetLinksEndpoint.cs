using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.GetLinks;

public static class GetLinksEndpoint
{
    public static void MapGetLinks(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/links", async (
                Guid workspaceId,
                Guid entityId,
                GetLinksHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetLinksQuery(workspaceId, entityId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetLinks")
            .Produces<GetLinksResponse>()
            .ProducesProblem(StatusCodes.Status400BadRequest)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
