using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.DeleteEntity;

public static class DeleteEntityEndpoint
{
    public static void MapDeleteEntity(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/entities/{entityId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid entityId,
                DeleteEntityHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeleteEntityCommand(workspaceId, typeId, entityId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteEntity")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
