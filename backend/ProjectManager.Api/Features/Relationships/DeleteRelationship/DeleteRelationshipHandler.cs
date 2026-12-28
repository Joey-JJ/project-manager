using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Relationships.DeleteRelationship;

public class DeleteRelationshipHandler(AppDbContext db)
{
    public async Task<Result<Done>> Handle(DeleteRelationshipCommand command, CancellationToken ct)
    {
        // In one statement, in which the database also deletes its links and the rules about it
        var deleted = await db.Relationships
            .Where(r => r.Id == command.RelationshipId && r.WorkspaceId == command.WorkspaceId)
            .ExecuteDeleteAsync(ct);

        return deleted == 0
            ? Error.NotFound("This relationship doesn't exist anymore.")
            : new Done();
    }
}
