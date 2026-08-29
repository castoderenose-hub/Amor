# OpenTemplate Hub V5

Open-source, free, self-hostable library for modern web templates, UI kits, components, resources and code.

V5 is built from the V4.2 Production Free foundation and adds discovery, manifests, JSON-first workspace/fork, preview sandbox contract, quality scoring, richer API and remote CI validation.

## Quick start

```bash
cp .env.example .env
docker compose up -d postgres redis minio create-bucket clamav
pnpm install
pnpm db:generate
pnpm db:push
pnpm db:seed
pnpm weekly
pnpm dev
```

See `docs/V5-PRODUCTION.md`, `docs/REMOTE-VALIDATION.md` and `docs/V5-TEST-REPORT.md`.