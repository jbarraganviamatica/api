# Migration Commands

## Command: `/migrate`

Main command for managing the PHP to TypeScript migration process.

## Subcommands

### Infrastructure Commands

#### `/migrate init`
Initialize migration infrastructure

**Usage**: `/migrate init`

**Actions**:
1. Create `src/` directory structure
2. Generate master database configuration
3. Create tenant connection manager
4. Set up JWT infrastructure
5. Generate base TypeScript configuration files
6. Create initial entities for master DB
7. Set up testing infrastructure

**Output**:
```
✓ Created src/ directory structure
✓ Generated master DB configuration
✓ Created tenant connection manager
✓ Set up JWT infrastructure
✓ Generated tsconfig.json
✓ Generated package.json with dependencies
✓ Created testing setup

Migration infrastructure initialized!
Next step: /migrate analyze-module <module-name>
```

---

### Analysis Commands

#### `/migrate analyze-module <module>`
Analyze complete PHP module structure

**Usage**: `/migrate analyze-module seguridad`

**Parameters**:
- `module`: Module name (e.g., seguridad, inventario)

**Actions**:
1. Scan module directory in `oldsystem/application/modules/{module}/`
2. Inventory all Controllers, BOs, DAOs, Models, Structures
3. Extract method signatures and parameters
4. Identify database tables and queries
5. Map dependencies
6. Assess complexity
7. Generate analysis report

**Output**:
- Console summary
- Detailed report: `.claude/reports/{module}-analysis.md`
- Metadata JSON: `.claude/reports/{module}-metadata.json`

**Example Output**:
```
Analyzing module: seguridad

Found:
- 5 Controllers
- 8 Business Objects
- 12 Data Access Objects
- 15 Models
- 15 Structures

Database tables:
- seg_usuario
- seg_perfil
- seg_empresa
- seg_sucursal
- seg_departamento

Dependencies:
- Internal: 3 modules
- External: 0

Complexity: Medium
Estimated effort: 40-60 hours

Report saved to: .claude/reports/seguridad-analysis.md
```

#### `/migrate analyze-entity <module> <entity>`
Deep analysis of specific entity

**Usage**: `/migrate analyze-entity seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name (singular, e.g., usuario)

**Actions**:
1. Find all files related to entity:
   - `Seg{Entity}Controller.php`
   - `Seg{Entity}BO.php`
   - `Seg{Entity}DAO.php`
   - `Seg{Entity}Model.php`
   - `Seg{Entity}Structure.php`
2. Parse each file for methods and logic
3. Extract database schema from SQL queries
4. Map field names and types
5. Identify relationships
6. Generate migration plan

**Output**:
- Console summary
- Entity report: `.claude/reports/{module}-{entity}-analysis.md`
- Migration checklist: `.claude/plans/{module}-{entity}-plan.md`

---

### Planning Commands

#### `/migrate plan <module>`
Generate detailed migration plan for module

**Usage**: `/migrate plan seguridad`

**Parameters**:
- `module`: Module name

**Actions**:
1. Analyze module (if not already analyzed)
2. Break down migration into phases
3. Identify entity migration order (based on dependencies)
4. Estimate effort per entity
5. Create task checklist
6. Define success criteria

**Output**:
- Migration plan: `.claude/plans/{module}-migration-plan.md`
- Task list with checkboxes
- Timeline estimation
- Risk assessment

**Example Output**:
```markdown
# Migration Plan: Seguridad Module

## Overview
- Total entities: 8
- Estimated effort: 50 hours
- Priority: HIGH (auth required first)

## Migration Order
1. usuario (authentication foundation)
2. perfil (user roles)
3. empresa (company data)
4. sucursal (branches)
5. departamento (departments)
...

## Phase 1: Usuario Entity (10 hours)
- [ ] Generate entity en `src/entities/tenant/` (1h)
- [ ] Generate interface y DTOs (1h)
- [ ] Generate repository (2h)
- [ ] **Generate service (OBLIGATORIO)** (2h)
- [ ] Generate controller (HTTP layer) (1h)
- [ ] Generate routes con inyección de service (1h)
- [ ] Generate validations (1h)
- [ ] Generate swagger (1h)

## Success Criteria
- [ ] All tests pass
- [ ] API parity with PHP
- [ ] Performance ≥ PHP version
```

---

### Generation Commands

#### `/migrate generate entity <module> <entity>`
Generate TypeORM entity from PHP Model

**Usage**: `/migrate generate entity seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Read `oldsystem/application/modules/{module}/models/Seg{Entity}Model.php`
2. Extract properties and types
3. Generate TypeORM entity using template
4. Map PHP property names to camelCase
5. Add proper TypeORM decorators
6. Detect and add relationships
7. Write to `src/modules/{module}/entities/seg{Entity}Model.ts`

**Output**:
```
Generating entity: seguridad/usuario

Reading: oldsystem/application/modules/seguridad/models/SegUsuarioModel.php
Found 15 properties
Detected relationships: perfil, empresa

Generated: src/modules/seguridad/entities/segUsuarioModel.ts

✓ Entity created successfully
Next: /migrate generate repository seguridad usuario
```

#### `/migrate generate repository <module> <entity>`
Generate repository from DAO

**Usage**: `/migrate generate repository seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Read `oldsystem/application/modules/{module}/models/dao/Seg{Entity}DAO.php`
2. Extract all methods
3. Convert SQL queries to TypeORM
4. Handle complex queries as native SQL
5. Add tenant context to all queries
6. Generate using repository template
7. Write to `src/modules/{module}/{entity}.repository.ts`

**Output**:
```
Generating repository: seguridad/usuario

Reading: oldsystem/application/modules/seguridad/models/dao/SegUsuarioDAO.php
Found 12 methods:
- jqGridListado → findAllPaginated
- obtenerPorId → findById
- guardar → create/update
- eliminar → delete
...

Generated: src/modules/seguridad/usuario.repository.ts

✓ Repository created with 12 methods
Next: /migrate generate controller seguridad usuario
```

#### `/migrate generate service <module> <entity>` ← **NUEVO Y OBLIGATORIO**
Generate service from BO - **TODA la lógica de negocio va aquí**

**Usage**: `/migrate generate service seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Read `oldsystem/application/modules/{module}/models/bo/Seg{Entity}BO.php`
2. Extract ALL business logic methods
3. Convert to Service class with Repository injection
4. Add ServiceResult return type for consistency
5. Migrate password hashing, validations de negocio, orquestación
6. Write to `src/modules/{categoria}/{entity}/{entity}.service.ts`

**Output**:
```
Generating service: seguridad/usuario

Reading: oldsystem/application/modules/seguridad/models/bo/SegUsuarioBO.php
Found 8 business methods:
- jqGridListado → listarUsuarios
- guardar → crearUsuario / actualizarUsuario
- eliminar → eliminarUsuario
- cambioClave → cambiarClave
- calcularPass → calcularPass
...

Migrated to Service:
- Business validations (username exists, password rules)
- Data transformations
- Repository orchestration
- Password hashing logic

Generated: src/modules/seguridad/usuario/usuario.service.ts

✓ Service created with 8 methods
Next: /migrate generate controller seguridad usuario
```

#### `/migrate generate controller <module> <entity>`
Generate controller as HTTP layer - **SIN lógica de negocio**

**Usage**: `/migrate generate controller seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Analyze routes and Service methods
2. Create Controller with Service injection (NOT Repository)
3. Parse HTTP requests to DTOs
4. Call Service methods
5. Format HTTP responses
6. Add error code to HTTP status mapping
7. Write to `src/modules/{categoria}/{entity}/{entity}.controller.ts`

**Output**:
```
Generating controller: seguridad/usuario

Creating HTTP layer controller...
Service injection: UsuarioService
Methods mapped:
- findAll → GET (calls usuarioService.listarUsuarios)
- findById → GET /:id (calls usuarioService.obtenerPorId)
- create → POST (calls usuarioService.crearUsuario)
- update → PUT /:id (calls usuarioService.actualizarUsuario)
- delete → DELETE /:id (calls usuarioService.eliminarUsuario)

Generated: src/modules/seguridad/usuario/usuario.controller.ts

✓ Controller created (HTTP layer only, no business logic)
Next: /migrate generate routes seguridad usuario
```

#### `/migrate generate routes <module> <entity>`
Generate REST routes from Controller

**Usage**: `/migrate generate routes seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Read `oldsystem/application/modules/{module}/controllers/Seg{Entity}Controller.php`
2. Map SOAP/JSON methods to REST endpoints
3. Determine HTTP methods (GET/POST/PUT/DELETE)
4. Add middleware chain (tenant, auth, validation)
5. Write to `src/modules/{module}/{entity}.routes.ts`

**Output**:
```
Generating routes: seguridad/usuario

Mapping endpoints:
SOAP: obtenerTodos → GET /usuarios
SOAP: obtenerPorId → GET /usuarios/:id
SOAP: guardar (new) → POST /usuarios
SOAP: guardar (update) → PUT /usuarios/:id
SOAP: eliminar → DELETE /usuarios/:id

Middleware chain:
1. tenantResolverMiddleware
2. authMiddleware
3. validationMiddleware (where applicable)

Generated: src/modules/seguridad/usuario.routes.ts

✓ Routes created with 5 endpoints
Next: /migrate generate validations seguridad usuario
```

#### `/migrate generate validations <module> <entity>`
Generate Joi validation schemas

**Usage**: `/migrate generate validations seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Analyze BO validation logic
2. Extract field requirements
3. Generate Joi schemas for create/update
4. Add business validation rules
5. Set error messages in Spanish
6. Write to `src/modules/{module}/{entity}.validations.ts`

**Output**:
```
Generating validations: seguridad/usuario

Creating schemas:
- crearUsuarioSchema (for POST)
- actualizarUsuarioSchema (for PUT)

Validation rules:
- nombreUsuario: string, 3-100 chars, required
- correoElectronico: email, required, unique
- contrasena: string, min 8 chars, required
- codPerfil: number, positive, required

Generated: src/modules/seguridad/usuario.validations.ts

✓ Validation schemas created
Next: Test the generated code
```

#### `/migrate generate interface <module> <entity>`
Generate TypeScript interfaces from Structure

**Usage**: `/migrate generate interface seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Read `oldsystem/application/modules/{module}/models/Structure/Seg{Entity}Structure.php`
2. Extract properties
3. Generate interface
4. Create DTOs (Create, Update, Response)
5. Write to `src/modules/{module}/interfaces/{entity}.interface.ts`

**Output**:
```
Generating interface: seguridad/usuario

Reading: oldsystem/application/modules/seguridad/models/Structure/SegUsuarioStructure.php

Creating interfaces:
- IUsuario (main interface)
- ICreateUsuarioDto
- IUpdateUsuarioDto
- IUsuarioResponse

Generated: src/modules/seguridad/interfaces/usuario.interface.ts

✓ Interfaces created
```

#### `/migrate generate swagger <module> <entity>`
Generate Swagger/OpenAPI documentation

**Usage**: `/migrate generate swagger seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Analyze routes and controller methods
2. Generate Swagger schemas from interfaces
3. Create route documentation with parameters, request/response examples
4. Add authentication requirements
5. Generate complete OpenAPI spec
6. Write to `src/modules/{module}/{entity}.swagger.ts`

**Output**:
```
Generating Swagger documentation: seguridad/usuario

Analyzing routes...
- GET /usuarios (List users with pagination)
- GET /usuarios/:id (Get user by ID)
- POST /usuarios (Create user)
- PUT /usuarios/:id (Update user)
- DELETE /usuarios/:id (Delete user)

Generating schemas...
- Usuario (Main entity schema)
- CreateUsuarioDto (Create request schema)
- UpdateUsuarioDto (Update request schema)
- UsuarioResponse (Success response schema)
- UsuarioListResponse (Paginated list response)

Generated: src/modules/seguridad/usuario.swagger.ts

✓ Swagger documentation created with 5 endpoints

Swagger UI available at: http://localhost:3000/api-docs
```

#### `/migrate generate all <module> <entity>`
Generate all components for entity

**Usage**: `/migrate generate all seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
Executes all generation commands in order:
1. `generate entity` → `src/entities/tenant/{tabla}.entity.ts`
2. `generate interface` → DTOs e interfaces
3. `generate repository` → Data access layer
4. **`generate service`** → **LÓGICA DE NEGOCIO (OBLIGATORIO)**
5. `generate controller` → HTTP layer (sin lógica)
6. `generate routes` → Endpoints con inyección de service
7. `generate validations` → Joi schemas
8. `generate swagger` → Documentación OpenAPI

**Output**:
```
Generating all components: seguridad/usuario

[1/8] Generating entity...
✓ Entity created: src/entities/tenant/segUsuario.entity.ts

[2/8] Generating interface...
✓ Interface created

[3/8] Generating repository...
✓ Repository created

[4/8] Generating service...
✓ Service created (business logic from BO)

[5/8] Generating controller...
✓ Controller created (HTTP layer only)

[6/8] Generating routes...
✓ Routes created (with service injection)

[7/8] Generating validations...
✓ Validations created

[8/8] Generating Swagger documentation...
✓ Swagger docs created

✓ All components generated successfully!

Architecture:
  Routes → Controller → Service → Repository
  (HTTP)   (Parse/Format) (Business Logic) (Data Access)

Next steps:
1. Review generated code
2. Run: npm run typecheck
3. Run: npm run test
4. Run: /migrate validate seguridad usuario
5. View API docs: http://localhost:3000/api-docs
```

---

### Validation Commands

#### `/migrate validate <module> <entity>`
Validate migration completeness

**Usage**: `/migrate validate seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Check all files exist
2. Verify TypeScript compiles
3. Run ESLint
4. Run tests
5. Check test coverage
6. Validate API contract
7. Performance comparison
8. Security checks
9. Multi-tenant verification
10. Generate validation report

**Output**:
```
Validating migration: seguridad/usuario

[1/10] Checking files... ✓
[2/10] TypeScript compilation... ✓
[3/10] ESLint... ✓
[4/10] Running tests... ✓
[5/10] Test coverage (85%)... ✓
[6/10] API contract... ✓
[7/10] Performance... ✓
[8/10] Security... ✗
  Issue: JWT secret hardcoded
[9/10] Multi-tenant... ✓
[10/10] Documentation... ✗
  Issue: Swagger docs missing

Overall: PASSED (with 2 warnings)

Report saved to: .claude/reports/seguridad-usuario-validation.md

Warnings:
1. Move JWT secret to .env
2. Add Swagger documentation

Migration ready for staging (fix warnings first)
```

#### `/migrate test-api <module> <entity>`
Compare PHP and TypeScript API responses

**Usage**: `/migrate test-api seguridad usuario`

**Parameters**:
- `module`: Module name
- `entity`: Entity name

**Actions**:
1. Start both PHP and TypeScript servers
2. Run same requests against both
3. Compare responses
4. Check data equivalence
5. Verify error handling

**Output**:
```
Testing API parity: seguridad/usuario

Testing endpoints:
[GET /usuarios]
  PHP: 52ms → 10 records
  TypeScript: 45ms → 10 records
  ✓ Data matches

[GET /usuarios/:id]
  PHP: 23ms → 1 record
  TypeScript: 18ms → 1 record
  ✓ Data matches

[POST /usuarios]
  PHP: 89ms → Created
  TypeScript: 75ms → Created
  ✓ Data matches

[PUT /usuarios/:id]
  PHP: 67ms → Updated
  TypeScript: 58ms → Updated
  ✓ Data matches

Overall: ✓ API parity confirmed
TypeScript is 16% faster on average
```

---

### Utility Commands

#### `/migrate map-endpoint <php-method>`
Map PHP method to TypeScript endpoint

**Usage**: `/migrate map-endpoint SegUsuarioController::obtenerTodos`

**Parameters**:
- `php-method`: PHP class::method

**Output**:
```
Endpoint Mapping:

PHP SOAP Method:
  Class: SegUsuarioController
  Method: obtenerTodos
  Parameters: $app_cod_empresa, $sidx, $sord, $start, $limit
  Returns: RespobtenerTodosSegUsuario

Business Logic (BO):
  Class: SegUsuarioBO
  Method: jqGridListado
  Applies: Input filtering (HTMLPurificador)

Data Access (DAO):
  Class: SegUsuarioDAO
  Method: jqGridListado
  Query: SELECT with pagination

TypeScript Equivalent:
  Endpoint: GET /api/seguridad/usuarios
  Controller: UsuarioController.listar
  Repository: UsuarioRepository.findAllPaginated
  Validation: Query parameters validated
  Auth: Required (JWT + Tenant)
```

#### `/migrate dependencies <module>`
Show module dependency graph

**Usage**: `/migrate dependencies seguridad`

**Parameters**:
- `module`: Module name

**Output**:
```
Module Dependencies: seguridad

Uses (outgoing):
  → configuracion (for empresa parameters)
  → None other

Used by (incoming):
  ← ventas (for user info)
  ← inventario (for user info)
  ← contabilidad (for audit logs)

Recommendation:
Migrate seguridad FIRST as it's a foundation module
Many other modules depend on it
```

---

### Multi-Tenant Commands

#### `/migrate setup-multitenant`
Set up multi-tenant infrastructure

**Usage**: `/migrate setup-multitenant`

**Actions**:
1. Create master database schema
2. Create `maestra_empresa` table
3. Generate tenant connection manager
4. Create tenant resolver middleware
5. Update JWT to include tenant context
6. Generate login flow with tenant resolution

**Output**:
```
Setting up multi-tenant infrastructure...

✓ Created master database configuration
✓ Created maestra_empresa table:
  - id
  - identificacion (RUC)
  - razon_social
  - db_host
  - db_port
  - db_name
  - db_user (encrypted)
  - db_password (encrypted)
  - tenant_key (hashed)
  - estado
  - created_at
  - updated_at

✓ Generated TenantConnectionManager
✓ Generated tenantResolverMiddleware
✓ Updated JWT payload to include tenantKey
✓ Created login flow with tenant resolution

Multi-tenant ready!
Next: Seed master database with company data
```

---

## Command Aliases

Short versions of common commands:

```bash
/migrate init               → Initialize
/migrate analyze <module>   → Analyze module
/migrate gen all <m> <e>    → Generate all
/migrate val <m> <e>        → Validate
```

## Usage Examples

### Complete workflow for first module (seguridad/usuario):

```bash
# 1. Initialize
/migrate init

# 2. Set up multi-tenant
/migrate setup-multitenant

# 3. Analyze module
/migrate analyze-module seguridad
/migrate analyze-entity seguridad usuario

# 4. Plan migration
/migrate plan seguridad

# 5. Generate code
/migrate generate all seguridad usuario

# 6. Review code, make manual adjustments

# 7. Test
npm run test

# 8. Validate
/migrate validate seguridad usuario

# 9. Test API parity
/migrate test-api seguridad usuario

# 10. Ready for deployment!
```
