using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Rules.ChangeRule;

/// <summary>Makes a rule say something else. Everything about it can change, including the type it applies to.</summary>
public class ChangeRuleHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(ChangeRuleCommand command, CancellationToken ct)
    {
        var rule = await db.Rules.SingleOrDefaultAsync(
            r => r.Id == command.RuleId
                && db.EntityTypes.Any(t => t.Id == r.EntityTypeId && t.WorkspaceId == command.WorkspaceId),
            ct);

        if (rule is null)
            return Error.NotFound("This rule doesn't exist.");

        // The whole model of this workspace, so nothing from another workspace can end up in the rule
        var types = await db.EntityTypes
            .AsNoTracking()
            .Include(t => t.Properties)
            .ThenInclude(p => p.Options)
            .Where(t => t.WorkspaceId == command.WorkspaceId)
            .ToListAsync(ct);
        var relationships = await db.Relationships
            .AsNoTracking()
            .Where(r => r.WorkspaceId == command.WorkspaceId)
            .ToListAsync(ct);

        return await Rule.Create(command.Parts, types, relationships).Match(
            changed => Save(rule, changed, ct),
            error => Task.FromResult<Result<Done>>(error));
    }

    private async Task<Result<Done>> Save(Rule rule, Rule changed, CancellationToken ct)
    {
        var others = await db.Rules
            .AsNoTracking()
            .Where(r => r.EntityTypeId == changed.EntityTypeId && r.Id != rule.Id)
            .ToListAsync(ct);

        if (others.Any(changed.SaysTheSameAs))
            return Error.Conflict("This rule already exists.");

        rule.ReplaceWith(changed);
        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
