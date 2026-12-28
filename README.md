# Genestra AI Recruiter

The Genestra AI Recruiter frontend is a React, TypeScript, and Vite application for a recruitment workspace by Genestra Consulting. This stage provides the application shell, responsive navigation, theme support, dashboard presentation, and routed module placeholders.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local development URL when the server starts.

## Available commands

- `npm run dev` — start the Vite development server
- `npm run build` — run TypeScript project checks and create a production build
- `npm run lint` — run Oxlint
- `npm run preview` — serve the production build locally

## Application routes

- `/dashboard` — recruitment overview with explicitly illustrative sample metrics and records
- `/jobs` — searchable sample job list
- `/candidates` — searchable sample candidate directory
- `/resumes` — local-only file selection preview and illustrative resume records
- `/ai/matching` — AI matching placeholder; no AI services are connected
- `/ai/assistant` — AI assistant placeholder; no AI services are connected
- `/analytics` — analytics placeholder
- `/settings` — settings placeholder

## Structure

```text
src/
  components/
    layout/
      AppHeader.tsx
      AppLayout.tsx
      AppSidebar.tsx
    ui/
      EmptyState.tsx
      ErrorState.tsx
      LoadingState.tsx
      PageContainer.tsx
      PageHeader.tsx
  pages/
    Candidates.tsx
    Dashboard.tsx
    Jobs.tsx
    Placeholder.tsx
    Resumes.tsx
  services/
  types/
```

The visual system is implemented with CSS design tokens and responsive styles. Existing dependencies include React Router, Tailwind CSS, Lucide React, and Recharts; no additional packages are required for this stage.

No backend API, authentication, notification service, or AI functionality is connected. Dashboard metrics and listed records are illustrative sample content. Resume file selection is a browser-local preview only and does not upload or store files.
