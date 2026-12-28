using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.CreateProperty;

public static class CreatePropertyEndpoint
{
    public static void MapCreateProperty(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties", async (
                Guid workspaceId,
                Guid typeId,
                CreatePropertyRequest request,
                CreatePropertyHandler handler,
                CancellationToken ct) =>
            {
                var command = new CreatePropertyCommand(workspaceId, typeId, request.Name, request.PropertyType);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("CreateProperty")
            .RequireModeller()
            .Produces<CreatePropertyResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
