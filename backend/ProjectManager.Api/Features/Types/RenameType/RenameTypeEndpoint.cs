using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.RenameType;

public static class RenameTypeEndpoint
{
    public static void MapRenameType(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                RenameTypeRequest request,
                RenameTypeHandler handler,
                CancellationToken ct) =>
            {
                var command = new RenameTypeCommand(workspaceId, typeId, request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("RenameType")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
