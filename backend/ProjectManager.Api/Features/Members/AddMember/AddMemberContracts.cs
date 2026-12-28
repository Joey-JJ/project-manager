using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Members.AddMember;

/// <param name="Email">The email address of the user to add.</param>
/// <param name="Role">Has to be sent, so nobody gets a role by accident.</param>
public record AddMemberRequest(
    [Required(ErrorMessage = "Enter an email address.")]
    [MaxLength(User.EmailMaxLength, ErrorMessage = "Use at most {1} characters.")]
    [EmailAddress(ErrorMessage = "Enter a valid email address.")]
    string Email,

    [property: JsonRequired]
    MemberRole Role);

public record AddMemberCommand(Guid WorkspaceId, string Email, MemberRole Role);
