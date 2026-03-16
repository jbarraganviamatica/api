# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ms-financiero** is a Node.js/Express financial microservice (Murano V3) that handles accounting, banking, payables, receivables, inventory, payroll, and compliance operations. It is part of a microservice ecosystem and communicates with other services (seguridad, inventario, archivo, ventas, nomina, autorizacion-docs) via axios.

## Development Commands

```bash
# Install dependencies
npm install

# Compile TypeScript
tsc

# Run (requires compiled dist/)
npm start   # nodemon watching dist/server.js with --max-old-space-size=1024
```

There is no test framework and no linter configured. `npm test` is a placeholder that returns an error.

Build output goes to `dist/`. The VS Code launch configuration in `.vscode/launch.json` supports debug mode via `--inspect`.

## Architecture

### Module Pattern

All feature logic lives in `src/modules/`. Each module follows a strict 4-layer pattern:

```
modules/<feature>/
├── routes.ts        # Express route definitions + validation middleware
├── controller.ts    # Request handlers (implements ControllerInterface)
├── component.ts     # Business logic (implements ComponentInterface)
├── repository.ts    # TypeORM queries (data access)
└── validations.ts   # express-validation schemas
```

The central route registration is `src/modules/routes.ts`, which mounts all sub-module routers onto the Express app.

### Entry Point Flow

`src/server.ts` → `ServidorExpress` (src/server/servidorExpress.ts) → applies middleware stack → calls `rutasOpciones(server)` to mount all routes.

**Middleware order:** CORS + Helmet → bodyParser → `tokenMdw` (JWT) → `conexionMdw` (DB) → optional `desencriptacionMdw` → `accessElasticMdw` (logging).

### Database

TypeORM v0.2.41 with MySQL. Two connection handles are used per request:
- Default connection (`getConnection()`) for write operations.
- `_con` for read-only queries (established in `conexionMdw`).

Entities are in `src/entities/`. Environment provides per-company database credentials to support multi-company isolation.

### Key Directories

| Path | Purpose |
|------|---------|
| `src/modules/` | 145+ feature modules (main business logic) |
| `src/entities/` | TypeORM entity models (~50+) |
| `src/globals/` | Constants, env variables, message strings |
| `src/interfaces/` | TypeScript interfaces by feature |
| `src/helpers/` | Shared utility functions |
| `src/middlewares/` | Express middleware (token, DB, decrypt, elastic) |
| `src/connections/` | TypeORM connection factory |

### Environment

The service reads from `.env`. Key variables:
- `MS_IP` / `MS_PUERTO` — bind address and port (default 5002)
- MySQL, Redis (localhost:6379), Elasticsearch (localhost:9200) connection details
- JWT public key for token validation
- 100+ feature-specific codes/types (payment methods, tax types, form codes, etc.)
- URLs for inter-microservice calls

### Notable Integrations

- **PDF/Excel generation:** pdfkit, pdfkit-table, excel4node, xlsx
- **Encryption:** Optional request/response encryption via node-forge (`desencriptacionMdw`)
- **Caching:** Redis for access control tracking
- **Logging:** Structured logs sent to Elasticsearch
- **Custom internal libs (viamatica):** asientos-contables, validaciones, logs, movimientos-bodega, seguridad-acceso, parametros


## Reglas para Tests Unitarios

### CRÍTICO — Comportamiento ante tests fallidos
- Si `npm test` falla, NUNCA modifiques los archivos `.test.ts`
- Los tests son la fuente de verdad del comportamiento esperado
- Un test fallido significa que el CÓDIGO FUENTE tiene un error, no el test
- Tu única acción permitida es reportar:
  1. Qué test falló y por qué
  2. En qué archivo fuente está el problema
  3. Qué línea específica causó el fallo
- NUNCA uses jest.fn(), mockReturnValue() o cualquier mock
  para silenciar un error real
- NUNCA cambies un expect() para que coincida con 
  el resultado incorrecto
- Si el usuario pide explícitamente corregir un test,
  pregunta primero: "¿Confirmas que el test está mal y no el código fuente?"

### CRÍTICO — tsconfig.json y archivos .ts fuera de src/

TypeScript infiere `rootDir` automáticamente. Si existen archivos `.ts` fuera de `src/`
(por ejemplo en `__mocks__/`), el `rootDir` pasa a ser `.` (raíz del proyecto)
y el output cambia de `dist/` a `dist/src/`, rompiendo `npm start`.

**Regla:** Siempre que haya `.ts` fuera de `src/`, verificar que `tsconfig.json` tenga:

```json
"include": ["src/**/*.ts"],
"exclude": ["node_modules", "__mocks__", "src/__tests__"]
```

Verificar con:
```bash
npx tsc && ls dist/server.js   # debe existir en dist/ directamente, no en dist/src/
```