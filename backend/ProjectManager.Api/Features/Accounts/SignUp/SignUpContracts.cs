using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Accounts.SignUp;

public record SignUpRequest(
    [Required(ErrorMessage = "Enter your full name.")]
    [MaxLength(User.FullNameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string FullName,

    [Required(ErrorMessage = "Enter a username.")]
    [MaxLength(User.UsernameMaxLength, ErrorMessage = "Use at most {1} characters.")]
    [RegularExpression("[" + User.UsernameCharacters + "]+", ErrorMessage = "Use only letters, digits, dots, hyphens and underscores.")]
    string Username,

    [Required(ErrorMessage = "Enter your email address.")]
    [MaxLength(User.EmailMaxLength, ErrorMessage = "Use at most {1} characters.")]
    [EmailAddress(ErrorMessage = "Enter a valid email address.")]
    string Email,

    [Required(ErrorMessage = "Enter a password.")]
    [MinLength(User.PasswordMinLength, ErrorMessage = "Use at least {1} characters.")]
    [MaxLength(User.PasswordMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Password);

public record SignUpCommand(string FullName, string Username, string Email, string Password);
