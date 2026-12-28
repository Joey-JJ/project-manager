using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.RenameOption;

public static class RenameOptionEndpoint
{
    public static void MapRenameOption(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}/options/{optionId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                Guid optionId,
                RenameOptionRequest request,
                RenameOptionHandler handler,
                CancellationToken ct) =>
            {
                var command = new RenameOptionCommand(workspaceId, typeId, propertyId, optionId, request.Name);
                var result = await handler.Handle(command, ct);
                return result.ToHttpResult();
            })
            .WithName("RenameOption")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
