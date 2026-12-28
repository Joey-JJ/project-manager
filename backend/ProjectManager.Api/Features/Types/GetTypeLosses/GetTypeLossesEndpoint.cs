using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetTypeLosses;

public static class GetTypeLossesEndpoint
{
    public static void MapGetTypeLosses(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/losses", async (
                Guid workspaceId,
                Guid typeId,
                GetTypeLossesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetTypeLossesQuery(workspaceId, typeId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetTypeLosses")
            .RequireModeller()
            .Produces<GetTypeLossesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
