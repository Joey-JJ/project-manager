using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.DeleteType;

public static class DeleteTypeEndpoint
{
    public static void MapDeleteType(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                DeleteTypeHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeleteTypeCommand(workspaceId, typeId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteType")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
