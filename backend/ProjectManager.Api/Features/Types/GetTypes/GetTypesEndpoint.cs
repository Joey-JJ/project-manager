using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Types.GetTypes;

public static class GetTypesEndpoint
{
    public static void MapGetTypes(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/types", async (
                Guid workspaceId,
                GetTypesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetTypesQuery(workspaceId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetTypes")
            .Produces<GetTypesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
