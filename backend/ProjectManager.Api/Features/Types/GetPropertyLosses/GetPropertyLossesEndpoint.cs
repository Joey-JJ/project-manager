using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetPropertyLosses;

public static class GetPropertyLossesEndpoint
{
    public static void MapGetPropertyLosses(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}/losses", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                GetPropertyLossesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetPropertyLossesQuery(workspaceId, typeId, propertyId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetPropertyLosses")
            .RequireModeller()
            .Produces<GetPropertyLossesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
