using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Workspaces.CreateWorkspace;

public record CreateWorkspaceRequest(
    [Required(ErrorMessage = "Enter a name.")]
    [MaxLength(Workspace.NameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Name);

public record CreateWorkspaceCommand(Guid UserId, string Name);

public record CreateWorkspaceResponse(Guid Id);
