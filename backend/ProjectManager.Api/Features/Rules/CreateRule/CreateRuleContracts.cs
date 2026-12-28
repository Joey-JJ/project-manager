using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Rules.CreateRule;

/// <summary>Either a property, or a relationship with one of its sides and an optional condition.</summary>
/// <param name="PropertyId">The property that every entity must have a value for.</param>
/// <param name="RelationshipId">The relationship that every entity must have at least one link for.</param>
/// <param name="Side">The side of the relationship that the rule applies to.</param>
/// <param name="ConditionPropertyId">The choice or yes/no property of the linked entity that the condition compares.</param>
/// <param name="ConditionValue">What the value must be: the ID of an option, "yes" or "no".</param>
public record CreateRuleRequest(
    Guid? PropertyId = null,
    Guid? RelationshipId = null,

    [EnumDataType(typeof(Side), ErrorMessage = "Choose one of the sides.")]
    Side? Side = null,

    Guid? ConditionPropertyId = null,
    string? ConditionValue = null);

public record CreateRuleCommand(Guid WorkspaceId, RuleParts Parts);

public record CreateRuleResponse(Guid Id);
