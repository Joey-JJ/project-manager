using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.CreateOption;

public record CreateOptionRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Option.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);

public record CreateOptionCommand(Guid WorkspaceId, Guid TypeId, Guid PropertyId, string Name);

public record CreateOptionResponse(Guid Id);
