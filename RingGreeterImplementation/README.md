# RingGreeter (Ring-Based Visitor Identifier)

A lightweight **iOS + Node.js** system that listens for **Ring** doorbell motion/dings, grabs a snapshot,
runs local face-embedding matching, and sends **actionable push notifications** to iPhone with:
**Identify audibly**, **Identify text only**, and **Do not identify**. If unknown: **Add visitor**, **Greet** (open Ring app), **Ignore**.

> ⚠️ **Important**: Ring has **no official public API** for third-party apps. This repo uses an **unofficial** library.
> APIs and behavior may change without notice. Treat this as a prototype with appropriate disclaimers.

---

## Repository Structure

```
backend-node/        # Node + TypeScript backend (Express, ONNX Runtime, SQLite)
ios-swiftui/         # Native iOS skeleton (SwiftUI + AVSpeech/TTS)
aws-cdk/             # CDK skeleton for future infra-as-code
tests/               # Unit, Integration, Functional, Non-Functional (k6, Postman), iOS stubs
.github/workflows/   # GitHub Actions: unit/integration/functional CI + nightly k6 smoke
docs/                # Charter, Detailed Spec (AWS), Project Plan, Gantt, Test Plan, 1-pagers
```

## Quick Start (Backend)

```bash
cd backend-node
npm install
cp .env.example .env
# Edit .env with your values (RING_REFRESH_TOKEN, APNS SNS Platform ARN, etc.)
npm run dev
```

Endpoints:
- `GET /health` — health probe
- `POST /simulate-event` — triggers snapshot→embedding→match (for testing)
- `POST /enroll` — body: `{ "name": "Alice" }` to save current snapshot embedding

## Quick Start (iOS)

Open **ios-swiftui/** in Xcode 15+. The app registers notification actions and uses **AVSpeechSynthesizer** to speak
the result when **Identify audibly** is tapped. Wire this to your push setup (APNs via SNS) when ready.

## Tests

See **tests/README.md** for full instructions. Highlights:

- **Unit** (Vitest): `cd tests/_meta && npm install && npm run test:unit`
- **Integration** (Vitest): requires a running backend → set `BASE_URL` and run `npm run test:integration`
- **Functional** (Vitest): enable when `/simulate-event` works remotely
- **Non-Functional**: `k6 run tests/nonfunctional/k6_latency_smoke.js`

## CI (GitHub Actions)

Workflows in `.github/workflows/`:
- `backend-tests.yml`: Unit on each push/PR; Integration and Functional if `BASE_URL` and `ENABLE_FUNCTIONAL` secrets are set
- `k6-smoke.yml`: nightly latency smoke against `BASE_URL`
- `ios-tests.yml`: placeholder until the iOS project is ready for xcodebuild

### Required Repo Secrets

- `BASE_URL` — your dev backend (e.g., `https://dev.example.com`)
- `ENABLE_FUNCTIONAL` — set to `true` to run functional tests

(Optional for end-to-end in CI: `RING_REFRESH_TOKEN`, `APNS_SNS_PLATFORM_APPLICATION_ARN`, etc.)

## Docs

All planning artifacts are in **docs/**, including:
- Charter, Detailed Spec (AWS-first), Project Plan, Test Plan
- Gantt (CSV + PNG), 1-page Spec + Stakeholder Brief

## Licensing

- Node runtime: open-source
- ONNX Runtime: MIT
- This repo: choose a license appropriate for your organization.

## Disclaimer

- No verified API to make a Ring device speak on demand; **Greet** opens the Ring app instead.
- Snapshot availability/latency may depend on model and subscription.
- Treat as **prototype**; expect changes to upstream Ring behavior.

© 2025. All rights reserved.
