using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetOptionLosses;

public static class GetOptionLossesEndpoint
{
    public static void MapGetOptionLosses(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types/{typeId:guid}/properties/{propertyId:guid}/options/{optionId:guid}/losses", async (
                Guid workspaceId,
                Guid typeId,
                Guid propertyId,
                Guid optionId,
                GetOptionLossesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetOptionLossesQuery(workspaceId, typeId, propertyId, optionId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetOptionLosses")
            .RequireModeller()
            .Produces<GetOptionLossesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
