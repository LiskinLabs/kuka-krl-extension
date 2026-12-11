# Secrets Vault

Live credentials are stored outside the repository:

`C:\Projects\01_Robotics\kuka-krl-extension\private\`

Files:

- `SECRETS_AND_CREDENTIALS.md` - credential index and recovery notes.
- `cloudflare-worker.dev.vars` - Cloudflare Worker local-development secrets.
- `telemetry-admin.env.local` - telemetry admin local-development secrets.

Access is restricted to the operator account, `CodexSandboxUsers`, SYSTEM and
Administrators. Do not copy these files back into the repository.

For local Worker development, copy `cloudflare-worker.dev.vars` into `cloudflare-worker/.dev.vars`
temporarily, run the Worker, then remove it. For the admin dashboard, do the
same with `telemetry-admin.env.local` as `.env.local`. For production, use `wrangler secret put` and the
Vercel environment settings.

