using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Domain;

/// <summary>
/// What complete information looks like for one entity type. It reports gaps and never blocks saving. It refers to the
/// model by ID, so renaming something loses nothing.
/// </summary>
/// <remarks>
/// A rule has a <see cref="PropertyId"/>, or a <see cref="RelationshipId"/> with a <see cref="Side"/>. Only the second
/// can have a condition, which is there when <see cref="ConditionPropertyId"/> is filled in.
/// </remarks>
public class Rule
{
    private Rule(Guid entityTypeId) => EntityTypeId = entityTypeId;

    public Guid Id { get; private set; }

    /// <summary>The type whose entities must meet the rule.</summary>
    public Guid EntityTypeId { get; private set; }

    /// <summary>The property that every entity must have a value for.</summary>
    public Guid? PropertyId { get; private set; }

    /// <summary>The relationship that every entity must have at least one link for.</summary>
    public Guid? RelationshipId { get; private set; }

    /// <summary>The side of the relationship that <see cref="EntityTypeId"/> is on. The linked entities are on the other.</summary>
    public Side? Side { get; private set; }

    /// <summary>The property of the linked entity that the condition compares.</summary>
    public Guid? ConditionPropertyId { get; private set; }

    /// <summary>What the value must be, if the condition is about a choice property.</summary>
    public Guid? ConditionOptionId { get; private set; }

    /// <summary>What the value must be, if the condition is about a yes/no property: true is yes.</summary>
    public bool? ConditionYesNo { get; private set; }

    /// <summary>Puts a rule together, if its parts exist in the model and fit each other.</summary>
    /// <param name="parts">What the modeller chose.</param>
    /// <param name="types">All types of the workspace, with their properties and options.</param>
    /// <param name="relationships">All relationships of the workspace.</param>
    public static Result<Rule> Create(
        RuleParts parts, IReadOnlyCollection<EntityType> types, IReadOnlyCollection<Relationship> relationships) =>
        parts switch
        {
            { PropertyId: { } propertyId, RelationshipId: null, Side: null, ConditionPropertyId: null, ConditionValue: null } =>
                RequireProperty(propertyId, types),
            { PropertyId: null, RelationshipId: { } relationshipId, Side: { } side } =>
                RequireRelationship(relationshipId, side, parts, types, relationships),
            _ => Error.Validation("Choose either a property, or a relationship and one of its sides."),
        };

    /// <summary>Makes this rule say the same as the other one.</summary>
    public void ReplaceWith(Rule other)
    {
        EntityTypeId = other.EntityTypeId;
        PropertyId = other.PropertyId;
        RelationshipId = other.RelationshipId;
        Side = other.Side;
        ConditionPropertyId = other.ConditionPropertyId;
        ConditionOptionId = other.ConditionOptionId;
        ConditionYesNo = other.ConditionYesNo;
    }

    public bool SaysTheSameAs(Rule other) =>
        EntityTypeId == other.EntityTypeId
        && PropertyId == other.PropertyId
        && RelationshipId == other.RelationshipId
        && Side == other.Side
        && ConditionPropertyId == other.ConditionPropertyId
        && ConditionOptionId == other.ConditionOptionId
        && ConditionYesNo == other.ConditionYesNo;

    /// <summary>What the value must be in the form that <see cref="Create"/> reads, or null without a condition.</summary>
    public string? ConditionToText() =>
        ConditionOptionId?.ToString() ?? (ConditionYesNo is { } yes ? yes ? Value.Yes : Value.No : null);

    private static Result<Rule> RequireProperty(Guid propertyId, IReadOnlyCollection<EntityType> types)
    {
        var type = types.SingleOrDefault(t => t.Properties.Any(p => p.Id == propertyId));

        return type is null
            ? Error.Validation("This property doesn't exist.", nameof(RuleParts.PropertyId))
            : new Rule(type.Id) { PropertyId = propertyId };
    }

    private static Result<Rule> RequireRelationship(
        Guid relationshipId,
        Side side,
        RuleParts parts,
        IReadOnlyCollection<EntityType> types,
        IReadOnlyCollection<Relationship> relationships)
    {
        var relationship = relationships.SingleOrDefault(r => r.Id == relationshipId);
        if (relationship is null)
            return Error.Validation("This relationship doesn't exist.", nameof(RuleParts.RelationshipId));

        Guard.Defined(side);
        var (typeId, linkedTypeId) = side == Domain.Side.Source
            ? (relationship.SourceTypeId, relationship.TargetTypeId)
            : (relationship.TargetTypeId, relationship.SourceTypeId);

        var rule = new Rule(typeId) { RelationshipId = relationshipId, Side = side };

        return parts is { ConditionPropertyId: null, ConditionValue: null }
            ? rule
            : rule.AddCondition(parts, types.Single(t => t.Id == linkedTypeId));
    }

    private Result<Rule> AddCondition(RuleParts parts, EntityType linkedType)
    {
        var property = linkedType.Properties.SingleOrDefault(p => p.Id == parts.ConditionPropertyId);
        if (property is null)
            return Error.Validation("This property doesn't exist.", nameof(RuleParts.ConditionPropertyId));

        // Only these have a few fixed values that belong to the model, so "is" says something useful about them
        if (property.PropertyType is not (PropertyType.Choice or PropertyType.YesNo))
        {
            return Error.Validation(
                "Choose a choice property or a yes/no property.", nameof(RuleParts.ConditionPropertyId));
        }

        if (string.IsNullOrWhiteSpace(parts.ConditionValue))
            return Error.Validation("Choose a value.", nameof(RuleParts.ConditionValue));

        return Value.Parse(property, parts.ConditionValue, new HashSet<Guid>()).Match<Result<Rule>>(
            value =>
            {
                ConditionPropertyId = property.Id;
                ConditionOptionId = value.OptionId;
                ConditionYesNo = value.YesNo;
                return this;
            },
            error => error with { Field = nameof(RuleParts.ConditionValue) });
    }
}
