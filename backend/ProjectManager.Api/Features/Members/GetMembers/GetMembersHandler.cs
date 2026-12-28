using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Members.GetMembers;

/// <summary>The members of a workspace. Only modellers see email addresses, because they manage members.</summary>
public class GetMembersHandler(AppDbContext db)
{
    public async Task<Result<GetMembersResponse>> Handle(GetMembersQuery query, CancellationToken ct)
    {
        var members = db.Members.AsNoTracking().Where(m => m.WorkspaceId == query.WorkspaceId);

        var showEmail = await members.AnyAsync(
            m => m.UserId == query.UserId && m.Role == MemberRole.Modeller, ct);

        var items = await members
            .Join(db.Users, m => m.UserId, u => u.Id, (m, u) => new { Member = m, User = u })
            // Full names don't have to be unique, so the ID keeps the order the same every time
            .OrderBy(x => x.User.FullName)
            .ThenBy(x => x.User.Id)
            .Select(x => new MemberListItem(
                x.User.Id, x.User.FullName, showEmail ? x.User.Email : null, x.Member.Role))
            .ToListAsync(ct);

        return new GetMembersResponse(items);
    }
}
