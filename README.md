# Flowboard — Project Management Workspace

A task-management workspace prototype demonstrating task creation, workflow organization and browser-persisted state with **HTML, CSS and JavaScript**.

**Live demo:** https://project-management-saas-seven.vercel.app  
**Source:** https://github.com/Mehek-04/project-management-saas

## Product capabilities
- Create tasks with an owner, priority and workflow status.
- Filter tasks by workflow stage.
- Search task titles and owners.
- Update task status and view progress counters.
- Persist demo records in browser localStorage.
- Use a responsive board layout.

## Engineering highlights
- UI rendering based on task state.
- Form-driven task creation and status updates.
- Search and filter behavior.
- Browser persistence and Node.js smoke checks.

## Run locally
Open `index.html` in a modern browser.

Run automated checks with Node.js:
```bash
npm test
npm run check
```

## Data and scope
Starter tasks are fictional. Data is stored only in the current browser's localStorage. There is no backend, login, role-based access control or multi-user synchronization.

## Production engineering roadmap
A multi-user release would need an API, relational task/project schema, authenticated sessions, project membership authorization, conflict-safe updates, pagination and server-side validation.

## Interview discussion
Describe how task state flows from form input to rendering and persistence, and how you would prevent one project member from editing another team's tasks on a backend.
