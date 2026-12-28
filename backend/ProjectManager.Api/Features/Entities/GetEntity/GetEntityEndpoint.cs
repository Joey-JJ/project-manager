using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.GetEntity;

public static class GetEntityEndpoint
{
    public static void MapGetEntity(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/entities/{entityId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid entityId,
                GetEntityHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetEntityQuery(workspaceId, typeId, entityId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetEntity")
            .Produces<GetEntityResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
