# Tests for Ring-Based Visitor Identifier

This folder provides **Unit**, **Integration**, **Functional**, and **Non-Functional** tests.
It is designed to drop into the repository root (sibling to `backend-node` and `ios-swiftui`).

## Prereqs
- Node.js 18+
- For backend tests: install dev deps in project root or run from `tests/_meta`:
  ```bash
  cd tests/_meta
  npm install
  ```
- For load tests: [k6](https://k6.io/) installed locally.
- For iOS unit tests: Xcode 15+, XCTest.

## Running
### Unit (backend)
```bash
cd tests/_meta
npm run test:unit
```

### Integration (backend; expects server running at BASE_URL)
```bash
export BASE_URL=http://localhost:8080
cd tests/_meta
npm run test:integration
```

### Functional (end-to-end happy path; requires server + iOS device receiving APNs)
```bash
export BASE_URL=http://localhost:8080
cd tests/_meta
npm run test:functional
```

### Non-Functional
- Latency smoke with k6:
```bash
k6 run tests/nonfunctional/k6_latency_smoke.js
```

- Postman (collection file provided): import `tests/nonfunctional/postman_collection.json`

## Notes
- Ring has no official public API; snapshot fetches may vary. Tests favor **resilience** and **clear diagnostics**.
- iOS tests are provided as XCTest stubs to be placed into the Xcode project’s test target.
