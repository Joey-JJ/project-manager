using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Domain;

namespace ProjectManager.Api.Common.Database;

public class AppDbContext(DbContextOptions<AppDbContext> options) : IdentityUserContext<User, Guid>(options)
{
    public DbSet<Workspace> Workspaces => Set<Workspace>();
    public DbSet<Member> Members => Set<Member>();
    public DbSet<EntityType> EntityTypes => Set<EntityType>();
    public DbSet<Property> Properties => Set<Property>();
    public DbSet<Option> Options => Set<Option>();
    public DbSet<Entity> Entities => Set<Entity>();
    public DbSet<Value> Values => Set<Value>();
    public DbSet<Relationship> Relationships => Set<Relationship>();
    public DbSet<Link> Links => Set<Link>();
    public DbSet<Rule> Rules => Set<Rule>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.HasCollation(
            Collations.CaseInsensitive, locale: "und-u-ks-level2", provider: "icu", deterministic: false);

        // Every table has its own file in Configurations/
        builder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }
}
