using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.DeleteOption;

public static class DeleteOptionEndpoint
{
    public static void MapDeleteOption(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}/options/{optionId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                Guid optionId,
                DeleteOptionHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeleteOptionCommand(workspaceId, typeId, propertyId, optionId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteOption")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
