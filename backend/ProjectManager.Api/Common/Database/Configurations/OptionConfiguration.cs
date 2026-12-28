using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database.Configurations;

public class OptionConfiguration : IEntityTypeConfiguration<Option>
{
    public void Configure(EntityTypeBuilder<Option> option)
    {
        option.Property(o => o.Name)
            .HasMaxLength(Option.NameMaxLength)
            .UseCollation(Collations.CaseInsensitive);
        option.HasIndex(o => new { o.PropertyId, o.Name }).IsUnique();
    }
}
