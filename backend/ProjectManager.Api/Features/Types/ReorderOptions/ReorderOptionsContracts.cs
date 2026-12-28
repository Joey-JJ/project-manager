using System.ComponentModel.DataAnnotations;

namespace ProjectManager.Api.Features.Types.ReorderOptions;

/// <param name="OptionIds">The IDs of all options of the property, in the new order.</param>
public record ReorderOptionsRequest([Required] IReadOnlyList<Guid> OptionIds);

public record ReorderOptionsCommand(
    Guid WorkspaceId, Guid TypeId, Guid PropertyId, IReadOnlyList<Guid> OptionIds);
