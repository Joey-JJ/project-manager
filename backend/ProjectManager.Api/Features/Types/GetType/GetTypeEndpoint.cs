using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetType;

public static class GetTypeEndpoint
{
    public static void MapGetType(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}", async (
                Guid workspaceId,
                Guid typeId,
                GetTypeHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetTypeQuery(workspaceId, typeId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetType")
            .Produces<GetTypeResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
