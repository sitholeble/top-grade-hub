# Top Grade Hub

Simple accounting lessons site for tutors and students.

## Features

- Self-register as **tutor** or **student**
- Upload PDF, images, and Word (.doc/.docx)
- WhatsApp link-out only (no in-app messaging)
- Postgres when published (`DATABASE_URL`); local PGlite fallback

## Secrets

- **`AUTH_SECRET`** — required session signing key. Set it in Cursor app secrets for the published app (or export it locally). The app does not ship a default secret.
- **`DATABASE_URL`** — set by the Cursor host when the app has Postgres; leave unset for local PGlite.

## Develop

```bash
export AUTH_SECRET="$(openssl rand -base64 32)"
env -u DATABASE_URL npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).
