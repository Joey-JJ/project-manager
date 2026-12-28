namespace ProjectManager.Api.Domain;

/// <summary>
/// What a modeller puts a rule together from: either a property, or a relationship with an optional condition.
/// </summary>
/// <param name="PropertyId">The property that every entity must have a value for.</param>
/// <param name="RelationshipId">The relationship that every entity must have at least one link for.</param>
/// <param name="Side">The side of the relationship that the rule applies to.</param>
/// <param name="ConditionPropertyId">The property of the linked entity that the condition compares.</param>
/// <param name="ConditionValue">What the value must be, written as <see cref="Value.Parse"/> expects.</param>
public record RuleParts(
    Guid? PropertyId, Guid? RelationshipId, Side? Side, Guid? ConditionPropertyId, string? ConditionValue);
