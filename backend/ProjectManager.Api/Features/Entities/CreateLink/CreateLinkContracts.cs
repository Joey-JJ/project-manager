using System.Text.Json.Serialization;

namespace ProjectManager.Api.Features.Entities.CreateLink;

/// <param name="RelationshipId">The relationship the link is based on.</param>
/// <param name="SourceEntityId">An entity of the type the relationship reads from.</param>
/// <param name="TargetEntityId">An entity of the type the relationship reads to.</param>
public record CreateLinkRequest(
    [property: JsonRequired]
    Guid RelationshipId,

    [property: JsonRequired]
    Guid SourceEntityId,

    [property: JsonRequired]
    Guid TargetEntityId);

public record CreateLinkCommand(Guid WorkspaceId, Guid RelationshipId, Guid SourceEntityId, Guid TargetEntityId);

public record CreateLinkResponse(Guid Id);
