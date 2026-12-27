using ProjectManager.Api.Common.Database;
using ProjectManager.Api.Common.Results;

namespace ProjectManager.Api.Features.Health.GetHealth;

public class GetHealthHandler(AppDbContext db)
{
    public async Task<Result<GetHealthResponse>> Handle(CancellationToken ct) =>
        new GetHealthResponse(await db.Database.CanConnectAsync(ct));
}
