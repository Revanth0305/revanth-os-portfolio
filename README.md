# `REVANTH.OS` — Automated $0-Cost Engineering Portfolio

Futuristic, obsidian-themed interactive mission control portfolio for **Revanth Gowda P**, showcasing **8 live deployed software systems** with zero paid APIs and zero always-on backend servers.

## Key Features

- **Interactive 3D System Topology (`Three.js`)** connecting all 8 deployed systems to 9 shared engineering layers — with automatic **2D SVG / touch mobile fallback** and full `prefers-reduced-motion` support.
- **Blueprint Inspector Drawer** with verified metrics, real UI screenshots, architecture flow, key engineering decisions, and wake-aware launch badges.
- **Dual-Mode Viewing**: `Control Plane` (engineers/CTOs) and **`60s View`** (clean executive recruiter summary).
- **`Ctrl+K` / `Cmd+K` Command Palette (`cmdk`)** for instant navigation, stack filtering, and shell commands.
- **Interactive CLI Terminal** with autocomplete, command history, clickable chips, and `sudo hire revanth`.
- **Proof Labs** featuring an interactive DocuVerify OCR jump slider (`36.7% → 90.6%`), DermaLens Grad-CAM preview (`0.9608` AUC), FleetWise ledger/locking card (`?demo=1`), PulseGuard PdM (`0.9993` AUC), and TestPilot QA CI proof.
- **Automated $0 Telemetry**: GitHub Actions cron (`.github/workflows/telemetry.yml`) refreshes `public/telemetry.json` every 12 hours using GitHub API + wake-safe static Netlify checks.
- **Embedded PDF Resume Viewer** (`Times New Roman`, 1 page) + copy-email/`mailto:` contact terminal (optional `VITE_WEB3FORMS_ACCESS_KEY` supported).
- **Optional Web Audio UI SFX** (OFF by default, zero asset bytes).

## Security Guardrail

**FleetWise** links strictly to `https://fleetwise-web-2wg3.onrender.com/?demo=1` (isolated in-browser sample demo). No production login URLs or demo credentials appear anywhere in this repository.

## Local Development

```bash
npm install
npm run dev
npm test
npm run build
```

To refresh live telemetry locally:

```bash
npm run telemetry
```

## Free Custom Domain

See [docs/IS_A_DEV_PR_GUIDE.md](docs/IS_A_DEV_PR_GUIDE.md) for the ready-to-submit `revanth.is-a.dev` PR configuration.
