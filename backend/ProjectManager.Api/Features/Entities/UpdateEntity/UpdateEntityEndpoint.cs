using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.UpdateEntity;

public static class UpdateEntityEndpoint
{
    public static void MapUpdateEntity(this IEndpointRouteBuilder app) =>
        app.MapPatch("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/entities/{entityId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid entityId,
                UpdateEntityRequest request,
                UpdateEntityHandler handler,
                CancellationToken ct) =>
            {
                var command = new UpdateEntityCommand(workspaceId, typeId, entityId, request.Name, request.Values);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("UpdateEntity")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
