using System.ComponentModel.DataAnnotations;

namespace ProjectManager.Api.Features.Accounts.SignUp;

public record SignUpRequest(
    [Required(ErrorMessage = "Enter your full name.")]
    [MaxLength(100, ErrorMessage = "Use at most 100 characters.")]
    string FullName,

    [Required(ErrorMessage = "Enter a username.")]
    [MaxLength(50, ErrorMessage = "Use at most 50 characters.")]
    [RegularExpression("[a-zA-Z0-9._-]+", ErrorMessage = "Use only letters, digits, dots, hyphens and underscores.")]
    string Username,

    [Required(ErrorMessage = "Enter your email address.")]
    [MaxLength(254, ErrorMessage = "Use at most 254 characters.")]
    [EmailAddress(ErrorMessage = "Enter a valid email address.")]
    string Email,

    [Required(ErrorMessage = "Enter a password.")]
    [MinLength(12, ErrorMessage = "Use at least 12 characters.")]
    [MaxLength(128, ErrorMessage = "Use at most 128 characters.")]
    string Password);

public record SignUpCommand(string FullName, string Username, string Email, string Password);
