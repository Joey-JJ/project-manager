using Microsoft.AspNetCore.Identity;

namespace ProjectManager.Api.Domain;

/// <summary>Anyone with an account. Roles belong to a workspace member, not to a user.</summary>
/// <remarks>
/// An exception among the domain types: Identity's base class lets anyone set the username and email address.
/// Identity therefore checks the characters in the username, the format of the email address, the password, and
/// whether the username and email address are unique, when it saves the user.
/// </remarks>
public class User : IdentityUser<Guid>
{
    public const int FullNameMaxLength = 100;
    public const int UsernameMaxLength = 50;
    public const int EmailMaxLength = 254;
    public const int PasswordMinLength = 12;
    public const int PasswordMaxLength = 128;

    // No @, so a username can never be mistaken for an email address.
    // The hyphen comes last, because this is also used in a regular expression.
    public const string UsernameCharacters =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._-";

    public User(string fullName, string username, string email)
    {
        FullName = Guard.Text(fullName, FullNameMaxLength);
        UserName = Guard.Text(username, UsernameMaxLength);
        Email = Guard.Text(email, EmailMaxLength);
    }

    // For EF Core, which fills in the properties right after this
    private User() => FullName = null!;

    public string FullName { get; private set; }
}
