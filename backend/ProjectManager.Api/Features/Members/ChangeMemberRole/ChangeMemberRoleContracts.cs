using System.Text.Json.Serialization;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Features.Members.ChangeMemberRole;

/// <param name="Role">Has to be sent, so nobody gets a role by accident.</param>
public record ChangeMemberRoleRequest([property: JsonRequired] MemberRole Role);

public record ChangeMemberRoleCommand(Guid WorkspaceId, Guid UserId, MemberRole Role);
