using System.ComponentModel.DataAnnotations;

namespace ProjectManager.Api.Features.Accounts.LogIn;

public record LogInRequest(
    [Required(ErrorMessage = "Enter your username or email address.")]
    [MaxLength(254, ErrorMessage = "Use at most 254 characters.")]
    string UsernameOrEmail,

    [Required(ErrorMessage = "Enter your password.")]
    [MaxLength(128, ErrorMessage = "Use at most 128 characters.")]
    string Password);

public record LogInCommand(string UsernameOrEmail, string Password);
