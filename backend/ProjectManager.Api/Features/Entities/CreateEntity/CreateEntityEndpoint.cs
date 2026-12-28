using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.CreateEntity;

public static class CreateEntityEndpoint
{
    public static void MapCreateEntity(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/entities", async (
                Guid workspaceId,
                Guid typeId,
                CreateEntityRequest request,
                CreateEntityHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreateEntityCommand(workspaceId, typeId, request.Name, request.Values);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateEntity")
            .Produces<CreateEntityResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
