using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Relationships.CreateRelationship;

/// <param name="SourceTypeId">The type the name reads from.</param>
/// <param name="TargetTypeId">The type the name reads to. Can be the same as the source.</param>
/// <param name="Name">How it reads from the source to the target, such as "requires".</param>
/// <param name="InverseName">How it reads from the target to the source, such as "is required by".</param>
public record CreateRelationshipRequest(
    [property: JsonRequired]
    Guid SourceTypeId,

    [property: JsonRequired]
    Guid TargetTypeId,

    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Relationship.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name,

    [MaxLength(Relationship.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string? InverseName = null);

public record CreateRelationshipCommand(
    Guid WorkspaceId, Guid SourceTypeId, Guid TargetTypeId, string Name, string? InverseName);

public record CreateRelationshipResponse(Guid Id);
