namespace ProjectManager.Api.Features.Types.GetTypes;

public record GetTypesQuery(Guid WorkspaceId);

public record GetTypesResponse(IReadOnlyList<TypeListItem> Types);

public record TypeListItem(Guid Id, string Name);
