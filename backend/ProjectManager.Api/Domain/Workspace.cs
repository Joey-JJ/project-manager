namespace ProjectManager.Api.Domain;

/// <summary>The home of one business: its model, its data and its members.</summary>
public class Workspace
{
    public const int NameMaxLength = 100;

    private readonly List<Member> _members = [];

    /// <summary>Whoever creates a workspace is its modeller.</summary>
    public Workspace(string name, Guid creatorId)
    {
        Name = Guard.Text(name, NameMaxLength);
        // The database context fills in the workspace's ID once it knows it
        _members.Add(new Member(Id, creatorId, MemberRole.Modeller));
    }

    // For EF Core, which fills in the properties right after this
    private Workspace() => Name = null!;

    public Guid Id { get; private set; }
    public string Name { get; private set; }
    public IReadOnlyCollection<Member> Members => _members;
}
