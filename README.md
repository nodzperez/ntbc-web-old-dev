# NTBC Website Platform

This repository contains the source code for the **Nature Trust of British Columbia (NTBC)** website.

The project is structured as a **Turborepo monorepo** and includes the website application and infrastructure configuration used to deploy the platform.

This repository serves as the canonical technical reference for development, deployment, and future handoff of the NTBC website.

---

# Monorepo Architecture

The project uses **Turborepo** for task orchestration and monorepo management.

Turborepo enables:

- Incremental builds
- Task pipelines
- Shared tooling across applications
- Consistent dependency management

Infrastructure for the project is managed using **SST (Serverless Stack)**.

---

# Repository Structure

```
.
├── apps
│   └── ntbc-web        # Public NTBC website (Next.js)
│
├── packages
│   ├── eslint-config
│   └── typescript-config
│
├── sst.config.ts       # SST infrastructure configuration
├── turbo.json
├── package.json
└── README.md
```

All applications and packages are written in **TypeScript**.

---

# Technology Stack

Core technologies used in this project include:

- **Next.js**
- **React**
- **TypeScript**
- **Turborepo**
- **SST (Serverless Stack)**
- **Node.js**

Development tooling includes:

- ESLint
- Prettier

---

# Requirements

To run the project locally you will need:

- **Node.js >= 22**
- **npm >= 10**

The repository uses **npm workspaces** for dependency management.

---

# Install Dependencies

From the repository root:

```
npm install
```

---

# Development

To start the development environment for the website:

```
npm run dev
```

This runs the **ntbc-web** application using Turborepo.

---

# Running the Website Only

```
npm run dev:web
```

---

# Build

Build all packages and apps:

```
npm run build
```

Build only the website:

```
npm run build:web
```

---

# Infrastructure (SST)

Infrastructure for the project is managed using **SST**.

Run infrastructure locally:

```
npm run sst:dev
```

Deploy to staging:

```
npm run sst:deploy:staging
```

Deploy to production:

```
npm run sst:deploy:production
```

Remove deployed stacks:

```
npm run sst:remove:dev
npm run sst:remove:staging
npm run sst:remove:production
```

Install SST tunnel support:

```
npm run sst:install:tunnel
```

---

# Code Quality

Lint the repository:

```
npm run lint
```

Check types:

```
npm run check-types
```

Format code:

```
npm run format
```

---

# Environment Variables

Environment variables should be defined inside the application directory when running locally:

```
apps/ntbc-web/.env.local
```

The exact variables required depend on integrations used by the website.

---

# Ownership

Client: **Nature Trust of British Columbia**

This repository contains the implementation of the NTBC website and may be used by future development teams for maintenance and continued development.

---

# License

Proprietary – internal use for NTBC unless otherwise defined in contractual agreements.
