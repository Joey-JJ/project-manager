using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.ReorderOptions;

public static class ReorderOptionsEndpoint
{
    public static void MapReorderOptions(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}/options/order", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                ReorderOptionsRequest request,
                ReorderOptionsHandler handler,
                CancellationToken ct) =>
            {
                var command = new ReorderOptionsCommand(workspaceId, typeId, propertyId, request.OptionIds);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("ReorderOptions")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
