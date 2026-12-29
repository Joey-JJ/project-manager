# Project manager (working title)

An information modelling platform where any business can define its own types, properties and relationships, then run its work on top of that model. This is a learning project and still in an early stage.

- [Project goal](docs/project-goal.md)
- [What V1 contains](docs/mvp.md)
- Coding standards: [back end](backend/CODING_STANDARDS.md) and [front end](frontend/CODING_STANDARDS.md)

## Running it locally

You need Docker, the .NET 10 SDK and Node 22.22 or later.

```sh
./dev.sh
```

This starts the database on port 5433, the back end on http://localhost:5205 and the front end on http://localhost:5173. It also installs the packages and brings the database up to date, so run it again after pulling a change. Ctrl+C stops the back end and the front end. The database keeps running until `docker compose down`.

Open http://localhost:5173 and create an account. Once you're logged in, the header shows "Connected" when the front end, back end and database can all reach each other.

To start the parts yourself, such as the back end from your editor to debug it:

```sh
# Database
docker compose up -d --wait

# Back end
cd backend
dotnet tool restore
dotnet restore
dotnet ef database update --project ProjectManager.Api
dotnet run --project ProjectManager.Api --launch-profile http

# Front end (in a second terminal)
cd frontend
npm install
npm run dev
```

The database password in this repository is only for local development.
