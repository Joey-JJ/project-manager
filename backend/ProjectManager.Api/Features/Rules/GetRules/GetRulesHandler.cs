using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Rules.GetRules;

/// <summary>All rules in the workspace, grouped by type and then in the order they were added.</summary>
public class GetRulesHandler(AppDbContext db)
{
    public async Task<Result<GetRulesResponse>> Handle(GetRulesQuery query, CancellationToken ct)
    {
        var rows = await (
                from rule in db.Rules
                join type in db.EntityTypes on rule.EntityTypeId equals type.Id
                where type.WorkspaceId == query.WorkspaceId
                // New IDs are always higher than earlier ones
                orderby type.Name, rule.Id
                select new
                {
                    Rule = rule,
                    TypeName = type.Name,
                    Property = db.Properties
                        .Where(p => p.Id == rule.PropertyId)
                        .Select(p => new RequiredProperty(p.Id, p.Name))
                        .SingleOrDefault(),
                    Relationship = (
                            from relationship in db.Relationships
                            join source in db.EntityTypes on relationship.SourceTypeId equals source.Id
                            join target in db.EntityTypes on relationship.TargetTypeId equals target.Id
                            where relationship.Id == rule.RelationshipId
                            select new RequiredRelationship(
                                relationship.Id,
                                rule.Side!.Value, // Always filled in together with the relationship
                                relationship.Name,
                                relationship.InverseName,
                                new ConnectedType(source.Id, source.Name),
                                new ConnectedType(target.Id, target.Name)))
                        .SingleOrDefault(),
                    ConditionPropertyName = db.Properties
                        .Where(p => p.Id == rule.ConditionPropertyId)
                        .Select(p => p.Name)
                        .SingleOrDefault(),
                    ConditionOptionName = db.Options
                        .Where(o => o.Id == rule.ConditionOptionId)
                        .Select(o => o.Name)
                        .SingleOrDefault(),
                })
            .AsNoTracking()
            .ToListAsync(ct);

        // Not part of the query, because the database can't write a value as text
        var rules = rows.Select(row => new RuleDetails(
            row.Rule.Id,
            row.Rule.EntityTypeId,
            row.TypeName,
            row.Property,
            row.Relationship,
            row.Rule is { ConditionPropertyId: { } propertyId } rule
                && rule.ConditionToText() is { } value
                && row.ConditionPropertyName is { } propertyName
                ? new ConditionDetails(propertyId, propertyName, value, row.ConditionOptionName)
                : null));

        return new GetRulesResponse([.. rules]);
    }
}
