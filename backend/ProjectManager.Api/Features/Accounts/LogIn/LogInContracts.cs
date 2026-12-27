using System.ComponentModel.DataAnnotations;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Accounts.LogIn;

public record LogInRequest(
    [Required(ErrorMessage = "Enter your username or email address.")]
    [MaxLength(User.EmailMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string UsernameOrEmail,

    [Required(ErrorMessage = "Enter your password.")]
    [MaxLength(User.PasswordMaxLength, ErrorMessage = "Use at most {1} characters.")]
    string Password);

public record LogInCommand(string UsernameOrEmail, string Password);
