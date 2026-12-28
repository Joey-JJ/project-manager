using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Rules.DeleteRule;

public static class DeleteRuleEndpoint
{
    public static void MapDeleteRule(this IEndpointRouteBuilder app) =>
        app.MapDelete("/api/workspaces/{workspaceId:guid}/rules/{ruleId:guid}", async (
                Guid workspaceId,
                Guid ruleId,
                DeleteRuleHandler handler,
                CancellationToken ct) =>
            {
                var result = await handler.Handle(new DeleteRuleCommand(workspaceId, ruleId), ct);
                return result.ToHttpResult();
            })
            .WithName("DeleteRule")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);
}
