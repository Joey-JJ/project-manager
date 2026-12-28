using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Relationships.CreateRelationship;

public class CreateRelationshipHandler(AppDbContext db)
{
    public async Task<Result<CreateRelationshipResponse>> Handle(
        CreateRelationshipCommand command, CancellationToken ct)
    {
        if (!await TypeExists(command.WorkspaceId, command.SourceTypeId, ct))
            return Error.Validation("This type doesn't exist.", nameof(command.SourceTypeId));

        if (!await TypeExists(command.WorkspaceId, command.TargetTypeId, ct))
            return Error.Validation("This type doesn't exist.", nameof(command.TargetTypeId));

        var relationship = new Relationship(
            command.WorkspaceId, command.SourceTypeId, command.TargetTypeId, command.Name, command.InverseName);

        var nameTaken = await db.Relationships.AnyAsync(
            r => r.SourceTypeId == relationship.SourceTypeId
                && r.TargetTypeId == relationship.TargetTypeId
                && r.Name == relationship.Name,
            ct);

        if (nameTaken)
            return Error.Conflict(
                "There's already a relationship with this name between these types.", nameof(command.Name));

        db.Relationships.Add(relationship);
        await db.SaveChangesAsync(ct);

        return new CreateRelationshipResponse(relationship.Id);
    }

    private Task<bool> TypeExists(Guid workspaceId, Guid typeId, CancellationToken ct) =>
        db.EntityTypes.AnyAsync(t => t.Id == typeId && t.WorkspaceId == workspaceId, ct);
}
