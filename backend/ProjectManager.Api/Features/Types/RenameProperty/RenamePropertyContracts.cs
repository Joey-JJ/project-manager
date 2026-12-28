using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.RenameProperty;

public record RenamePropertyRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Property.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);

public record RenamePropertyCommand(Guid WorkspaceId, Guid TypeId, Guid PropertyId, string Name);
