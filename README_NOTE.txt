This archive is a best-effort refactor based on the uploaded backend src and frontend app folders.

What was changed:
- Frontend reorganized to Next.js App Router + features-based structure.
- Public routes: /login and /register.
- Protected routes: /restaurants, /restaurants/[id], /orders, /orders/[id].
- Backend migrated from Mongoose-style source structure to Postgres + TypeORM.
- Dockerfiles and docker-compose.yml added.

Important:
- The original upload did not include the full package.json / tsconfig / Docker files, only backend src and frontend app.
- Because of that, package manifests and container files here were recreated from scratch to match the refactor.
- Existing old Jest tests were not migrated in this pass.
