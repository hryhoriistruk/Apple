# LOKYNEX SHOP

Apple electronics storefront for Ukraine. Next.js (App Router) + Django REST + PostgreSQL + Redis.

## Run

```bash
cp .env.example .env
docker compose up --build
```

- Storefront: http://localhost:3000 (design system preview: `/design-system`)
- API health: http://localhost:8000/api/v1/health/
- API docs: http://localhost:8000/api/docs/

Without Docker: `cd frontend && npm install && npm run dev`, and for the API create a virtualenv, `pip install -r backend/requirements.txt`, then `python manage.py migrate && python manage.py runserver` (needs PostgreSQL and Redis).

## Structure

```
frontend/   Next.js app, Tailwind design tokens (src/app/globals.css), UI components
backend/    Django project (config/) and domain apps (apps/*)
docs/       Implementation checklist
```

## Rules
- Payments run in labeled test mode until real LiqPay / WayForPay credentials are set; no fake successes.
- Demo data must carry a visible DEMO marker.
- The AI agent may only cite prices, specs and stock returned by catalog APIs.

Status: see `docs/CHECKLIST.md`.
