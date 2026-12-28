namespace ProjectManager.Api.Features.Types.DeleteOption;

public record DeleteOptionCommand(Guid WorkspaceId, Guid TypeId, Guid PropertyId, Guid OptionId);
