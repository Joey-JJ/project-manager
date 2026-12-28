using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Domain;

/// <summary>One instance of an entity type, with the values that are filled in for its properties.</summary>
public class Entity
{
    public const int NameMaxLength = 200;

    private readonly List<Value> _values = [];

    public Entity(Guid entityTypeId, string name)
    {
        EntityTypeId = entityTypeId;
        Name = Guard.Text(name, NameMaxLength);
    }

    // For EF Core, which fills in the properties right after this
    private Entity() => Name = null!;

    public Guid Id { get; private set; }
    public Guid EntityTypeId { get; private set; }
    public string Name { get; private set; }

    /// <summary>A property without a value isn't in here.</summary>
    public IReadOnlyCollection<Value> Values => _values;

    public void Rename(string name) => Name = Guard.Text(name, NameMaxLength);

    /// <summary>
    /// Changes the values of these properties and leaves the others as they are. Load the existing values first.
    /// Don't save after an error, because some of the values can be changed by then.
    /// </summary>
    /// <param name="type">The type of this entity, with its properties and their options.</param>
    /// <param name="texts">A value per property ID, written as <see cref="Value.Parse"/> expects. No text means no value.</param>
    /// <param name="memberIds">The user IDs of the members of the workspace.</param>
    public Result<Done> SetValues(
        EntityType type, IReadOnlyDictionary<Guid, string?> texts, IReadOnlySet<Guid> memberIds)
    {
        if (type.Id != EntityTypeId)
            throw new ArgumentException("Must be the type of this entity.", nameof(type));

        foreach (var (propertyId, text) in texts)
        {
            var property = type.Properties.SingleOrDefault(p => p.Id == propertyId);
            var result = property is null
                ? Error.Validation("This property doesn't exist.")
                : SetValue(property, text, memberIds);

            if (result.HasFailed(out var error))
                return error with { Field = $"{nameof(Values)}.{propertyId}" };
        }

        return new Done();
    }

    private Result<Done> SetValue(Property property, string? text, IReadOnlySet<Guid> memberIds)
    {
        var current = _values.SingleOrDefault(v => v.PropertyId == property.Id);

        // Text with only spaces counts as no value
        if (string.IsNullOrWhiteSpace(text))
        {
            if (current is not null)
                _values.Remove(current);

            return new Done();
        }

        return Value.Parse(property, text, memberIds).Match<Result<Done>>(
            value =>
            {
                if (current is null)
                    _values.Add(value);
                else
                    current.ReplaceWith(value);

                return new Done();
            },
            error => error);
    }
}
