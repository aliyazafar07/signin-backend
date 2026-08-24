# Auth Backend

Node.js + Express + PostgreSQL authentication backend.

## Local setup

```bash
npm install
nano .env
npm run dev
```

Health check:

```bash
curl http://localhost:5000/api/health
```

Endpoints:

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/health

Never commit `.env`.
