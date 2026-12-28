using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.RenameProperty;

public static class RenamePropertyEndpoint
{
    public static void MapRenameProperty(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                RenamePropertyRequest request,
                RenamePropertyHandler handler,
                CancellationToken ct) =>
            {
                var command = new RenamePropertyCommand(workspaceId, typeId, propertyId, request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("RenameProperty")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
