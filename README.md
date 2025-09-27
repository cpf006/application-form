# Infilla Application Platform

This repository hosts the early scaffolding for a centralized permit application experience. It currently contains:

- `/frontend`: React 18 + Vite project that renders a high-fidelity mock of the "Project information" form section.
- `/backend`: Placeholder directory for the future API and integration services.
- `/docs/system-plan.md`: Plan describing the proposed architecture, implementation phases, and learning goals.

## Getting Started (Frontend)
1. Install dependencies: `cd frontend && npm install`.
2. Run the development server: `npm run dev`.
3. Visit the printed local URL to interact with the mock interface.

## Next Steps
- Flesh out the backend service and API contracts to support configurable forms.
- Implement dynamic schema-driven rendering in the frontend based on the plan in `/docs/system-plan.md`.
- Set up linting/formatting and CI pipelines shared by both frontend and backend projects.
