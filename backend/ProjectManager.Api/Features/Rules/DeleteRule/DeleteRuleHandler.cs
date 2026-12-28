using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Rules.DeleteRule;

public class DeleteRuleHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteRuleCommand command, CancellationToken ct)
    {
        var rule = await db.Rules.SingleOrDefaultAsync(
            r => r.Id == command.RuleId
                && db.EntityTypes.Any(t => t.Id == r.EntityTypeId && t.WorkspaceId == command.WorkspaceId),
            ct);

        if (rule is null)
            return Error.NotFound("This rule doesn't exist.");

        db.Rules.Remove(rule);
        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
