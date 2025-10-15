# CI Wiring for Ring-Based Visitor Identifier

This folder contains **GitHub Actions** workflows to run tests automatically.

## Workflows
- `.github/workflows/backend-tests.yml`
  - **Unit**: always runs with Node 20 using **Vitest** (tests in `tests/backend/unit`)
  - **Integration**: runs **only if** `BASE_URL` secret is set (points at a running backend)
  - **Functional**: runs **only if** `BASE_URL` is set **and** `ENABLE_FUNCTIONAL` secret is `true`

- `.github/workflows/k6-smoke.yml`
  - Nightly (02:15 UTC) **latency smoke** using **k6** against `BASE_URL`

- `.github/workflows/ios-tests.yml`
  - Placeholder for iOS unit tests. Wire into your Xcode project when available.

## Required Repository Secrets
Set these in **Settings → Secrets and variables → Actions → New repository secret**:

- `BASE_URL` — URL of a running backend (e.g., `https://dev.example.com`)
- `ENABLE_FUNCTIONAL` — set to `true` to enable functional tests (requires `/simulate-event` to work server-side)

Optional (for future end-to-end in CI if you stand up ephemeral environments):
- `RING_REFRESH_TOKEN` — if your ephemeral backend needs it
- `APNS_SNS_PLATFORM_APPLICATION_ARN` — for SNS (APNs) in E2E
- any other service credentials needed by your dev environment

## Repo Structure Assumptions
```
/backend-node
/ios-swiftui
/tests
  |_ backend
  |_ nonfunctional
  |_ ios
  |_ _meta (test harness package.json)
```

## Notes
- The **integration** and **functional** jobs assume a backend is already running and accessible at `BASE_URL`. If you prefer to spin up the backend inside CI, you’ll need to provide a model file and mock Ring calls or inject a fake snapshot route.
- The **k6** job is light-weight and checks `/health` latency; extend to other endpoints as needed.
