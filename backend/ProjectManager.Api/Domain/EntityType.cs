namespace ProjectManager.Api.Domain;

/// <summary>A kind of thing the business works with. The data refers to its ID, so renaming it loses nothing.</summary>
public class EntityType
{
    public const int NameMaxLength = 100;

    private readonly List<Property> _properties = [];

    public EntityType(Guid workspaceId, string name)
    {
        WorkspaceId = workspaceId;
        Name = Guard.Text(name, NameMaxLength);
    }

    // For EF Core, which fills in the properties right after this
    private EntityType() => Name = null!;

    public Guid Id { get; private set; }
    public Guid WorkspaceId { get; private set; }
    public string Name { get; private set; }
    public IReadOnlyCollection<Property> Properties => _properties;

    public void Rename(string name) => Name = Guard.Text(name, NameMaxLength);
}
