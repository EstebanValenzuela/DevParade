# DevParade

DevParade is a developer portfolio built with Next.js and TypeScript, with an ASP.NET Core Web API that supplies project information from GitHub.

## Current status

The portfolio currently displays two selected repositories: `EstebanITLA/BookManager` and `EstebanValenzuela/VoleyScore`. The API requests their public metadata from GitHub and caches the result in memory for 10 minutes. If GitHub cannot be reached, the API still returns the repository names and links so the project cards can be displayed.

The project is an early MVP. Planned features such as PostgreSQL storage, private administration, authentication, and deployment are not implemented yet. See [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md) for the broader project scope.

## Requirements

- Node.js and npm
- .NET SDK 11

## Run locally

Start the API in one terminal:

```powershell
cd src/api/DevParade.Api
dotnet run --launch-profile http
```

The API listens at `http://localhost:5288`.

Start the web app in another terminal:

```powershell
cd src/web
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. The web app uses `http://localhost:5288` as its default API address. To override it, create `src/web/.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:5288
```

Do not add a trailing slash to `NEXT_PUBLIC_API_URL`.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks whether the API is running. |
| `GET` | `/api/projects` | Returns the selected GitHub projects. |

The initial repository allowlist is in `src/api/DevParade.Api/appsettings.json` under `GitHub:Repositories`. The current integration is intended for publicly accessible repositories. Private repositories will need an authenticated GitHub integration with credentials stored on the server.

## Validate changes

Run the API build from the repository root, then run the web checks from `src/web`:

```powershell
dotnet build src/api/DevParade.sln

cd src/web
npm run lint
npx tsc --noEmit
```

## Main folders

```text
src/
  api/DevParade.Api/   ASP.NET Core API
  web/                 Next.js portfolio
docs/                  Project planning documents
```
