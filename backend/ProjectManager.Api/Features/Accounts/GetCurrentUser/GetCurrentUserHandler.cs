using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Accounts.GetCurrentUser;

public class GetCurrentUserHandler(AppDbContext db)
{
    public async Task<Result<GetCurrentUserResponse>> Handle(GetCurrentUserQuery query, CancellationToken ct)
    {
        var user = await db.Users
            .AsNoTracking()
            .Where(u => u.Id == query.UserId)
            .Select(u => new GetCurrentUserResponse(u.Id, u.FullName))
            .SingleOrDefaultAsync(ct);

        return user is null ? Error.NotFound("This account no longer exists.") : user;
    }
}
