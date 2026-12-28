using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Entities.CreateEntity;

/// <param name="Name">The entity's name.</param>
/// <param name="Values">A value per property ID, as text. A property that's left out gets no value.</param>
public record CreateEntityRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Entity.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name,

    [Required]
    IReadOnlyDictionary<Guid, string?> Values);

public record CreateEntityCommand(
    Guid WorkspaceId, Guid TypeId, string Name, IReadOnlyDictionary<Guid, string?> Values);

public record CreateEntityResponse(Guid Id);
