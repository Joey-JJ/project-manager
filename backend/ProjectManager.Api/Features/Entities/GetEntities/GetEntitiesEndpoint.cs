using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.GetEntities;

public static class GetEntitiesEndpoint
{
    public static void MapGetEntities(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/entities", async (
                Guid workspaceId,
                Guid typeId,
                GetEntitiesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetEntitiesQuery(workspaceId, typeId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetEntities")
            .Produces<GetEntitiesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
