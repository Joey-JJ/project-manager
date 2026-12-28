using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Entities.DeleteLink;

public class DeleteLinkHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteLinkCommand command, CancellationToken ct)
    {
        var link = await db.Relationships
            .Where(r => r.WorkspaceId == command.WorkspaceId)
            .SelectMany(r => db.Links.Where(l => l.RelationshipId == r.Id))
            .SingleOrDefaultAsync(l => l.Id == command.LinkId, ct);

        if (link is null)
            return Error.NotFound("This link doesn't exist anymore.");

        db.Links.Remove(link);
        await db.SaveChangesAsync(ct);

        return new Done();
    }
}
