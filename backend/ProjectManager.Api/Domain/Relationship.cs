namespace ProjectManager.Api.Domain;

/// <summary>
/// A named connection between two entity types, which can be the same one. The data refers to its ID, so renaming it
/// loses nothing.
/// </summary>
public class Relationship
{
    public const int NameMaxLength = 100;

    public Relationship(Guid workspaceId, Guid sourceTypeId, Guid targetTypeId, string name, string? inverseName)
    {
        WorkspaceId = workspaceId;
        SourceTypeId = sourceTypeId;
        TargetTypeId = targetTypeId;
        Name = Guard.Text(name, NameMaxLength);
        InverseName = Guard.OptionalText(inverseName, NameMaxLength);
    }

    // For EF Core, which fills in the properties right after this
    private Relationship() => Name = null!;

    public Guid Id { get; private set; }
    public Guid WorkspaceId { get; private set; }

    /// <summary>The type the name reads from.</summary>
    public Guid SourceTypeId { get; private set; }

    /// <summary>The type the name reads to.</summary>
    public Guid TargetTypeId { get; private set; }

    public string Name { get; private set; }

    /// <summary>How it reads from the target's side. Without one, both sides show the original sentence.</summary>
    public string? InverseName { get; private set; }

    public void Rename(string name, string? inverseName)
    {
        Name = Guard.Text(name, NameMaxLength);
        InverseName = Guard.OptionalText(inverseName, NameMaxLength);
    }
}
