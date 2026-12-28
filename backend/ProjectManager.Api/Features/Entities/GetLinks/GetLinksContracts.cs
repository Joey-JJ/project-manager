namespace ProjectManager.Api.Features.Entities.GetLinks;

public record GetLinksQuery(Guid WorkspaceId, Guid EntityId);

/// <param name="Links">The links that have the entity on either side.</param>
public record GetLinksResponse(IReadOnlyList<LinkDetails> Links);

/// <param name="Id">The link's ID.</param>
/// <param name="RelationshipId">The relationship the link is based on.</param>
/// <param name="Source">The entity on the side the relationship reads from.</param>
/// <param name="Target">The entity on the side the relationship reads to.</param>
public record LinkDetails(Guid Id, Guid RelationshipId, LinkSide Source, LinkSide Target);

/// <param name="EntityId">The ID of the entity on this side.</param>
/// <param name="EntityName">The name of the entity on this side.</param>
public record LinkSide(Guid EntityId, string EntityName);
