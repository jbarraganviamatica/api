# Migration System Documentation

## Overview

This directory contains a complete migration system for transforming the PHP Zend Framework 1.x codebase to Node.js/TypeScript with multi-tenant support.

## Structure

```
.claude/
├── agents/                      # Specialized AI agents
│   ├── migration-architect.md   # Main architect agent (planning & strategy)
│   ├── php-analyzer.md          # PHP code analysis agent
│   ├── code-generator.md        # TypeScript code generation agent
│   └── migration-validator.md   # Migration validation agent
│
├── commands/                    # Migration commands
│   └── migrate.md              # Complete command reference
│
├── templates/                   # Code generation templates (Handlebars)
│   ├── entity.ts.hbs
│   ├── repository.ts.hbs
│   ├── controller.ts.hbs
│   ├── routes.ts.hbs
│   ├── validations.ts.hbs
│   ├── interface.ts.hbs
│   ├── tenant-connection-manager.ts.hbs
│   └── tenant-resolver-middleware.ts.hbs
│
├── examples/                    # Real-world examples based on actual DB
│   ├── seg-grupo-empresarial-entity.ts
│   ├── tenant-connection-manager.real.ts
│   ├── tenant-resolver-middleware.real.ts
│   ├── login-flow-real.example.ts
│   └── master-database-config.real.ts
│
├── plans/                       # Migration plans (generated)
│   └── {module}-migration-plan.md
│
├── reports/                     # Analysis reports (generated)
│   ├── {module}-analysis.md
│   └── {module}-metadata.json
│
└── README-MIGRATION.md         # This file
```

## Quick Start

### 1. Initialize Migration Infrastructure

```bash
/migrate init
```

This will:
- Create `src/` directory structure
- Generate master database configuration
- Create tenant connection manager
- Set up JWT infrastructure
- Generate TypeScript configuration files

### 2. Analyze First Module (Seguridad)

```bash
/migrate analyze-module seguridad
```

This will scan the PHP module and generate:
- Component inventory
- Dependency graph
- Complexity assessment
- Migration recommendations

### 3. Generate Migration Plan

```bash
/migrate plan seguridad
```

Creates a detailed migration plan with:
- Entity migration order
- Task breakdown
- Effort estimation
- Success criteria

### 4. Generate Code for First Entity (Usuario)

```bash
/migrate generate all seguridad usuario
```

This generates:
- TypeORM entity
- Repository
- Controller
- Routes
- Validation schemas
- Interfaces

### 5. Validate Migration

```bash
/migrate validate seguridad usuario
```

Verifies:
- All files generated
- TypeScript compiles
- Tests pass
- API parity with PHP

## Multi-Tenant Architecture

### Database Structure

**Master Database**: `maestra_empresa`
- **Table**: `seg_grupo_empresarial`
- **Purpose**: Stores tenant metadata and connection information

**Key Fields**:
```sql
seg_grupo_empresarial {
  id: INT PRIMARY KEY
  nro_identificacion_empresa: VARCHAR(13)  -- RUC (used for login)
  nombre: VARCHAR(100)                     -- Company name
  key_autorizacion: VARCHAR(50)            -- Tenant key (used in JWT)

  -- Database connection info
  cnx_ip: VARCHAR(20)                      -- Tenant DB host
  cnx_nombre_bd: VARCHAR(40)               -- Tenant DB name
  cnx_puerto: INT                          -- Tenant DB port
  cnx_usuario: VARCHAR(40)                 -- Tenant DB user
  cnx_clave: VARCHAR(40)                   -- Tenant DB password

  estado: VARCHAR(1)                       -- Status ('A' = Active)
  fec_vigencia_contrato: DATE              -- Contract expiration
}
```

### Login Flow

1. **User provides**: `nroIdentificacion` (RUC), `email`, `password`
2. **System queries** master DB: `seg_grupo_empresarial` by `nro_identificacion_empresa`
3. **System extracts** connection details: `cnx_ip`, `cnx_nombre_bd`, etc.
4. **System connects** to tenant database
5. **System validates** user credentials in tenant DB
6. **System generates** JWT with `keyAutorizacion`
7. **Client receives** token and uses it for all subsequent requests

### JWT Payload

```typescript
{
  userId: number;
  companyId: number;
  keyAutorizacion: string;  // From seg_grupo_empresarial.key_autorizacion
  email: string;
  perfilId: number;
  permissions: string[];
  iat: number;
  exp: number;
}
```

### Request Flow

```
1. Client sends request with JWT token
2. authMiddleware verifies JWT signature
3. tenantResolverMiddleware:
   - Extracts keyAutorizacion from JWT
   - Gets tenant DB connection from pool
   - Attaches connection to req.tenantDb
4. Controller uses req.tenantDb for queries
5. Response sent to client
```

## Agents

### Migration Architect
**File**: `.claude/agents/migration-architect.md`

Main architect responsible for:
- Module analysis and planning
- Architecture design decisions
- Multi-tenant strategy
- Code generation oversight
- Quality assurance

**Key Decisions**:
- Multi-tenant approach: Database-per-tenant
- Single token with tenant resolution (not two-token approach)
- Connection pooling per tenant
- JWT contains `keyAutorizacion` for tenant resolution

### PHP Analyzer
**File**: `.claude/agents/php-analyzer.md`

Analyzes PHP code:
- Scans module structure
- Extracts method signatures
- Identifies database queries
- Maps dependencies
- Generates metadata JSON

### Code Generator
**File**: `.claude/agents/code-generator.md`

Generates TypeScript code from PHP:
- Entity from Model
- Repository from DAO
- Controller from BO
- Routes from Controller
- Validations from BO logic
- Interfaces from Structure

### Migration Validator
**File**: `.claude/agents/migration-validator.md`

Validates migration:
- Structural completeness
- Code quality (TypeScript, ESLint)
- Functionality preservation
- API contract parity
- Performance benchmarks
- Security checks
- Multi-tenant isolation

## Commands

Full command reference in `.claude/commands/migrate.md`

### Essential Commands

| Command | Description |
|---------|-------------|
| `/migrate init` | Initialize migration infrastructure |
| `/migrate analyze-module <module>` | Analyze PHP module |
| `/migrate plan <module>` | Create migration plan |
| `/migrate generate all <module> <entity>` | Generate all components |
| `/migrate validate <module> <entity>` | Validate migration |
| `/migrate test-api <module> <entity>` | Compare PHP vs TypeScript APIs |

## Templates

Handlebars templates for code generation:

- **entity.ts.hbs**: TypeORM entities
- **repository.ts.hbs**: Repository pattern with TypeORM
- **controller.ts.hbs**: Express controllers
- **routes.ts.hbs**: Express routes with middleware
- **validations.ts.hbs**: Joi validation schemas
- **interface.ts.hbs**: TypeScript interfaces and DTOs

Templates use context variables like:
```javascript
{
  module: "seguridad",
  entity: "usuario",
  entityClass: "Usuario",
  tableName: "seg_usuario",
  properties: [...],
  methods: [...],
  relationships: [...]
}
```

## Migration Strategy

### Phase 0: Infrastructure
- Set up master database
- Create tenant connection manager
- Implement JWT with tenant context
- Create middleware stack

### Phase 1: Security Module (Foundation)
**Priority: HIGH** (Required for authentication)

Entities to migrate:
1. `usuario` - User authentication
2. `perfil` - User roles
3. `empresa` - Company data
4. `sucursal` - Branches
5. `departamento` - Departments

### Phase 2-N: Remaining Modules
Based on dependency analysis:
- `configuracion` (configuration)
- `inventario` (inventory - many dependencies)
- `ventas` (sales)
- `contabilidad` (accounting)
- etc.

## Swagger/OpenAPI Documentation

### Overview

All migrated APIs include automatic Swagger/OpenAPI documentation.

### Quick Start

```bash
# Generate module with Swagger docs
/migrate generate all seguridad usuario

# Start server
npm run dev

# View documentation
Open: http://localhost:3000/api-docs
```

### Features

- ✅ **Auto-generated** from migration process
- ✅ **Interactive UI** to test endpoints
- ✅ **Authentication** support (JWT bearer tokens)
- ✅ **Request/Response examples** for all endpoints
- ✅ **Schema validation** documentation
- ✅ **Multi-tenant** context documented
- ✅ **Error responses** documented

### Generated Documentation Includes

For each entity, Swagger generation creates:

1. **Endpoint Documentation**:
   - All HTTP methods (GET, POST, PUT, DELETE)
   - Path and query parameters
   - Request body schemas
   - Response schemas
   - Authentication requirements

2. **Schema Definitions**:
   - Entity schema (e.g., `Usuario`)
   - Create DTO schema (e.g., `CreateUsuarioDto`)
   - Update DTO schema (e.g., `UpdateUsuarioDto`)
   - Response schemas (success + error)
   - Pagination schemas

3. **Examples**:
   - Sample request bodies
   - Sample responses
   - Parameter examples
   - Error examples

### File Structure

```
src/modules/seguridad/
├── usuario.swagger.ts        # Swagger documentation
├── usuario.routes.ts         # API routes
├── usuario.controller.ts     # Business logic
└── ...
```

### Accessing Swagger UI

1. Start server: `npm run dev`
2. Navigate to: `http://localhost:3000/api-docs`
3. Click "Authorize" and enter JWT token
4. Test any endpoint with "Try it out"

### Validation

Swagger documentation completeness is validated:

```bash
/migrate validate seguridad usuario

# Checks:
# ✓ Swagger file exists
# ✓ All routes documented
# ✓ Schemas defined
# ✓ Examples provided
# ✓ Response codes documented (200, 400, 401, 404, 500)
# ✓ Authentication specified
```

### Complete Example

See `.claude/examples/usuario-complete-with-swagger.example.ts` for a full working example.

### Setup Guide

See `.claude/examples/swagger-setup-guide.md` for detailed setup instructions.

## Quality Gates

Before marking a module as complete:

- [ ] All entities generated
- [ ] All repositories implement CRUD
- [ ] All controllers replicate BO logic
- [ ] All routes defined and tested
- [ ] Validation schemas complete
- [ ] **Swagger documentation complete** ← NEW
- [ ] **All endpoints documented in Swagger** ← NEW
- [ ] **Request/response examples in Swagger** ← NEW
- [ ] Unit tests pass (>80% coverage)
- [ ] Integration tests pass
- [ ] API documentation accessible in Swagger UI
- [ ] Response format matches PHP
- [ ] Performance ≥ PHP version
- [ ] Security review passed
- [ ] Multi-tenant isolation verified

## PHP → TypeScript Mapping

| PHP Component | TypeScript Component | Description |
|---------------|---------------------|-------------|
| `*Controller.php` | `routes.ts` + `controller.ts` | HTTP endpoints + business logic |
| `*BO.php` | `controller.ts` | Business logic orchestration |
| `*DAO.php` | `repository.ts` | Data access layer |
| `*Model.php` | `*Model.ts` (Entity) | Database entity |
| `*Structure.php` | `*.interface.ts` | DTOs and interfaces |
| `HTMLPurificador` | Joi validation | Input sanitization |
| `Zend_Db` | TypeORM | Database abstraction |

## Environment Variables

Required for multi-tenant setup:

```bash
# Master Database (maestra_empresa)
MASTER_DB_HOST=172.16.1.231
MASTER_DB_PORT=3306
MASTER_DB_USER=root
MASTER_DB_PASSWORD=your_password
MASTER_DB_NAME=maestra_empresa

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=24h

# Application
NODE_ENV=development
PORT=3000
TIMEZONE=America/Guayaquil
```

## Naming Conventions

### PHP → TypeScript
```javascript
// Property names
cod_usuario → codUsuario
nombre_usuario → nombreUsuario
fec_ingreso → fecIngreso

// Table names (stay the same)
seg_usuario → 'seg_usuario'

// Class names
SegUsuarioModel.php → UsuarioEntity
SegUsuarioBO.php → UsuarioController
SegUsuarioDAO.php → UsuarioRepository
```

### Module Prefixes
- `seg*` → Seguridad (Security)
- `con*` → Contabilidad (Accounting)
- `inv*` → Inventario (Inventory)
- `vts*` → Ventas (Sales)
- `cxc*` → Cuentas por Cobrar (Accounts Receivable)
- `cxp*` → Cuentas por Pagar (Accounts Payable)
- `afi*` → Activos Fijos (Fixed Assets)

## Troubleshooting

### Issue: "Tenant not found"
**Cause**: `key_autorizacion` in JWT doesn't match any active tenant
**Solution**: Verify JWT payload and check `seg_grupo_empresarial.estado = 'A'`

### Issue: "Cannot connect to tenant database"
**Cause**: Invalid connection credentials in `seg_grupo_empresarial`
**Solution**: Verify `cnx_ip`, `cnx_nombre_bd`, `cnx_usuario`, `cnx_clave`

### Issue: "TypeScript compilation errors"
**Cause**: Generated code may have type issues
**Solution**: Run `/migrate validate` to check, manually fix remaining issues

### Issue: "API response doesn't match PHP"
**Cause**: Business logic not fully migrated
**Solution**: Compare BO logic carefully, run `/migrate test-api`

## Next Steps

1. **Review** the examples in `.claude/examples/`
2. **Run** `/migrate init` to set up infrastructure
3. **Analyze** the first module: `/migrate analyze-module seguridad`
4. **Generate** code for first entity: `/migrate generate all seguridad usuario`
5. **Test** and validate migration
6. **Iterate** with remaining entities

## Support

For questions or issues during migration:
- Review agent documentation in `.claude/agents/`
- Check examples in `.claude/examples/`
- Consult command reference in `.claude/commands/migrate.md`
- Review generated reports in `.claude/reports/`

---

**Last Updated**: January 2026
**Version**: 1.0.0
**Project**: Murano ERP Migration PHP → Node.js/TypeScript
