using Microsoft.AspNetCore.Identity;
using ProjectManager.Api.Common.Results;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Accounts.LogOut;

public class LogOutHandler(SignInManager<User> signInManager)
{
    public async Task<Result<Done>> Handle()
    {
        await signInManager.SignOutAsync();
        return new Done();
    }
}
