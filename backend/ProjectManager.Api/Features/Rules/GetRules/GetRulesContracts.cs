using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Rules.GetRules;

public record GetRulesQuery(Guid WorkspaceId);

public record GetRulesResponse(IReadOnlyList<RuleDetails> Rules);

/// <summary>A rule with the names that are needed to show it as a sentence.</summary>
/// <param name="Id">The rule's ID.</param>
/// <param name="TypeId">The type whose entities must meet the rule.</param>
/// <param name="TypeName">The name of that type.</param>
/// <param name="Property">The property that every entity must have a value for, or null.</param>
/// <param name="Relationship">The relationship that every entity must have at least one link for, or null.</param>
/// <param name="Condition">Which linked entities count, or null if they all do. Only with a relationship.</param>
public record RuleDetails(
    Guid Id,
    Guid TypeId,
    string TypeName,
    RequiredProperty? Property,
    RequiredRelationship? Relationship,
    ConditionDetails? Condition);

public record RequiredProperty(Guid Id, string Name);

/// <param name="Id">The relationship's ID.</param>
/// <param name="Side">The side that the rule applies to. The linked entities are on the other side.</param>
/// <param name="Name">How it reads from the source to the target.</param>
/// <param name="InverseName">How it reads from the target to the source, if the modeller gave it one.</param>
/// <param name="Source">The type on the source's side.</param>
/// <param name="Target">The type on the target's side.</param>
public record RequiredRelationship(
    Guid Id, Side Side, string Name, string? InverseName, ConnectedType Source, ConnectedType Target);

public record ConnectedType(Guid TypeId, string TypeName);

/// <param name="PropertyId">The property of the linked entity that is compared.</param>
/// <param name="PropertyName">The name of that property.</param>
/// <param name="Value">What the value must be: the ID of an option, "yes" or "no".</param>
/// <param name="OptionName">The name of the option, or null for a yes/no property.</param>
public record ConditionDetails(Guid PropertyId, string PropertyName, string Value, string? OptionName);
