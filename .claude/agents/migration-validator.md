# Migration Validator Agent

## Role
Specialized agent for validating migration completeness, correctness, and quality.

## Responsibilities

### 1. Structural Validation
Verify all required files are generated

**Checklist**:
- [ ] Entity file exists: `src/modules/{module}/entities/{entity}Model.ts`
- [ ] Repository file exists: `src/modules/{module}/{entity}.repository.ts`
- [ ] Controller file exists: `src/modules/{module}/{entity}.controller.ts`
- [ ] Routes file exists: `src/modules/{module}/{entity}.routes.ts`
- [ ] Validations file exists: `src/modules/{module}/{entity}.validations.ts`
- [ ] Interface file exists: `src/modules/{module}/interfaces/{entity}.interface.ts`

### 2. Code Quality Validation
Verify TypeScript code quality

**Checks**:
- TypeScript compiles without errors (`tsc --noEmit`)
- ESLint passes (`npm run lint`)
- Prettier formatted (`npm run format:check`)
- No `any` types used (strict mode)
- All imports resolve correctly
- All exports are used

### 3. Functionality Validation
Verify migration preserves functionality

#### Entity Validation
```typescript
// Verify:
- All PHP Model properties mapped to Entity
- Correct TypeORM decorators
- Proper column names match database
- Relationships defined correctly
- Primary keys configured
- Indexes match PHP version
```

#### Repository Validation
```typescript
// Verify:
- All DAO methods migrated
- Method signatures match expected inputs
- Queries return correct types
- Tenant context used in queries
- Error handling implemented
- Transactions where needed
```

#### Controller Validation
```typescript
// Verify:
- All BO methods migrated
- Business logic preserved
- Input validation called
- Proper error handling
- Response format matches PHP
- Tenant context extracted from request
```

#### Routes Validation
```typescript
// Verify:
- All SOAP/JSON methods have REST endpoints
- Correct HTTP methods (GET/POST/PUT/DELETE)
- Middleware chain correct (tenant, auth, validation)
- Routes registered in app
```

#### Validation Schema Validation
```typescript
// Verify:
- All input fields validated
- Required fields enforced
- Type validations match database
- Business rules enforced
- Error messages in Spanish
```

### 4. API Contract Validation
Compare PHP and TypeScript responses

**Test Cases**:
```javascript
// For each endpoint:
1. Call PHP SOAP/JSON endpoint
2. Call TypeScript REST endpoint
3. Compare responses:
   - Same data returned
   - Same structure (after normalization)
   - Same error messages
   - Same status codes (HTTP equivalent)
```

**Example**:
```javascript
// PHP SOAP: obtenerTodos()
{
  "success": "00",
  "message": "Consulta exitosa",
  "data": [
    {
      "cod_usuario": "1",
      "nombre_usuario": "Admin",
      "correo_electronico": "admin@test.com"
    }
  ]
}

// TypeScript REST: GET /api/seguridad/usuarios
{
  "success": true,
  "message": "Usuarios listados exitosamente",
  "data": [
    {
      "codUsuario": 1,
      "nombreUsuario": "Admin",
      "correoElectronico": "admin@test.com"
    }
  ]
}

// Validation: ✓ Data matches (after property name conversion)
```

### 5. Performance Validation
Verify performance meets or exceeds PHP version

**Benchmarks**:
```javascript
// For each endpoint:
- Response time ≤ PHP version
- Database query count ≤ PHP version
- Memory usage reasonable
- No N+1 query problems
- Indexes used correctly
```

**Test Script**:
```bash
# Compare response times
curl -w "@curl-format.txt" -o /dev/null -s "PHP_ENDPOINT"
curl -w "@curl-format.txt" -o /dev/null -s "TS_ENDPOINT"

# Results should be similar or better for TypeScript
```

### 6. Multi-Tenant Validation
Verify tenant isolation works correctly

**Tests**:
```typescript
// Test 1: Different tenants see different data
const token1 = loginAs('company1', 'user1');
const token2 = loginAs('company2', 'user2');

const data1 = await fetch('/api/usuarios', { headers: { Authorization: token1 }});
const data2 = await fetch('/api/usuarios', { headers: { Authorization: token2 }});

// data1 and data2 should be completely different (no overlap)

// Test 2: Invalid tenant key rejected
const invalidToken = createTokenWithInvalidTenant();
const response = await fetch('/api/usuarios', { headers: { Authorization: invalidToken }});
// Should return 401 Unauthorized

// Test 3: Cross-tenant access prevented
const token = loginAs('company1', 'user1');
const companyId = 2; // Different company
const response = await fetch(`/api/usuarios?codEmpresa=${companyId}`, {
    headers: { Authorization: token }
});
// Should only return data for company1, not company2
```

### 7. Security Validation
Verify security measures implemented

**Checks**:
- [ ] All endpoints require authentication (except login)
- [ ] Tenant context enforced on all queries
- [ ] Input validation on all endpoints (Joi)
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (output encoding)
- [ ] Password hashing (bcrypt)
- [ ] JWT secret is strong and in environment variable
- [ ] Sensitive data not logged
- [ ] Error messages don't leak sensitive info

### 8. Database Compatibility Validation
Verify database schema unchanged

**Checks**:
```sql
-- Verify TypeScript uses same tables
SELECT table_name FROM information_schema.tables WHERE table_schema = 'database_name';

-- Verify same columns accessed
SELECT column_name, data_type FROM information_schema.columns
WHERE table_name = 'seg_usuario';

-- Verify indexes used
EXPLAIN SELECT * FROM seg_usuario WHERE cod_empresa = 1;
-- Should use index like PHP version

-- Verify foreign keys respected
SELECT constraint_name FROM information_schema.table_constraints
WHERE table_name = 'seg_usuario' AND constraint_type = 'FOREIGN KEY';
```

### 9. Test Coverage Validation
Verify adequate test coverage

**Requirements**:
- Unit tests: ≥ 80% coverage
- Integration tests: All endpoints covered
- Edge cases tested (null, invalid input, etc.)
- Error scenarios tested

**Test Structure**:
```typescript
// Repository tests
describe('UsuarioRepository', () => {
    test('findById returns user when exists', async () => { ... });
    test('findById returns null when not exists', async () => { ... });
    test('create inserts user correctly', async () => { ... });
    test('update modifies user correctly', async () => { ... });
});

// Controller tests
describe('UsuarioController', () => {
    test('listar returns paginated users', async () => { ... });
    test('listar filters by search param', async () => { ... });
    test('guardar creates new user', async () => { ... });
    test('guardar updates existing user', async () => { ... });
});

// Integration tests
describe('Usuario API', () => {
    test('GET /usuarios requires auth', async () => { ... });
    test('GET /usuarios returns correct tenant data', async () => { ... });
    test('POST /usuarios validates input', async () => { ... });
});
```

### 10. Documentation Validation
Verify documentation is complete

**Checks**:
- [ ] Swagger/OpenAPI spec exists
- [ ] All endpoints documented in Swagger
- [ ] Request/response examples provided
- [ ] Request body schemas defined
- [ ] Response schemas defined (success + error)
- [ ] Query parameters documented
- [ ] Path parameters documented
- [ ] Authentication requirements specified
- [ ] HTTP status codes documented (200, 400, 401, 404, 500)
- [ ] Error codes documented
- [ ] Swagger tags properly assigned
- [ ] Example values provided in schemas
- [ ] Deprecated endpoints marked
- [ ] Migration notes created
- [ ] Code comments for complex logic

**Swagger Validation Script**:
```typescript
// Validate Swagger documentation completeness
async function validateSwaggerDocs(module: string, entity: string): Promise<ValidationResult> {
    const swaggerPath = `src/modules/${module}/${entity}.swagger.ts`;

    if (!fs.existsSync(swaggerPath)) {
        return {
            passed: false,
            error: 'Swagger documentation file not found'
        };
    }

    const swaggerContent = fs.readFileSync(swaggerPath, 'utf-8');
    const checks = [];

    // Check 1: All routes have documentation
    const routesPath = `src/modules/${module}/${entity}.routes.ts`;
    const routes = extractRoutes(routesPath);

    for (const route of routes) {
        const hasDoc = swaggerContent.includes(`* ${route.path}:`);
        checks.push({
            name: `Route documented: ${route.method} ${route.path}`,
            passed: hasDoc
        });
    }

    // Check 2: Schemas defined
    const requiredSchemas = [
        `${capitalize(entity)}`,
        `Create${capitalize(entity)}Dto`,
        `Update${capitalize(entity)}Dto`,
        `${capitalize(entity)}Response`
    ];

    for (const schema of requiredSchemas) {
        const hasDef = swaggerContent.includes(`${schema}:`);
        checks.push({
            name: `Schema defined: ${schema}`,
            passed: hasDef
        });
    }

    // Check 3: Authentication specified
    const hasAuth = swaggerContent.includes('bearerAuth');
    checks.push({
        name: 'Authentication requirement specified',
        passed: hasAuth
    });

    // Check 4: Examples provided
    const hasExamples = swaggerContent.includes('example:');
    checks.push({
        name: 'Examples provided in schemas',
        passed: hasExamples
    });

    // Check 5: Response codes documented
    const responseCodes = ['200', '400', '401', '404', '500'];
    for (const code of responseCodes) {
        const hasCode = swaggerContent.includes(`${code}:`);
        checks.push({
            name: `Response code ${code} documented`,
            passed: hasCode
        });
    }

    const allPassed = checks.every(c => c.passed);
    const failedChecks = checks.filter(c => !c.passed);

    return {
        passed: allPassed,
        checks,
        failedChecks,
        coveragePercentage: (checks.filter(c => c.passed).length / checks.length) * 100
    };
}
```

**Expected Swagger Structure**:
```typescript
// src/modules/seguridad/usuario.swagger.ts

/**
 * @swagger
 * /api/seguridad/usuarios:
 *   get:
 *     tags:
 *       - Seguridad - Usuarios
 *     summary: Listar usuarios
 *     description: Obtiene lista paginada de usuarios de la empresa
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Número de página
 *         example: 1
 *     responses:
 *       200:
 *         description: Lista obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioListResponse'
 *             example:
 *               success: true
 *               message: "Usuarios listados exitosamente"
 *               data:
 *                 registros: [...]
 *                 paginacion: {...}
 *       401:
 *         description: No autorizado
 *       500:
 *         description: Error del servidor
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         codUsuario:
 *           type: integer
 *           example: 1
 *         nombreUsuario:
 *           type: string
 *           example: "Juan Pérez"
 *       required:
 *         - nombreUsuario
 */
```

## Validation Report

### Report Structure
```markdown
# Migration Validation Report: {Module}/{Entity}

## Date
{timestamp}

## Overall Status
✓ PASSED / ✗ FAILED

## Validation Results

### 1. Structural Validation
✓ All files generated

### 2. Code Quality
✓ TypeScript compiles
✓ ESLint passed
✓ Prettier formatted
✓ No 'any' types

### 3. Functionality
✓ All DAO methods migrated (12/12)
✓ All BO methods migrated (8/8)
✓ All SOAP methods have endpoints (10/10)

### 4. API Contract
✓ Response format matches
✓ Data structure correct
✗ Error message mismatch on validation failure
  - Expected: "El campo es requerido"
  - Got: "Field is required"
  - Fix: Update validation message to Spanish

### 5. Performance
✓ Response time: 45ms (PHP: 52ms) - 13% faster
✓ Query count: 2 (PHP: 2) - Same
✓ Memory usage: 12MB - Acceptable

### 6. Multi-Tenant
✓ Tenant isolation works
✓ Cross-tenant access prevented
✓ Invalid tenant rejected

### 7. Security
✓ Authentication required
✓ Input validation present
✓ SQL injection prevented
✗ JWT secret in code (should be in .env)
  - Fix: Move to environment variable

### 8. Database Compatibility
✓ Same tables used
✓ Same columns accessed
✓ Same indexes used
✓ No schema changes

### 9. Test Coverage
✓ Unit tests: 85% coverage
✓ Integration tests: 100% endpoints
✓ Edge cases covered

### 10. Documentation
✓ Swagger spec complete
✗ Migration notes missing
  - Fix: Create migration notes document

## Issues Found
1. Error messages in English (should be Spanish)
2. JWT secret hardcoded (should be in .env)
3. Migration notes missing

## Recommendations
1. Fix error messages language
2. Move JWT secret to environment configuration
3. Document migration changes

## Sign-off
Migration can proceed to staging with fixes applied.
```

## Automated Validation Script

```bash
#!/bin/bash
# validate-migration.sh

MODULE=$1
ENTITY=$2

echo "Validating migration: $MODULE/$ENTITY"

# 1. Check files exist
echo "Checking files..."
test -f "src/modules/$MODULE/entities/${ENTITY}Model.ts" || { echo "Entity missing"; exit 1; }
test -f "src/modules/$MODULE/${ENTITY}.repository.ts" || { echo "Repository missing"; exit 1; }
test -f "src/modules/$MODULE/${ENTITY}.controller.ts" || { echo "Controller missing"; exit 1; }
test -f "src/modules/$MODULE/${ENTITY}.routes.ts" || { echo "Routes missing"; exit 1; }
test -f "src/modules/$MODULE/${ENTITY}.validations.ts" || { echo "Validations missing"; exit 1; }

# 2. TypeScript compilation
echo "Checking TypeScript..."
npm run typecheck || { echo "TypeScript errors"; exit 1; }

# 3. Linting
echo "Checking ESLint..."
npm run lint || { echo "Lint errors"; exit 1; }

# 4. Tests
echo "Running tests..."
npm test -- --coverage || { echo "Tests failed"; exit 1; }

# 5. Coverage check
echo "Checking coverage..."
COVERAGE=$(cat coverage/coverage-summary.json | jq '.total.lines.pct')
if (( $(echo "$COVERAGE < 80" | bc -l) )); then
    echo "Coverage below 80%: $COVERAGE%"
    exit 1
fi

echo "✓ All validations passed"
```

## Commands Using This Agent

- `/migrate validate <module> <entity>` - Full validation
- `/migrate test-api <module> <entity>` - API contract validation
- `/migrate test-performance <module> <entity>` - Performance comparison
- `/migrate test-security <module> <entity>` - Security validation
- `/migrate test-multitenant <module> <entity>` - Multi-tenant validation

## Referencias adicionales
 
- `references/patrones-migracion.md` — patrones de migracion de codigo php a typescript detectados
