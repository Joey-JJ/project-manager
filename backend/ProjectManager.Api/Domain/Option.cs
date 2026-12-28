namespace ProjectManager.Api.Domain;

/// <summary>One of the choices of a choice property. Added and reordered through its <see cref="Property"/>.</summary>
public class Option
{
    public const int NameMaxLength = 100;

    internal Option(Guid propertyId, string name, int position)
    {
        PropertyId = propertyId;
        Name = Guard.Text(name, NameMaxLength);
        Position = position;
    }

    // For EF Core, which fills in the properties right after this
    private Option() => Name = null!;

    public Guid Id { get; private set; }
    public Guid PropertyId { get; private set; }
    public string Name { get; private set; }

    /// <summary>Decides the order within the property. Only the order counts, not the number itself.</summary>
    public int Position { get; private set; }

    public void Rename(string name) => Name = Guard.Text(name, NameMaxLength);

    internal void MoveTo(int position) => Position = position;
}
