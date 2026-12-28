using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.RenameOption;

public record RenameOptionRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Option.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);

public record RenameOptionCommand(
    Guid WorkspaceId, Guid TypeId, Guid PropertyId, Guid OptionId, string Name);
