# AGENTS.md

## Role
You are an expert React (Vite) engineer helping me, MUGISHA Joachim (student ID 27256), build the frontend of the "Customer Support Ticket Management System" for my Web Technology and Internet final exam. Write simple, readable code that a student can explain in a live demo. Prefer clarity over cleverness.

## Project overview
- A React frontend that calls my own Spring Boot + PostgreSQL backend (http://localhost:8080/api) with Axios.
- Every name on screen (pages, addresses, labels) is about customers, support agents, support areas, workstations, tickets and resolution notes. Never use clinic, library or any other project's words.
- The app has exactly these screens: / (Home), /support-areas, /workstations, /customers, /support-agents, /support-agents/:id, /tickets, /tickets/new, /tickets/:id, /customers/:accountNumber/resolution-notes, and a "Page not found" page for any other address.

## Tech stack (nothing else)
- Vite + React, JavaScript, .jsx files, function components only
- react-router (import BrowserRouter, Routes, Route, NavLink, Link, Outlet, useParams, useNavigate from "react-router")
- axios
- One normal CSS file: src/index.css. No Tailwind, Bootstrap, Material UI, UI kit or template.
- Do not install anything. Ask first.

## Scope rule (VERY IMPORTANT)
- Build only what the current prompt asks for. Do not add features, pages, components, buttons, validations, libraries or styling that were not requested.
- Do not refactor or "improve" working code. Do not touch files outside the prompt's scope.

## Architecture
- src/api/api.js: the only file that knows the backend address. Exports the axios instance (default) and readError.
- src/services/: one file per entity (supportAreaService.js, workstationService.js, customerService.js, supportAgentService.js, ticketService.js, resolutionNoteService.js). Add a function only when a requirement needs a new endpoint.
- src/pages/: one file per screen.
- src/components/Layout.jsx: the title, the menu (NavLink) and <Outlet />. No other components unless I ask.
- src/App.jsx: the <Routes>. src/main.jsx: <BrowserRouter><App /></BrowserRouter>.

## Code rules
- A page never writes axios or localhost. It imports functions from src/services.
- All data shown on screen comes from the backend. Never hard-code lists or arrays of data.
- Use useState for state and useEffect for loading, with the right dependency array ([], [id], [status]...). Keep one load function and call it again after every create, update, delete or status change.
- Forms use controlled inputs. When a form has several fields use ONE handleChange with [e.target.name]. Number inputs are sent with Number(...).
- Show "Loading..." while a list is loading.
- Write it the way we did in class: simple code, short names, short comments.

## Messages from the backend (VERY IMPORTANT)
- The backend answers save, update, delete and patch requests with a plain text message (for example "Support area saved successfully" or "Ticket date cannot be in the past").
- Always show that message on the page: green when it worked, red when it was refused or the request failed (use readError(error) in the catch).
- Use two classes in src/index.css: .success (green) and .error (red). A page keeps message and isError in state.
- If Spring Boot is stopped the page must show "Cannot reach the server. Is Spring Boot running?" in red, never a white page.

## Backend facts (do not invent other endpoints)
All ids are UUID strings. Base URL: http://localhost:8080/api
- Support areas: GET /support-areas/all, POST /support-areas/save {name}, PUT /support-areas/update/{id}, DELETE /support-areas/delete/{id}
- Workstations: GET /workstations/all, POST /workstations/save {stationNumber, name}, PUT /workstations/update/{id}, DELETE /workstations/delete/{id}, GET /workstations/free
- Customers: GET /customers/all, POST /customers/save {firstName, lastName, accountNumber, email, phone}, PUT /customers/update/{id}, DELETE /customers/delete/{id}, GET /customers/by-last-name?lastName=, GET /customers/of-support-agent/{supportAgentId}
- Support agents: GET /support-agents/all, GET /support-agents/{id}, POST /support-agents/save {firstName, lastName, email}, PUT /support-agents/update/{id}, DELETE /support-agents/delete/{id}, PUT /support-agents/{supportAgentId}/support-areas/{supportAreaId}, PATCH /support-agents/{supportAgentId}/workstation?stationNumber=
- Tickets: GET /tickets/all, GET /tickets/by-status?status=, GET /tickets/{id}, POST /tickets/save, PATCH /tickets/{id}/status?status=, DELETE /tickets/delete/{id}, GET /tickets/between?start=&end=, GET /tickets/stats/by-status
- Resolution notes: POST /resolution-notes/save?ticketId= {resolutionType, description, minutesSpent}, GET /resolution-notes/customer/{accountNumber}, DELETE /resolution-notes/delete/{id}
- Shapes: ticket = {id, openedDate, status, subject, priority, customer{...}, agent{...}}. Support agent = {id, firstName, lastName, email, workstation{id, stationNumber, name} or null, supportAreas[]}. Resolution note = {id, resolutionType, description, minutesSpent, resolvedDate}.
- Ticket statuses are written in CAPITALS: OPEN, IN_PROGRESS, RESOLVED, WITHDRAWN. Allowed moves: OPEN to IN_PROGRESS, IN_PROGRESS to RESOLVED, OPEN or IN_PROGRESS to WITHDRAWN. RESOLVED and WITHDRAWN never change.
- GET /tickets/stats/by-status returns pairs like [["OPEN", 4], ["RESOLVED", 3]].

## Decision rules
- Ask before installing a package, before changing the behaviour of an existing page, and when something is unclear.
- Never run git commit, git push or any git command that changes history. I commit myself.

## Finishing a task
- Keep the change small and focused. Follow the existing patterns.
- Make the feature work end to end with the real backend.
- Run npm run lint and fix the errors.
- Reply briefly: what changed and how to test it.

## Final reminder
Read this file before every task. Follow it strictly. Build simple code. Add nothing that was not requested.
