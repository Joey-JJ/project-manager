using ProjectManager.Api.Common.Auth;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Rules.CreateRule;

public static class CreateRuleEndpoint
{
    public static void MapCreateRule(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/workspaces/{workspaceId:guid}/rules", async (
                Guid workspaceId,
                CreateRuleRequest request,
                CreateRuleHandler handler,
                CancellationToken ct) =>
            {
                var parts = new RuleParts(
                    request.PropertyId,
                    request.RelationshipId,
                    request.Side,
                    request.ConditionPropertyId,
                    request.ConditionValue);
                var result = await handler.Handle(new CreateRuleCommand(workspaceId, parts), ct);
                return result.ToHttpResult();
            })
            .WithName("CreateRule")
            .RequireModeller()
            .Produces<CreateRuleResponse>()
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status409Conflict);
}
