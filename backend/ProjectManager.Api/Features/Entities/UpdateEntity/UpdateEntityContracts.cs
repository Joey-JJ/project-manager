using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Entities.UpdateEntity;

/// <summary>Whatever is left out stays as it is, so members don't undo each other's changes.</summary>
/// <param name="Name">The new name.</param>
/// <param name="Values">A new value per property ID, as text. An empty one means no value.</param>
public record UpdateEntityRequest(
    [MaxLength(Entity.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string? Name = null,

    IReadOnlyDictionary<Guid, string?>? Values = null);

public record UpdateEntityCommand(
    Guid WorkspaceId, Guid TypeId, Guid EntityId, string? Name, IReadOnlyDictionary<Guid, string?>? Values);
