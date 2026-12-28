using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Rules.GetRules;

public static class GetRulesEndpoint
{
    public static void MapGetRules(this IEndpointRouteBuilder app) =>
        app.MapGet("/api/workspaces/{workspaceId:guid}/rules", async (
                Guid workspaceId,
                GetRulesHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new GetRulesQuery(workspaceId), ct);
                return result.ToHttpResult();
            })
            .WithName("GetRules")
            .Produces<GetRulesResponse>()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
