# NTBC Web Application

This directory contains the **NTBC public website** built with **Next.js**.

The application is part of the NTBC Turborepo monorepo and represents the frontend responsible for rendering the public-facing website.

---

# Technology Stack

Core technologies used in this application:

- Next.js 15
- React 19
- TypeScript
- TailwindCSS v4
- Radix UI
- React Hook Form
- Zod

Additional UI utilities:

- Lucide Icons
- Motion
- Embla Carousel

---

# Requirements

Before running the application locally ensure you have:

- Node.js >= 22
- npm >= 10

Dependencies are installed from the **repository root** using npm workspaces.

---

# Install Dependencies

From the root of the repository:

```
npm install
```

---

# Development

From the repository root:

```
npm run dev:web
```

Or directly from this folder:

```
npm run dev
```

This starts the Next.js development server using **Turbopack**.

The site will be available at:

```
http://localhost:3000
```

---

# Build

From the repository root:

```
npm run build:web
```

Or directly inside this directory:

```
npm run build
```

---

# Start Production Server

After building:

```
npm run start
```

---

# Linting

Run ESLint:

```
npm run lint
```

---

# Styling

Styling is implemented using **TailwindCSS v4** with utility classes and component patterns.

UI primitives are largely built using **Radix UI** components.

---

# Forms & Validation

Forms are implemented using:

- React Hook Form
- Zod validation

---

# Content Rendering

The project includes support for rendering **Strapi blocks** using:

```
@strapi/blocks-react-renderer
```

Content structure and data sources depend on the integration configured for the project environment.

---

# Environment Variables

Environment variables should be placed in:

```
apps/ntbc-web/.env.local
```

Typical variables may include:

```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_API_URL=
```

The exact variables depend on integrations used by the platform.

---

# Project Structure

Typical directory layout:

```
app/            # Next.js App Router pages
components/     # Reusable UI components
lib/            # Utilities and helpers
public/         # Static assets
styles/         # Tailwind and global styles
```

---

# Notes for Future Developers

This application is part of a Turborepo monorepo and may rely on shared configuration located in the repository root.

Always install dependencies from the root and run development scripts through the root package.json when working within the full project.

---

# License

Proprietary – internal use for Nature Trust of British Columbia unless otherwise defined in contractual agreements.
