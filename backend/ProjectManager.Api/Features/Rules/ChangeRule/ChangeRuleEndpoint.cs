using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Rules.ChangeRule;

public static class ChangeRuleEndpoint
{
    public static void MapChangeRule(this IEndpointRouteBuilder app) =>
        app.MapPut("/api/workspaces/{workspaceId:guid}/rules/{ruleId:guid}", async (
                Guid workspaceId,
                Guid ruleId,
                ChangeRuleRequest request,
                ChangeRuleHandler handler,
                CancellationToken ct) =>
            {
                var parts = new RuleParts(
                    request.PropertyId,
                    request.RelationshipId,
                    request.Side,
                    request.ConditionPropertyId,
                    request.ConditionValue);
                var result = await handler.Handle(new ChangeRuleCommand(workspaceId, ruleId, parts), ct);
                return result.ToHttpResult();
            })
            .WithName("ChangeRule")
            .RequireModeller()
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
