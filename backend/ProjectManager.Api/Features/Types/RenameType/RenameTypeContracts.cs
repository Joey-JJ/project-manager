using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.RenameType;

public record RenameTypeRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(EntityType.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);

public record RenameTypeCommand(Guid WorkspaceId, Guid TypeId, string Name);
