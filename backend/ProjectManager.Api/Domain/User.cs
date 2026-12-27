using Microsoft.AspNetCore.Identity;

namespace ProjectManager.Api.Domain;

/// <summary>Anyone with an account. Roles belong to a workspace member, not to a user.</summary>
public class User : IdentityUser<Guid>
{
    public required string FullName { get; set; }
}
