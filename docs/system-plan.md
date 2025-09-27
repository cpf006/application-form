# Centralized Permit Application Platform Plan

## Product Objectives
- Provide a single, configurable application experience that adapts to diverse jurisdiction requirements.
- Reduce applicant friction through clear guidance, contextual questions, and proactive validation.
- Improve staff efficiency by delivering complete, structured submissions directly into systems of record.
- Enable non-technical staff to maintain form content without engineering releases.

## System Architecture Overview

### Frontend (React SPA)
- **Tech stack**: React 18 + Vite, React Router, component library (custom or design system such as Radix), state management via React Query/Zustand.
- **Responsibilities**: render dynamic form schema, manage client-side validation, autosave progress, upload documents, handle authentication-free access via tokenized links.
- **Key capabilities**:
  - Schema-driven rendering engine supporting conditional logic, repeatable sections, document requirements.
  - Draft persistence to local storage and remote API, with resume links.
  - Accessibility-compliant form controls and layout.
  - Analytics instrumentation to capture drop-off and error hot spots.

### Backend (API + Configuration Service)
- **Tech stack**: Node.js (NestJS) or similar; PostgreSQL for relational data; S3-compatible storage for uploads; Redis for caching.
- **Services**:
  - **Form Configuration Service**: stores form schemas, versioning, and publishing workflow for staff editors.
  - **Application Service**: handles draft creation, updates, final submission, and document storage.
  - **Integration Gateway**: transforms submissions to jurisdiction-specific payloads and delivers via API, SFTP, or email.
  - **Auth & Access**: lightweight token issuance for shareable links; optional role-based access for staff dashboards.

### Admin Authoring Experience
- Low-code editor enabling conditional logic, question ordering, required documents, validation rules.
- Preview mode to test applicant experience before publishing.
- Audit log of changes and ability to roll back schema versions.

## Data Model Sketch
- **Jurisdiction**: metadata, integration settings.
- **FormTemplate**: JSON schema, version, status, associated jurisdiction(s).
- **Question**: stored within schema, includes type, conditional rules, validation, document requirements.
- **ApplicationDraft**: applicant contact info, progress state, partial answers, auto-save timestamps.
- **ApplicationSubmission**: immutable snapshot, document references, submission status lifecycle.
- **Document**: file metadata, storage key, validation status.
- **UserToken**: share/resume link tokens with expiration and scope.

## Key Flows
1. **Applicant starts application**
   - Visit shareable link → fetch published schema.
   - Render sections/questions relevant to applicant via conditional evaluation engine.
   - Autosave answers locally; on signaled intervals or navigation, sync to backend using anonymous draft token.

2. **Document requirements**
   - As applicant answers questions, evaluate document condition rules.
   - Present required/optional document checklist with upload components.
   - Perform client-side validations (file type/size) before uploading.

3. **Submission**
   - Final validation executed client-side and server-side.
   - Backend stores submission snapshot, triggers integration gateway to send to system of record.
   - Provide confirmation receipt and follow-up steps.

4. **Staff authoring**
   - Staff logs into admin UI → edits schema with visual builder or JSON editor.
   - On publish, create new FormTemplate version and schedule effective date.
   - Notify relevant stakeholders of changes.

## Implementation Phases
1. **Foundation (Week 1-2)**
   - Set up monorepo structure with `/frontend` and `/backend`.
   - Implement design system primitives, layout, and initial static page (as included in this repo).
   - Scaffold backend service with NestJS, configure database migrations, establish CI/CD pipeline.

2. **Dynamic Form Engine (Week 3-5)**
   - Define JSON schema format for questions, sections, conditional logic, document rules.
   - Build React renderer that consumes schema and maintains state.
   - Add validation layer leveraging JSON Schema or custom rules.
   - Implement autosave to backend drafts API.

3. **Document Management & Submission (Week 6-8)**
   - Integrate upload service (presigned URLs), progress indicators, and error handling.
   - Finalize submission workflow, including server-side validation and integration dispatch hooks.
   - Build applicant confirmation and resume link experience.

4. **Admin Authoring Tool (Week 9-12)**
   - Deliver form builder UI with drag-and-drop or structured editing.
   - Implement workflow: draft → review → publish, including version history and rollback.
   - Extend backend to support access control, audit logging, and schema diffing.

5. **Refinement & Learnings (Ongoing)**
   - Collect analytics on question drop-off; iterate on UX.
  - Conduct user testing sessions with applicants and staff to validate assumptions.
  - Add integration adapters for priority jurisdictions.
  - Harden performance, accessibility, and security posture.

## Learning Goals & Feedback Loops
- **User Research**: Weekly usability sessions to observe applicants completing tasks.
- **Analytics**: Track completion rate, time per section, validation errors to prioritize improvements.
- **Technical Metrics**: Monitor API latency, error rates, and integration delivery success.
- **Team Rituals**: Post-launch retrospectives and blameless postmortems to capture insights.

## Risks & Mitigations
- **Schema Complexity**: Start with opinionated schema, evolve as new requirements surface. Provide migration tooling.
- **Integration Variability**: Abstract integration gateway with plugin architecture; maintain sandbox environments per jurisdiction.
- **Security & Privacy**: Encrypt sensitive data at rest/in transit, implement file scanning, comply with jurisdictional data policies.
- **Change Management**: Provide training and guardrails for staff authoring tool (validation previews, staged rollout).

## Next Steps
- Align on MVP scope and success metrics with stakeholders.
- Prioritize jurisdictions for pilot launch.
- Begin detailed UI design for dynamic form components and admin editor.
