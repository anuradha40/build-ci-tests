# Build CI tests - simulated delivery pipeline

## Scope

This submission implements a lint gate and a test gate for the supplied synthetic delivery-pipeline data. It uses no credentials, external accounts, production systems, or personal information.

## Files

- `practice-data.csv`: original supplied practice input, copied without changes.
- `data-dictionary.csv`: original supplied field definitions.
- `validation-template.csv`: completed validation evidence.
- `validate.js`: schema and constraint checks.
- `test.js`: normal, missing-input, and constraint-violation cases.
- `.github/workflows/ci.yml`: GitHub Actions CI configuration.

## Assumptions and constraints

- Required columns and order: `run_id,stage,status,duration_seconds,version`.
- `run_id` is text matching `RUN-####` and must be unique.
- `stage` is one of `received`, `processing`, `shipped`, `complete`.
- `status` is one of `pending`, `open`, `closed`.
- `duration_seconds` is an integer from 0 through 3600.
- `version` matches `Version 1` through `Version 5`.
- CSV values do not contain commas or quoted embedded newlines; this matches the supplied input.

## Reproduce locally

Requires Node.js 20 or newer.

```bash
npm run lint
npm test
```

Expected result: the supplied 24-row input passes lint; the three test cases report normal input as PASS, missing input as EXPECTED FAIL, and constraint violation as EXPECTED FAIL.

## Original-to-output workflow

1. Copy the supplied practice CSV into this folder unchanged.
2. Apply the documented schema and constraints in `validate.js`.
3. Run the lint gate against the supplied input.
4. Run the three test cases and record their observed results and evidence in `validation-template.csv`.
5. Commit the folder; the workflow runs both gates on push and pull request.

## Limitations

This is a simulated pipeline. It validates structure and documented field constraints only; it does not verify business transitions between stage and status, external services, deployment artifacts, or production behavior.
