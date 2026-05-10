# Postman E2E – fiqih-class8-api

End-to-end Postman suite covering all major routes with **positive and negative** test cases.

## Files

- `fiqih-class8-api.postman_collection.json` — the collection (E2E flow with chained variables)
- `fiqih-class8-api.postman_environment.json` — local environment (`baseUrl=http://localhost:5000/api`)

## How to run

### Option A — Postman GUI (Collection Runner)

1. Postman → **Import** both JSON files.
2. Select the env **fiqih-class8-api · local** (top-right).
3. Open the collection → **Run** → keep order, iterations = 1, click **Run**.

### Option B — CLI (Newman)

```bash
npm i -g newman
newman run postman/fiqih-class8-api.postman_collection.json \
  -e postman/fiqih-class8-api.postman_environment.json \
  --reporters cli,junit --reporter-junit-export newman-report.xml
```

## Flow

The collection runs in this order (each step persists IDs into the environment for the next):

1. **00 · Health** — public `GET /all/course`
2. **01 · Admin Auth** — register (negative + positive) → login (negative + positive) → profile (negative + positive)
3. **02 · Categories** — course & blog categories (negative + positive)
4. **03 · Course** — create (no-auth/invalid/positive) → list (admin + public) → details (positive + invalid id)
5. **04 · Lesson** — create (empty + positive) → list
6. **05 · Student Auth** — login (missing/wrong/positive). *Skips student-only steps if no fixture exists.*
7. **06 · Course Enroll & Review** — enroll (no-auth + positive), review (negative rating range)
8. **07 · Blog** — create (negative + positive) → list
9. **08 · Job** — create (negative + positive) → list → details
10. **09 · Cleanup** — best-effort deletes + admin logout

## Notes

- The collection generates a `runSuffix` (last 6 digits of `Date.now()`) on each run so unique fields (admin username, titles) won't collide when re-running.
- Student-only requests **gracefully skip** if you have not seeded a student account matching `studentMobile` / `studentPassword`. To enable them, pre-create a student via your seed script and set the env vars accordingly.
- All assertions are pure `pm.test(...)` — failures are reported by Newman exit code, suitable for CI.
