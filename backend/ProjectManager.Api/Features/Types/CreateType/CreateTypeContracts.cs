using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Types.CreateType;

public record CreateTypeRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(EntityType.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);

public record CreateTypeCommand(Guid WorkspaceId, string Name);

public record CreateTypeResponse(Guid Id);
