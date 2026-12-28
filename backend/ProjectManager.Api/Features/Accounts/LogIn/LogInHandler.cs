using Microsoft.AspNetCore.Identity;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Accounts.LogIn;

public class LogInHandler(UserManager<User> userManager, SignInManager<User> signInManager)
{
    public async Task<Result<Done>> Handle(LogInCommand command)
    {
        var usernameOrEmail = command.UsernameOrEmail.Trim();
        var user = usernameOrEmail.Contains('@')
            ? await userManager.FindByEmailAsync(usernameOrEmail)
            : await userManager.FindByNameAsync(usernameOrEmail);

        // Don't reveal which of the two was wrong
        var wrongDetails = Error.Validation("The username, email address or password is incorrect.");
        if (user is null)
            return wrongDetails;

        var result = await signInManager.PasswordSignInAsync(
            user, command.Password, isPersistent: true, lockoutOnFailure: true);

        if (result.IsLockedOut)
            return Error.Validation("Too many failed attempts. Try again in a few minutes.");

        return result.Succeeded ? new Done() : wrongDetails;
    }
}
