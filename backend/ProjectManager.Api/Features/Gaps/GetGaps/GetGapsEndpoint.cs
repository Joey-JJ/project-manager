using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Gaps.GetGaps;

public static class GetGapsEndpoint
{
    public static void MapGetGaps(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/gaps", async (
                Guid workspaceId,
                Guid? entityId,
                GetGapsHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetGapsQuery(workspaceId, entityId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetGaps")
            .Produces<GetGapsResponse>()
            .ProducesProblem(StatusCodes.Status400BadRequest)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
