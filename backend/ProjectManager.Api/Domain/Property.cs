namespace ProjectManager.Api.Domain;

/// <summary>Something the business wants to know about an entity type.</summary>
public class Property
{
    public const int NameMaxLength = 100;

    private readonly List<Option> _options = [];

    public Property(Guid entityTypeId, string name, PropertyType propertyType)
    {
        EntityTypeId = entityTypeId;
        Name = Guard.Text(name, NameMaxLength);
        PropertyType = Guard.Defined(propertyType);
    }

    // For EF Core, which fills in the properties right after this
    private Property() => Name = null!;

    public Guid Id { get; private set; }
    public Guid EntityTypeId { get; private set; }
    public string Name { get; private set; }

    /// <summary>Never changes, so the values that are already there always fit it.</summary>
    public PropertyType PropertyType { get; private set; }

    /// <summary>What a choice property can be. Always empty for other property types.</summary>
    public IReadOnlyCollection<Option> Options => _options;

    public void Rename(string name) => Name = Guard.Text(name, NameMaxLength);

    /// <summary>Adds an option after the others. Load the existing options first.</summary>
    public Option AddOption(string name)
    {
        if (PropertyType != PropertyType.Choice)
            throw new InvalidOperationException("Only a choice property has options.");

        var position = _options.Count == 0 ? 0 : _options.Max(o => o.Position) + 1;
        var option = new Option(Id, name, position);
        _options.Add(option);
        return option;
    }

    /// <summary>Whether these are the IDs of all options of this property, each of them once.</summary>
    public bool HasExactlyOptions(IReadOnlyCollection<Guid> optionIds) =>
        optionIds.Count == _options.Count && _options.Select(o => o.Id).ToHashSet().SetEquals(optionIds);

    /// <summary>Puts the options in the order of these IDs, which must be the IDs of all of them.</summary>
    public void ReorderOptions(IReadOnlyList<Guid> optionIds)
    {
        if (!HasExactlyOptions(optionIds))
            throw new ArgumentException("Must contain every option of the property once.", nameof(optionIds));

        for (var position = 0; position < optionIds.Count; position++)
            _options.Single(o => o.Id == optionIds[position]).MoveTo(position);
    }
}
