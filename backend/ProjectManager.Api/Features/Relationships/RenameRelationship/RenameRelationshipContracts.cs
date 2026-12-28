using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Relationships.RenameRelationship;

/// <param name="Name">How it reads from the source to the target, such as "requires".</param>
/// <param name="InverseName">
/// How it reads from the target to the source. Has to be sent, so leaving it out doesn't remove it by accident.
/// </param>
public record RenameRelationshipRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Relationship.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name,

    [property: JsonRequired]
    [MaxLength(Relationship.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string? InverseName);

public record RenameRelationshipCommand(Guid WorkspaceId, Guid RelationshipId, string Name, string? InverseName);
