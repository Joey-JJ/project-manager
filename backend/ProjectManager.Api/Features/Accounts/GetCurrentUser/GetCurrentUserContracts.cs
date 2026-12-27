namespace ProjectManager.Api.Features.Accounts.GetCurrentUser;

public record GetCurrentUserQuery(Guid UserId);

public record GetCurrentUserResponse(Guid Id, string FullName);
