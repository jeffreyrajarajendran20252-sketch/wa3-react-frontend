# WA-3: React Frontend

A responsive React + Vite frontend that consumes a REST API with React Router, loading/error states, and client-side form validation.

## Features & Routes
- `/` — List view fetching live records from the REST API
- `/items/:id` — Detail view with delete support
- `/create` — Create record form with client-side validation
- `/items/:id/edit` — Edit record form pre-populated from the API

## Setup & Running Locally
1. Install dependencies: `npm install`
2. Configure `.env`:
   - `VITE_API_BASE_URL=http://127.0.0.1:8000/api`
   - `VITE_API_TOKEN=your_optional_token_here`
3. Start dev server: `npm run dev`
4. Production build check: `npm run build`
