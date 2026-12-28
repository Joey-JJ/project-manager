namespace ProjectManager.Api.Features.Relationships.GetRelationships;

public record GetRelationshipsQuery(Guid WorkspaceId);

public record GetRelationshipsResponse(IReadOnlyList<RelationshipDetails> Relationships);

/// <param name="Id">The relationship's ID.</param>
/// <param name="Name">How it reads from the source to the target, such as "requires".</param>
/// <param name="InverseName">How it reads from the target to the source, if the modeller gave it one.</param>
/// <param name="Source">The type the name reads from.</param>
/// <param name="Target">The type the name reads to. Can be the same as the source.</param>
public record RelationshipDetails(
    Guid Id, string Name, string? InverseName, RelationshipSide Source, RelationshipSide Target);

/// <param name="TypeId">The ID of the type on this side.</param>
/// <param name="TypeName">The name of the type on this side.</param>
public record RelationshipSide(Guid TypeId, string TypeName);
