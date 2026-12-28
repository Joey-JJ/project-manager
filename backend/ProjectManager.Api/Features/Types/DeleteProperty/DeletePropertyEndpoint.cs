using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.DeleteProperty;

public static class DeletePropertyEndpoint
{
    public static void MapDeleteProperty(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                DeletePropertyHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeletePropertyCommand(workspaceId, typeId, propertyId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteProperty")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
