namespace ProjectManager.Api.Domain;

/// <summary>A connection between two entities, based on a relationship.</summary>
public class Link
{
    /// <param name="relationship">The relationship between the types of the two entities.</param>
    /// <param name="source">An entity of the type the relationship reads from.</param>
    /// <param name="target">Another entity, of the type the relationship reads to.</param>
    public Link(Relationship relationship, Entity source, Entity target)
    {
        if (source.EntityTypeId != relationship.SourceTypeId)
            throw new ArgumentException("Must have the source type of the relationship.", nameof(source));

        if (target.EntityTypeId != relationship.TargetTypeId)
            throw new ArgumentException("Must have the target type of the relationship.", nameof(target));

        if (source.Id == target.Id)
            throw new ArgumentException("Must be another entity than the source.", nameof(target));

        RelationshipId = relationship.Id;
        SourceEntityId = source.Id;
        TargetEntityId = target.Id;
    }

    // For EF Core, which fills in the properties right after this
    private Link()
    {
    }

    public Guid Id { get; private set; }
    public Guid RelationshipId { get; private set; }
    public Guid SourceEntityId { get; private set; }
    public Guid TargetEntityId { get; private set; }
}
