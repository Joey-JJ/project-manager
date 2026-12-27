using Microsoft.AspNetCore.Identity;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Accounts.SignUp;

public class SignUpHandler(UserManager<User> userManager, SignInManager<User> signInManager)
{
    public async Task<Result<Done>> Handle(SignUpCommand command)
    {
        var user = new User
        {
            FullName = command.FullName.Trim(),
            UserName = command.Username,
            Email = command.Email,
        };

        var result = await userManager.CreateAsync(user, command.Password);
        if (!result.Succeeded)
            return ToError(result.Errors.First());

        await signInManager.SignInAsync(user, isPersistent: true);
        return new Done();
    }

    private static Error ToError(IdentityError error) => error.Code switch
    {
        nameof(IdentityErrorDescriber.DuplicateUserName) =>
            Error.Conflict("This username is already taken.", nameof(SignUpRequest.Username)),
        nameof(IdentityErrorDescriber.DuplicateEmail) =>
            Error.Conflict("There is already an account with this email address.", nameof(SignUpRequest.Email)),
        _ => Error.Validation(error.Description),
    };
}
