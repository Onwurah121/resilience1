# Payment Instruction Parser & Executor

This project provides a small Node.js library that parses financial payment instructions and executes them (simulated). It follows the requested template structure.

Features
- JSON schema validation using AJV
- Normalization of instructions
- Simulated executor with idempotency support
- Batch execution helper

Quick start

1. Install dependencies:

```powershell
npm install
```

2. Run tests:

```powershell
npm test
```

3. Run the demo CLI:

```powershell
npm start
```

Files
- `src/parser.js` - validation and normalization
- `src/executor.js` - simulated execution and idempotency
- `src/index.js` - demo usage
- `tests/` - Jest tests

Notes
- This project uses an in-memory idempotency store (Map). For real systems, persist idempotency state in durable storage.
- Follow Snyk instructions for security scanning of generated/changed code.
