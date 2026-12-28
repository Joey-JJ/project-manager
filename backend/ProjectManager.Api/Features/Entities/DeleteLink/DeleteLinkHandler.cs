using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.DeleteLink;

public class DeleteLinkHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteLinkCommand command, CancellationToken ct)
    {
        var deleted = await db.Links
            .Where(l => l.Id == command.LinkId
                && db.Relationships.Any(r => r.Id == l.RelationshipId && r.WorkspaceId == command.WorkspaceId))
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This link doesn't exist anymore.")
            : new Done();
    }
}
