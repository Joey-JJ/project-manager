namespace ProjectManager.Api.Domain;

/// <summary>
/// One place where an entity doesn't meet a rule. It's always worked out from the model and the data, and never stored.
/// So it's gone as soon as the entity meets the rule.
/// </summary>
public class Gap
{
    public required Guid EntityId { get; init; }
    public required Guid RuleId { get; init; }

    /// <summary>
    /// Finds every gap that these entities have for these rules. It works on queries, so the database compares all of
    /// them at once and only the gaps are loaded.
    /// </summary>
    /// <param name="rules">The rules to check. Each one only looks at the entities of its own type.</param>
    /// <param name="entities">The entities to check.</param>
    /// <param name="values">The values of those entities, and of everything they're linked to.</param>
    /// <param name="links">The links of those entities.</param>
    public static IQueryable<Gap> Find(
        IQueryable<Rule> rules, IQueryable<Entity> entities, IQueryable<Value> values, IQueryable<Link> links)
    {
        var withoutValue =
            from rule in rules
            join entity in entities on rule.EntityTypeId equals entity.EntityTypeId
            where rule.PropertyId != null
                && !values.Any(v => v.EntityId == entity.Id && v.PropertyId == rule.PropertyId)
            select new Gap { EntityId = entity.Id, RuleId = rule.Id };

        // The sides are apart, because the database can look up the links of all entities at once for one side only
        var withoutLinkFromSource =
            from rule in rules
            join entity in entities on rule.EntityTypeId equals entity.EntityTypeId
            where rule.Side == Side.Source
                && !links.Any(l =>
                    l.RelationshipId == rule.RelationshipId
                    && l.SourceEntityId == entity.Id
                    && (rule.ConditionPropertyId == null
                        || values.Any(v =>
                            v.EntityId == l.TargetEntityId
                            && v.PropertyId == rule.ConditionPropertyId
                            // The one that the condition isn't about is null on both sides
                            && v.OptionId == rule.ConditionOptionId
                            && v.YesNo == rule.ConditionYesNo)))
            select new Gap { EntityId = entity.Id, RuleId = rule.Id };

        var withoutLinkFromTarget =
            from rule in rules
            join entity in entities on rule.EntityTypeId equals entity.EntityTypeId
            where rule.Side == Side.Target
                && !links.Any(l =>
                    l.RelationshipId == rule.RelationshipId
                    && l.TargetEntityId == entity.Id
                    && (rule.ConditionPropertyId == null
                        || values.Any(v =>
                            v.EntityId == l.SourceEntityId
                            && v.PropertyId == rule.ConditionPropertyId
                            && v.OptionId == rule.ConditionOptionId
                            && v.YesNo == rule.ConditionYesNo)))
            select new Gap { EntityId = entity.Id, RuleId = rule.Id };

        return withoutValue.Concat(withoutLinkFromSource).Concat(withoutLinkFromTarget);
    }
}
