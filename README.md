# Project manager (working title)

An information modelling platform where any business can define its own types, properties and relationships, then run its work on top of that model. This is a learning project and still in an early stage.

- [Project goal](docs/project-goal.md)
- [What V1 contains](docs/mvp.md)
- Coding standards: [back end](backend/CODING_STANDARDS.md) and [front end](frontend/CODING_STANDARDS.md)

## Running it locally

You need Docker, the .NET 10 SDK and Node 22.22 or later.

```sh
# Database, on port 5433
docker compose up -d --wait

# Back end, on http://localhost:5205
cd backend
dotnet tool restore
dotnet restore
dotnet ef database update --project ProjectManager.Api
dotnet run --project ProjectManager.Api --launch-profile http

# Front end, on http://localhost:5173 (in a second terminal)
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 and create an account. Once you're logged in, the header shows "Connected" when the front end, back end and database can all reach each other.

After pulling a change, run these again if needed:

- For a new migration, in `backend`: `dotnet ef database update --project ProjectManager.Api`
- For a changed `package-lock.json`, in `frontend`: `npm install`

The database password in this repository is only for local development.
