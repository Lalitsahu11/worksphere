# Assessment 01 – Frontend Architecture

## Project
WorkSphere – Multi-Tenant Project Management & Workflow Automation Platform

## 1. Technology Stack
- Next.js 16.5.3 App Router
- React
- TypeScript
- Tailwind CSS
- Express.js
- PostgreSQL
- Vitest
- React Testing Library
- Supertest

## 2. Frontend Architecture
The frontend uses Next.js App Router with separate dashboard pages and layouts for four roles:

- Platform Administrator: /admin
- Organization Owner: /owner
- Project Manager: /manager
- Team Member: /member

Shared components:
- DashboardLayout
- Sidebar
- AuthGuard
- AIAssistant

The DashboardLayout provides a reusable workspace structure and role-specific navigation.

## 3. Authentication and Authorization
- Login stores the authentication token and user membership information in sessionStorage.
- AuthGuard checks for an authenticated session.
- Role-aware route protection checks the user's organization membership role before rendering a dashboard.
- Users without a valid session are redirected to the login page.
- Users with a different role are redirected to their assigned dashboard.
- Invalid stored session data is cleared.

Note: Client-side route protection complements backend authorization; it is not a replacement for server-side security.

## 4. Backend Authorization and APIs
Organization role authorization middleware checks:
- Authentication status.
- Organization membership.
- Required organization role.

Dashboard API endpoints include:
- Organization dashboard statistics.
- Project creation.
- Project listing.
- Project status updates.

Project management endpoints currently restrict access to organization owners and administrators.

## 5. Implemented UI and Workflows
- Four role-specific dashboard routes and layouts.
- Shared workspace header and sidebar.
- Organization dashboard statistics integration.
- Project creation and listing.
- Project status updates.
- Tailwind CSS-based interface.

## 6. Automated Testing

Latest local test results:

Backend:
- Test files: 7 passed
- Tests: 25 passed

Frontend:
- Test files: 3 passed
- Tests: 11 passed

Total: 36 tests passed.

Coverage includes:
- Authentication-required requests.
- Organization role authorization.
- Dashboard statistics.
- Project creation validation.
- Authorized project creation.
- Role-specific navigation.
- AuthGuard authorized and unauthorized cases.
- Invalid session handling.

## 7. Build Verification
- Backend TypeScript build: Passed (`npm --prefix backend run build`)
- Frontend production build: Passed (`npm --prefix frontend run build`)

These are local verification results.

## 8. Deployment
Frontend URL:
https://worksphere-gamma-ruddy.vercel.app/

Backend URL:
https://worksphere-backend-yz4c.onrender.com

GitHub Repository:
https://github.com/Lalitsahu11/worksphere

Note: The latest local changes must be committed, pushed and deployed before claiming that the live deployment includes these updates.

## 9. Remaining Work and Limitations
- Verify role-specific access against the deployed application.
- Verify authorization across all backend routes and organization boundaries.
- Test responsive behaviour and accessibility across screen sizes.
- Expand frontend form validation and failure-state testing.
- Complete the AI assistant extension requirements, including streaming, cancellation, conversation history, sources and feedback.
- Capture screenshots and a demonstration recording.
- Finalize assessment-specific evidence and submission materials.

## 10. Conclusion
WorkSphere has an implemented multi-role frontend foundation, reusable dashboard architecture, authentication integration, organization-level authorization, project workflows and automated tests.

The current local verification shows 36 passing automated tests and successful backend and frontend builds. Further acceptance testing, AI extension work and submission evidence are still required before this assessment can be considered fully complete.
