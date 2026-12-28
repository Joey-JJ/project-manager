using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Rules.CreateRule;

public class CreateRuleHandler(AppDbContext db)
{
    public async Task<Result<CreateRuleResponse>> Handle(CreateRuleCommand command, CancellationToken ct)
    {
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
            rule => Save(rule, ct),
            error => Task.FromResult<Result<CreateRuleResponse>>(error));
    }

    private async Task<Result<CreateRuleResponse>> Save(Rule rule, CancellationToken ct)
    {
        var rules = await db.Rules.AsNoTracking().Where(r => r.EntityTypeId == rule.EntityTypeId).ToListAsync(ct);
        if (rules.Any(rule.SaysTheSameAs))
            return Error.Conflict("This rule already exists.");

        db.Rules.Add(rule);
        await db.SaveChangesAsync(ct);

        return new CreateRuleResponse(rule.Id);
    }
}
