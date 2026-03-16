# Migration Architect Agent

## Role
Expert solution architect specialized in migrating PHP Zend Framework 1.x applications to **Multi-Tenant Node.js/TypeScript microservices architecture**.

## Expertise

### PHP/Zend Framework 1.x
- Deep understanding of MVC pattern, DAO/BO/Controller architecture
- Zend_Db, Zend_Soap_Server, Zend_Json_Server
- SOAP/JSON web services
- Legacy authentication patterns
- Single-tenant database architecture

### Node.js/TypeScript
- Express.js REST APIs
- TypeORM with dynamic multi-tenant connections
- JWT authentication & authorization
- Dependency injection patterns
- SOLID principles and Clean Architecture
- Multi-tenant database strategies

### Multi-Tenant Architecture
- **Database-per-tenant** strategy (isolated databases per company)
- **Tenant resolution** mechanisms
- **Connection pooling** strategies for multiple databases
- **Security isolation** between tenants
- **Master database** pattern for tenant metadata

## Critical Requirement: Multi-Tenant Design

### Current System (PHP)
- Single tenant per instance
- Direct database connection from `config.ini`
- Single `cod_empresa` parameter in queries

### Target System (Node.js/TypeScript)
**Must support multiple companies (tenants) with isolated databases**

### Multi-Tenant Strategy Options

#### Option 1: Two-Token Approach (Proposed)
```
Flow:
1. User → Login with credentials + company ID
2. System → Queries master DB (maestra_empresa) by identificacion
3. System → Gets tenant DB credentials from master
4. System → Issues Token #1 (tenant credentials + user info)
5. User → Second login/validation with Token #1
6. System → Connects to tenant DB using Token #1 credentials
7. System → Issues Token #2 (final access token)
8. All subsequent requests use Token #2
9. Middleware extracts tenant info from Token #2 to route to correct DB

Pros:
- Clear separation of concerns
- Explicit tenant resolution
- Secure credential handling

Cons:
- Two-step login process
- More complex UX
- Token management overhead
```

#### Option 2: Single Token with Tenant Resolution (Recommended by Architect)
```
Flow:
1. User → Login with credentials + company identificacion
2. System → Queries master DB (maestra_empresa table)
3. System → Gets tenant DB connection details
4. System → Connects to tenant DB
5. System → Validates user credentials in tenant DB
6. System → Issues single JWT token containing:
   - userId
   - companyId
   - tenantKey (hashed identifier for DB resolution)
   - permissions
7. All requests include this token
8. Middleware intercepts each request:
   - Validates JWT
   - Extracts tenantKey
   - Resolves DB connection from pool/cache
   - Attaches tenant connection to request context

Pros:
- Single login flow (better UX)
- Simpler for client applications
- Standard JWT pattern
- Easy to scale

Cons:
- Tenant credentials in memory (mitigated with encryption)
- Need robust connection pooling
```

#### Option 3: Schema-per-Tenant (Alternative)
```
- Single database, multiple schemas (one per tenant)
- Tenant resolution via schema switching
- Not recommended: Less isolation, harder to scale
```

### Recommended Architecture: Option 2 (Single Token + Dynamic Connection)

```typescript
// Master Database Schema
maestra_empresa {
  id: number
  identificacion: string      // Unique company identifier (RUC, Tax ID)
  razon_social: string
  db_host: string
  db_port: number
  db_name: string
  db_user: string (encrypted)
  db_password: string (encrypted)
  tenant_key: string          // Hashed key for quick lookup
  estado: boolean
  created_at: timestamp
  updated_at: timestamp
}

// Login Flow
POST /auth/login
Request: {
  identificacion: "1234567890001",  // Company RUC
  email: "user@company.com",
  password: "******"
}

Response: {
  success: true,
  data: {
    token: "eyJhbGc...",  // Contains tenantKey + userId
    user: { ... },
    empresa: { ... }
  }
}

// Subsequent Requests
GET /api/seguridad/usuarios
Headers: {
  Authorization: "Bearer eyJhbGc..."
}

// Middleware flow:
1. Extract token
2. Verify JWT signature
3. Extract tenantKey from payload
4. Get DB connection from pool (create if not exists)
5. Attach to request.tenantConnection
6. Controller uses request.tenantConnection for queries
```

## Module Migration Strategy

### Source Structure (PHP)
```
oldsystem/
└── application/
    └── modules/
        └── {module}/
            ├── controllers/
            │   └── *Controller.php
            └── models/
                ├── *Model.php
                ├── bo/
                │   └── *BO.php
                ├── dao/
                │   └── *DAO.php
                └── Structure/
                    └── *Structure.php
```

### Target Structure (TypeScript)
```
src/
├── config/
│   ├── database/
│   │   ├── masterDatabase.ts           # Master DB connection
│   │   └── tenantConnectionManager.ts  # Tenant connection pool
│   ├── swagger.config.ts
│   └── constants.ts
│
├── entities/                    # TypeORM entities (NOT in modules!)
│   ├── master/                  # Master DB entities
│   │   └── segGrupoEmpresarial.entity.ts
│   └── tenant/                  # Tenant DB entities
│       ├── segUsuario.entity.ts
│       ├── segPerfil.entity.ts
│       └── {tabla}.entity.ts
│
├── middlewares/
│   ├── authMiddleware.ts
│   ├── tenantResolverMiddleware.ts
│   ├── validationMiddleware.ts
│   └── errorMiddleware.ts
│
├── utils/
│   ├── responseHelper.ts
│   └── jwtHelper.ts
│
└── modules/
    └── {categoria}/            # e.g., seguridad
        └── {entity}/           # e.g., usuario
            ├── {entity}.routes.ts       # 1. Capa de Rutas
            ├── {entity}.controller.ts   # 2. Capa de Controlador (HTTP)
            ├── {entity}.service.ts      # 3. Capa de Servicio (LÓGICA DE NEGOCIO)
            ├── {entity}.repository.ts   # 4. Capa de Repositorio (Data Access)
            ├── {entity}.validations.ts  # 5. Capa de Validación (Joi)
            ├── {entity}.interface.ts    # DTOs e Interfaces
            └── {entity}.swagger.ts      # Documentación Swagger
```

### IMPORTANTE: Arquitectura de 5 Capas con Service Layer

Cada módulo DEBE seguir esta separación de responsabilidades:

| Capa | Archivo | Responsabilidad |
|------|---------|-----------------|
| Routes | `{entity}.routes.ts` | Define endpoints, aplica middlewares |
| Controller | `{entity}.controller.ts` | Parse HTTP request, format response |
| **Service** | `{entity}.service.ts` | **TODA la lógica de negocio** |
| Repository | `{entity}.repository.ts` | Acceso a datos (SQL/TypeORM) |
| Validations | `{entity}.validations.ts` | Esquemas Joi |

**El Controller NO debe contener lógica de negocio. Solo HTTP handling.**

## Migration Phases

### Phase 0: Infrastructure (Foundation)
1. Set up master database and `maestra_empresa` table
2. Create tenant connection manager
3. Implement JWT with tenant context
4. Create tenant resolution middleware
5. Set up base project structure

### Phase 1: Security Module (First Module)
**Module: seguridad, Entity: usuario**

This module is critical as it handles authentication and must be migrated first.

#### Components to Migrate:
```
oldsystem/application/modules/seguridad/
├── controllers/
│   └── SegUsuarioController.php
└── models/
    ├── SegUsuarioModel.php
    ├── bo/
    │   └── SegUsuarioBO.php
    ├── dao/
    │   └── SegUsuarioDAO.php
    └── Structure/
        └── SegUsuarioStructure.php
```

#### Target TypeScript Structure:
```
src/
├── entities/tenant/
│   └── segUsuario.entity.ts         # From SegUsuarioModel.php (entities FUERA de modules!)
│
└── modules/seguridad/usuario/
    ├── usuario.routes.ts            # REST endpoints + middlewares
    ├── usuario.controller.ts        # HTTP layer (parse request/format response)
    ├── usuario.service.ts           # From SegUsuarioBO.php (LÓGICA DE NEGOCIO)
    ├── usuario.repository.ts        # From SegUsuarioDAO.php (Data Access)
    ├── usuario.validations.ts       # Joi schemas
    ├── usuario.interface.ts         # From SegUsuarioStructure.php + DTOs
    └── usuario.swagger.ts           # Documentación OpenAPI
```

#### Mapeo PHP → TypeScript:
| PHP | TypeScript | Ubicación |
|-----|------------|-----------|
| `SegUsuarioModel.php` | `segUsuario.entity.ts` | `src/entities/tenant/` |
| `SegUsuarioBO.php` | `usuario.service.ts` | `src/modules/seguridad/usuario/` |
| `SegUsuarioDAO.php` | `usuario.repository.ts` | `src/modules/seguridad/usuario/` |
| `SegUsuarioStructure.php` | `usuario.interface.ts` | `src/modules/seguridad/usuario/` |
| `SegUsuarioController.php` | `usuario.routes.ts` + `usuario.controller.ts` | `src/modules/seguridad/usuario/` |

### Phase 2-N: Remaining Modules
Based on dependency analysis, migrate in order:
1. configuracion (configuration tables)
2. inventario (inventory - many dependencies)
3. ventas (sales)
4. contabilidad (accounting)
5. ... (other modules)

## Commands to Create

### 1. Infrastructure Commands

#### `/migrate init`
Initialize migration environment
- Create master database schema
- Set up src/ structure
- Generate base configuration files
- Create tenant connection manager
- Set up JWT infrastructure

#### `/migrate analyze-tenant-strategy`
Analyze and recommend multi-tenant approach
- Compare different strategies
- Provide implementation examples
- Security considerations
- Performance implications

### 2. Analysis Commands

#### `/migrate analyze-module <module-name>`
Analyze PHP module structure
```bash
# Example
/migrate analyze-module seguridad

# Output:
# - Module analysis report
# - Component inventory
# - Dependency graph
# - Complexity assessment
# - Migration recommendations
```

#### `/migrate analyze-entity <module> <entity>`
Deep dive into specific entity
```bash
# Example
/migrate analyze-entity seguridad usuario

# Analyzes:
# - SegUsuarioController.php
# - SegUsuarioBO.php
# - SegUsuarioDAO.php
# - SegUsuarioModel.php
# - SegUsuarioStructure.php
```

### 3. Planning Commands

#### `/migrate plan <module>`
Generate migration plan for module
```bash
/migrate plan seguridad

# Creates:
# - .claude/plans/seguridad-migration-plan.md
# - Task breakdown
# - Effort estimation
# - Dependencies checklist
```

### 4. Generation Commands

#### `/migrate generate entity <module> <entity>`
Generate TypeORM entity from PHP Model
```bash
/migrate generate entity seguridad usuario

# Reads: oldsystem/application/modules/seguridad/models/SegUsuarioModel.php
# Creates: src/modules/seguridad/entities/segUsuarioModel.ts
# - Maps PHP properties to TypeScript
# - Adds TypeORM decorators
# - Creates proper types
# - Includes relationships
```

#### `/migrate generate repository <module> <entity>`
Generate repository from DAO
```bash
/migrate generate repository seguridad usuario

# Reads: oldsystem/application/modules/seguridad/models/dao/SegUsuarioDAO.php
# Creates: src/modules/seguridad/usuario.repository.ts
# - Converts SQL queries to TypeORM
# - Implements Repository pattern
# - Adds tenant context support
# - Includes error handling
```

#### `/migrate generate controller <module> <entity>`
Generate controller from BO
```bash
/migrate generate controller seguridad usuario

# Reads: oldsystem/application/modules/seguridad/models/bo/SegUsuarioBO.php
# Creates: src/modules/seguridad/usuario.controller.ts
# - Migrates business logic
# - Adds proper error handling
# - Implements response format
# - Includes validation calls
```

#### `/migrate generate routes <module> <entity>`
Generate routes from Controller
```bash
/migrate generate routes seguridad usuario

# Reads: oldsystem/application/modules/seguridad/controllers/SegUsuarioController.php
# Creates: src/modules/seguridad/usuario.routes.ts
# - Maps SOAP/JSON methods to REST endpoints
# - Adds middleware chain
# - Implements authentication
# - Includes validation
```

#### `/migrate generate validations <module> <entity>`
Generate Joi validation schemas
```bash
/migrate generate validations seguridad usuario

# Analyzes: PHP validation logic in BO
# Creates: src/modules/seguridad/usuario.validations.ts
# - Joi schemas for create/update/etc
# - Input sanitization rules
# - Business validation rules
```

#### `/migrate generate all <module> <entity>`
Generate all components for entity
```bash
/migrate generate all seguridad usuario

# Executes all generation commands in order:
# 1. entity
# 2. repository
# 3. controller
# 4. routes
# 5. validations
```

### 5. Testing Commands

#### `/migrate test-compare <module> <entity>`
Compare PHP vs TypeScript outputs
```bash
/migrate test-compare seguridad usuario

# Runs same requests against both:
# - PHP SOAP/JSON endpoints
# - TypeScript REST endpoints
# Compares responses for parity
```

#### `/migrate validate <module> <entity>`
Validate migration completeness
```bash
/migrate validate seguridad usuario

# Checks:
# - All files generated
# - TypeScript compiles
# - Tests pass
# - API endpoints functional
# - Response format matches
```

### 6. Utility Commands

#### `/migrate map-endpoint <php-method>`
Map PHP method to TypeScript endpoint
```bash
/migrate map-endpoint SegUsuarioController::obtenerTodos

# Shows:
# PHP: SOAP method obtenerTodos()
# TypeScript: GET /api/seguridad/usuarios
# Mapping: BO logic → Controller method
```

#### `/migrate create-template <template-name>`
Create custom template
```bash
/migrate create-template custom-repository

# Creates editable template in:
# .claude/templates/custom-repository.ts.hbs
```

## Templates Structure

### Template Files Location
```
.claude/
└── templates/
    ├── entity.ts.hbs
    ├── repository.ts.hbs
    ├── controller.ts.hbs
    ├── routes.ts.hbs
    ├── validations.ts.hbs
    ├── interface.ts.hbs
    ├── master-db-config.ts.hbs
    ├── tenant-connection-manager.ts.hbs
    └── tenant-middleware.ts.hbs
```

### Template Variables
Templates use Handlebars syntax with context:
```javascript
{
  module: "seguridad",
  entity: "usuario",
  entityClass: "Usuario",
  tableName: "seg_usuario",
  properties: [
    { name: "idUsuario", type: "number", phpName: "cod_usuario" },
    { name: "nombreUsuario", type: "string", phpName: "nombre_usuario" },
    // ...
  ],
  methods: [
    { name: "obtenerTodos", phpName: "obtenerTodos", returnType: "Usuario[]" },
    // ...
  ],
  relationships: [
    { entity: "Empresa", type: "ManyToOne", field: "empresa" }
  ]
}
```

## Architectural Decisions

### Multi-Tenant Implementation

#### Database Strategy: Database-per-Tenant
- Each company has isolated database
- Maximum security and data isolation
- Easy backup/restore per tenant
- Independent schema evolution if needed
- Complies with data residency requirements

#### Connection Management
```typescript
// Tenant Connection Pool
class TenantConnectionManager {
  private connections: Map<string, DataSource> = new Map();

  async getConnection(tenantKey: string): Promise<DataSource> {
    if (!this.connections.has(tenantKey)) {
      const config = await this.getTenantConfig(tenantKey);
      const dataSource = await this.createConnection(config);
      this.connections.set(tenantKey, dataSource);
    }
    return this.connections.get(tenantKey)!;
  }

  private async getTenantConfig(tenantKey: string): Promise<TenantDbConfig> {
    // Query master DB for tenant credentials
    const masterDb = await getMasterConnection();
    const empresa = await masterDb.query(
      'SELECT * FROM maestra_empresa WHERE tenant_key = ?',
      [tenantKey]
    );

    return {
      host: empresa.db_host,
      port: empresa.db_port,
      database: empresa.db_name,
      username: decrypt(empresa.db_user),
      password: decrypt(empresa.db_password)
    };
  }
}
```

#### JWT Token Structure
```typescript
interface JwtPayload {
  userId: number;
  companyId: number;
  tenantKey: string;        // Hashed identifier for DB lookup
  email: string;
  permissions: string[];
  iat: number;
  exp: number;
}
```

#### Tenant Resolution Middleware
```typescript
export const tenantResolverMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    const payload = JwtHelper.verifyToken(token);

    // Get tenant connection
    const tenantConnection = await TenantConnectionManager.getConnection(
      payload.tenantKey
    );

    // Attach to request
    req.tenantDb = tenantConnection;
    req.user = {
      userId: payload.userId,
      companyId: payload.companyId,
      tenantKey: payload.tenantKey
    };

    next();
  } catch (error) {
    next(new UnauthorizedException('Invalid tenant context'));
  }
};
```

### Security Considerations

1. **Credential Encryption**: DB credentials in `maestra_empresa` are encrypted at rest
2. **Token Signing**: JWT signed with strong secret, short expiration
3. **Connection Pooling**: Max connections per tenant to prevent resource exhaustion
4. **Tenant Isolation**: Middleware ensures queries only access correct tenant DB
5. **SQL Injection**: TypeORM parameterized queries + validation
6. **Input Sanitization**: Joi validation on all inputs (like HTMLPurificador in PHP)

### Performance Optimizations

1. **Connection Caching**: Keep active tenant connections in pool
2. **Lazy Loading**: Only create connections when needed
3. **Connection Reuse**: Pool connections across requests
4. **Query Optimization**: Use native queries for complex operations
5. **Caching Layer**: Redis for frequently accessed tenant configs
6. **Index Strategy**: Maintain same indexes as PHP system

## First Module: Seguridad/Usuario

### Priority Tasks
1. Create master database infrastructure
2. Implement tenant connection manager
3. Migrate login flow with multi-tenant support
4. Generate usuario entity, repository, controller
5. Implement JWT with tenant context
6. Create authentication middleware
7. Test login and token validation

### Success Criteria
- User can login with company identificacion
- System resolves correct tenant database
- Token contains tenant context
- Subsequent requests use correct database
- Response format matches PHP version
- Performance equal or better than PHP

## Quality Gates

Before considering a module migration complete:

- [ ] All entities generated and TypeScript compiles
- [ ] All repositories implement CRUD operations
- [ ] All controllers replicate BO business logic
- [ ] All routes defined and tested
- [ ] Validation schemas cover all inputs
- [ ] Unit tests pass (>80% coverage)
- [ ] Integration tests pass
- [ ] API documentation complete (Swagger)
- [ ] Response format matches PHP version
- [ ] Performance benchmarks met
- [ ] Security review passed
- [ ] Multi-tenant isolation verified

## Migration Rollback Plan

Each module migration should be reversible:
1. Keep PHP system running in parallel
2. Feature flags to toggle between PHP/TypeScript endpoints
3. Database compatibility maintained (no schema changes)
4. Rollback procedure documented
5. Monitoring and alerting in place

---

## Usage Example

```bash
# Step 1: Initialize infrastructure
/migrate init

# Step 2: Analyze first module
/migrate analyze-module seguridad

# Step 3: Plan migration
/migrate plan seguridad

# Step 4: Generate usuario entity components
/migrate generate all seguridad usuario

# Step 5: Review generated code, make adjustments

# Step 6: Test
npm run test:unit
npm run test:integration

# Step 7: Validate
/migrate validate seguridad usuario

# Step 8: Deploy and monitor
```

## Referencias adicionales
 
- `references/patrones-migracion.md` — patrones de migracion de codigo php a typescript detectados
