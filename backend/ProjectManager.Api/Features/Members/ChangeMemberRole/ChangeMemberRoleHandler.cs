using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Members.ChangeMemberRole;

/// <summary>Changes the role of a member. A workspace always keeps at least one modeller.</summary>
public class ChangeMemberRoleHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(ChangeMemberRoleCommand command, CancellationToken ct)
    {
        await using var transaction = await db.Database.BeginTransactionAsync(ct);

        // Locks the members until the end, so two modellers who change each other's role at the same time
        // can't leave the workspace without one. The fixed order prevents a deadlock.
        var members = await db.Members
            .FromSql($"""
                SELECT * FROM "Members" WHERE "WorkspaceId" = {command.WorkspaceId} ORDER BY "UserId" FOR UPDATE
                """)
            .ToListAsync(ct);

        var member = members.SingleOrDefault(m => m.UserId == command.UserId);
        if (member is null)
            return Error.NotFound("This user isn't a member of this workspace.");

        member.ChangeRole(command.Role);
        if (members.All(m => m.Role != MemberRole.Modeller))
            return Error.Conflict("A workspace needs at least one modeller. Make someone else a modeller first.");

        await db.SaveChangesAsync(ct);
        await transaction.CommitAsync(ct);

        return new Done();
    }
}
