using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Gaps.GetGapCount;

public static class GetGapCountEndpoint
{
    public static void MapGetGapCount(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/gaps/count", async (
                Guid workspaceId,
                GetGapCountHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetGapCountQuery(workspaceId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetGapCount")
            .Produces<GetGapCountResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
