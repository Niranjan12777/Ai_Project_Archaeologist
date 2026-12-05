<div align="center">

# AI Project Archaeologist

**Explore. Understand. Interact with your codebase.**

An AI-powered repository analysis platform that enables developers to explore unfamiliar codebases, visualize software architecture, generate documentation, and interact with source code using Retrieval-Augmented Generation (RAG).

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)

[**Live Demo**](https://ai-project-archaeologist.vercel.app/)

</div>

---

## Overview

Understanding unfamiliar codebases can be challenging, especially when documentation is limited or architectural dependencies are complex.

AI Project Archaeologist simplifies this process by combining static code analysis, vector embeddings, and Retrieval-Augmented Generation (RAG). It enables developers to explore GitHub repositories, understand component relationships, generate documentation, and receive context-aware answers supported by source code citations.

## Key Features

- **Repository Analysis** — Import, index, and explore GitHub repositories.
- **AI-Powered Conversations** — Ask natural language questions about source code and implementation.
- **Semantic Search** — Retrieve relevant code using vector similarity search.
- **Source Code Citations** — Receive AI-generated answers with file paths and line references.
- **Architecture Visualization** — Explore relationships between repository components.
- **Documentation Generation** — Automatically generate documentation from repository analysis.
- **Repository Lifecycle Management** — Synchronize, re-index, and delete repositories.
- **Background Processing** — Perform asynchronous indexing with progress tracking.
- **Incremental Indexing** — Reduce redundant processing through content hashing.
- **Authentication** — JWT-based authentication with access and refresh tokens.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL, pgvector |
| ORM | Prisma |
| Job Queue | Redis, BullMQ |
| Artificial Intelligence | OpenAI API, RAG, Vector Embeddings |
| Authentication | JWT, bcrypt |
| Repository Processing | Git, simple-git |
| Infrastructure | Docker, Docker Compose |
| Continuous Integration | GitHub Actions |
| Deployment | Vercel, Render, Northflank, Supabase, Upstash |

## System Architecture

The application uses a service-oriented architecture with independently deployable frontend, API, and background worker services.

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]
    F --> A[Express REST API]

    A --> P[(PostgreSQL + pgvector)]
    A --> R[(Redis / BullMQ)]
    A --> O[OpenAI API]

    R <--> W[Background Worker]
    W --> G[GitHub Repositories]
    W --> C[Source Code Parser]

    C --> S[Static Code Analysis]
    S --> E[Embedding Generation]
    S --> D[Architecture and Documentation]

    E --> O
    E --> P
    D --> P
    W --> P
```

The backend API handles authentication, repository management, and AI queries, while the background worker performs computationally intensive repository processing without blocking incoming HTTP requests.

## How It Works

### Repository Indexing Pipeline

```mermaid
flowchart TD
    A[Import Repository] --> B[Fetch Metadata]
    B --> C[Clone Repository]
    C --> D[Parse and Filter Files]
    D --> E[Extract Git Metadata]
    E --> F[Static Code Analysis]
    F --> G[Persist Repository Data]
    G --> H[Generate Code Chunks]
    H --> I[Generate Vector Embeddings]
    I --> J[Generate Documentation]
    J --> K[Complete Indexing]
```

Repository indexing runs asynchronously through BullMQ. Source files are parsed, analyzed, and divided into chunks before their embeddings are stored in PostgreSQL for semantic retrieval.

### Retrieval-Augmented Generation (RAG)

```mermaid
flowchart TD
    A[User Question] --> B[Generate Query Embedding]
    B --> C[Vector Similarity Search]
    D[(PostgreSQL + pgvector)] --> C
    C --> E[Retrieve Relevant Code Chunks]
    E --> F[Build Repository Context]
    F --> G[Large Language Model]
    G --> H[Response with Source Citations]
```

Relevant source code is retrieved using vector similarity search and supplied as context to the language model, enabling repository-specific responses grounded in the indexed codebase.

## Engineering Highlights

- **Decoupled Services** — Independent frontend, API, and worker services for maintainability and scalability.
- **Asynchronous Job Processing** — Redis and BullMQ handle long-running indexing operations outside the main API server.
- **Incremental Indexing** — SHA-256 content hashing reduces redundant embedding generation and external API usage.
- **Static Code Analysis** — Extracts structural relationships to support architecture visualization.
- **Application Security** — JWT authentication, password hashing, request validation, protected routes, and environment-based secret management.
- **Development Infrastructure** — Docker Compose for consistent local development and GitHub Actions for automated build validation.

## Project Structure

```text
AI-Project-Archaeologist/
├── Backend/
│   ├── api/                    # Express REST API
│   │   └── .env.example
│   └── worker/                 # Background indexing service
│       └── .env.example
├── Frontend/                   # Next.js application
│   └── .env.example
├── .github/
│   └── workflows/              # CI workflows
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- Docker and Docker Compose
- OpenAI API key

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd AI-Project-Archaeologist
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the provided environment templates into their respective directories.

```bash
cp .env.example .env
cp Backend/api/.env.example Backend/api/.env
cp Backend/worker/.env.example Backend/worker/.env
cp Frontend/.env.example Frontend/.env.local
```

Configure the required credentials and service settings.

| Configuration | Required Settings |
|---|---|
| Root | PostgreSQL username, password, and database name |
| Backend API | Database, Redis, JWT secrets, and OpenAI |
| Background Worker | Database, Redis, worker settings, and OpenAI |
| Frontend | Backend API URL |

Use the same PostgreSQL database and Redis instance for both backend services.

### 4. Start Infrastructure

Start the PostgreSQL and Redis containers.

```bash
docker compose up -d
```

### 5. Configure the Database

From the workspace containing the Prisma configuration, generate the Prisma client and apply migrations.

```bash
npx prisma generate
npx prisma migrate dev
```

### 6. Start the Application

Run each command in a separate terminal from the project root.

```bash
# Backend API
npm run dev:api

# Background Worker
npm run dev:worker

# Frontend
npm run dev:frontend
```

### 7. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4000/api |

## API Reference

All endpoints are relative to the `/api` base path.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/refresh` | Refresh the access token |

### Repositories

| Method | Endpoint | Description |
|---|---|---|
| GET | `/repositories` | List repositories |
| POST | `/repositories` | Import a repository |
| GET | `/repositories/:id` | Retrieve repository details |
| GET | `/repositories/:id/search` | Perform semantic search |
| POST | `/repositories/:id/chat` | Ask repository-specific questions |
| GET | `/repositories/:id/architecture` | Retrieve repository architecture |
| GET | `/repositories/:id/documentation` | Retrieve documentation |
| POST | `/repositories/:id/documentation` | Generate documentation |
| POST | `/repositories/:id/reindex` | Re-index a repository |
| POST | `/repositories/:id/sync` | Synchronize a repository |
| DELETE | `/repositories/:id` | Delete a repository |

## Deployment

The application is deployed across independently hosted cloud services.

```mermaid
flowchart TD
    U[User] --> V["Vercel - Frontend"]
    V --> R["Render - REST API"]

    R --> S[("Supabase - PostgreSQL + pgvector")]
    R --> Q[("Upstash - Redis")]
    R --> O[OpenAI API]

    Q <--> W["Northflank - Background Worker"]

    W --> G[GitHub Repositories]
    W --> S
    W --> O
```

<div align="center">

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)
![Northflank](https://img.shields.io/badge/Northflank-6C47FF?style=for-the-badge&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Upstash](https://img.shields.io/badge/Upstash-00E9A3?style=for-the-badge&logo=upstash&logoColor=black)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

</div>

## Roadmap

- [ ] GitHub OAuth integration
- [ ] Support for private repositories
- [ ] Multi-repository conversations
- [ ] Support for additional Git providers

## License

This project is licensed under the MIT License.

---

<div align="center">

If you find this project useful, consider giving it a star.

</div>
