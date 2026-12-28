using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Members.AddMember;

public class AddMemberHandler(AppDbContext db, ILookupNormalizer normalizer)
{
    public async Task<Result<Done>> Handle(AddMemberCommand command, CancellationToken ct)
    {
        // The same form as Identity stores, so capitals and surrounding spaces make no difference
        var normalizedEmail = normalizer.NormalizeEmail(command.Email.Trim());

        var user = await db.Users
            .AsNoTracking()
            .Where(u => u.NormalizedEmail == normalizedEmail)
            .Select(u => new { u.Id, u.FullName })
            .SingleOrDefaultAsync(ct);

        if (user is null)
        {
            return Error.Validation(
                "There is no account with this email address. Ask them to create one first.",
                nameof(AddMemberRequest.Email));
        }

        var alreadyMember = await db.Members.AnyAsync(
            m => m.WorkspaceId == command.WorkspaceId && m.UserId == user.Id, ct);

        if (alreadyMember)
        {
            return Error.Conflict(
                $"{user.FullName} is already a member of this workspace.", nameof(AddMemberRequest.Email));
        }

        db.Members.Add(new Member(command.WorkspaceId, user.Id, command.Role));
        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
