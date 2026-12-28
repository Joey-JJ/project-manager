namespace ProjectManager.Api.Features.Rules.DeleteRule;

public record DeleteRuleCommand(Guid WorkspaceId, Guid RuleId);
