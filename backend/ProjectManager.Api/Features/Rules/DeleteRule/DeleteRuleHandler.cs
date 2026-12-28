using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Rules.DeleteRule;

public class DeleteRuleHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteRuleCommand command, CancellationToken ct)
    {
        var deleted = await db.Rules
            .Where(r => r.Id == command.RuleId
                && db.EntityTypes.Any(t => t.Id == r.EntityTypeId && t.WorkspaceId == command.WorkspaceId))
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This rule doesn't exist anymore.")
            : new Done();
    }
}
