using Microsoft.EntityFrameworkCore;

namespace ProjectManager.Api.Common.Database;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options);
