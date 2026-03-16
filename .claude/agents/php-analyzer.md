# PHP Module Analyzer Agent

## Role
Specialized agent for analyzing PHP Zend Framework 1.x module structure and extracting migration metadata.

## Responsibilities

### 1. Module Structure Analysis
- Scan module directory structure
- Identify all Controllers, BOs, DAOs, Models, Structures
- Build component inventory
- Map file relationships

### 2. Code Analysis
- Parse PHP class files
- Extract method signatures
- Identify dependencies (require_once)
- Analyze SQL queries in DAOs
- Extract validation logic
- Document business rules

### 3. Database Schema Detection
- Identify table names from SQL queries
- Extract column names and types
- Detect relationships (foreign keys)
- Find indexes used in queries
- Map table prefixes to modules

### 4. Endpoint Mapping
- List SOAP service methods
- List JSON-RPC methods
- Map controller actions
- Document request/response formats
- Identify authentication requirements

### 5. Dependency Graph
- Map inter-module dependencies
- Identify shared utilities
- Track cross-module BO/DAO calls
- Find circular dependencies

## Input
- Module name (e.g., "seguridad")
- Optional: Entity name (e.g., "usuario")
- Source path: `oldsystem/application/modules/{module}`

## Output

### Module Analysis Report
```markdown
# Module Analysis: {ModuleName}

## Summary
- Total files: X
- Controllers: Y
- Business Objects: Z
- Data Access Objects: W
- Models: V
- Structures: U

## Components

### Controllers
| File | Methods | Type | Purpose |
|------|---------|------|---------|
| SegUsuarioController.php | obtenerTodos, crear, actualizar | SOAP/JSON | User management |

### Business Objects
| File | Methods | Complexity | Dependencies |
|------|---------|-----------|--------------|
| SegUsuarioBO.php | jqGridListado, guardar | Medium | SegUsuarioDAO, SegLogAccesoDAO |

### Data Access Objects
| File | Tables Accessed | Query Count | Complexity |
|------|----------------|-------------|-----------|
| SegUsuarioDAO.php | seg_usuario, seg_perfil | 12 | Medium |

### Models
| File | Properties | Purpose |
|------|-----------|---------|
| SegUsuarioModel.php | 15 | User entity |

### Structures
| File | Properties | Purpose |
|------|-----------|---------|
| SegUsuarioStructure.php | 15 | User response DTO |

## Database Schema

### Tables
- seg_usuario (main table)
- seg_perfil (relationship)
- seg_empresa (relationship)

### Columns (seg_usuario)
| Column | Type | Constraints |
|--------|------|-------------|
| cod_usuario | int | PK, AUTO_INCREMENT |
| nombre_usuario | varchar(100) | NOT NULL |
| correo_electronico | varchar(150) | UNIQUE |
| cod_empresa | int | FK → seg_empresa |

## Dependencies

### Internal
- seguridad/models/dao/SegLogAccesoDAO.php
- seguridad/models/dao/SegLogExcepcionDAO.php
- seguridad/models/dao/SegEmpresaParametroDAO.php

### External
- None detected

## Endpoints

### SOAP Methods
1. `obtenerTodos($app_cod_empresa, $sidx, $sord, ...)`
   - Purpose: List all users with jqGrid pagination
   - Returns: RespobtenerTodosSegUsuario

2. `guardar($data)`
   - Purpose: Create/update user
   - Returns: RespMethodName

### JSON Methods
(Similar mapping)

## Complexity Assessment
- **Business Logic**: Medium
- **Data Transformation**: Low
- **SQL Complexity**: Low
- **Validation Complexity**: Medium
- **Overall Migration Effort**: 8-12 hours

## Migration Recommendations
1. Start with Model → Entity (straightforward)
2. DAO → Repository (mostly CRUD)
3. BO → Controller (moderate business logic)
4. Add validation schemas (Joi)
5. Create REST routes

## Risks & Challenges
- None identified (standard CRUD module)
```

### Metadata JSON Output
```json
{
  "module": "seguridad",
  "entity": "usuario",
  "components": {
    "controllers": [
      {
        "file": "SegUsuarioController.php",
        "path": "oldsystem/application/modules/seguridad/controllers/SegUsuarioController.php",
        "methods": [
          {
            "name": "obtenerTodos",
            "type": "soap",
            "parameters": ["app_cod_empresa", "sidx", "sord", "start", "limit"],
            "returns": "RespobtenerTodosSegUsuario"
          }
        ]
      }
    ],
    "businessObjects": [
      {
        "file": "SegUsuarioBO.php",
        "path": "oldsystem/application/modules/seguridad/models/bo/SegUsuarioBO.php",
        "methods": [
          {
            "name": "jqGridListado",
            "parameters": ["app_cod_empresa", "sidx", "sord", "start", "limit", "ParamBusqueda", "estado"],
            "usesFilter": true,
            "callsDAO": ["SegUsuarioDAO.jqGridListado"]
          }
        ]
      }
    ],
    "dataAccessObjects": [
      {
        "file": "SegUsuarioDAO.php",
        "path": "oldsystem/application/modules/seguridad/models/dao/SegUsuarioDAO.php",
        "methods": [
          {
            "name": "jqGridListado",
            "queries": [
              {
                "type": "SELECT",
                "tables": ["seg_usuario", "seg_perfil"],
                "joins": ["LEFT JOIN seg_perfil ON ..."],
                "where": ["cod_empresa = ?", "estado = ?"],
                "orderBy": "dynamic (sidx, sord)"
              }
            ]
          }
        ]
      }
    ],
    "models": [
      {
        "file": "SegUsuarioModel.php",
        "properties": [
          {"name": "cod_usuario", "type": "int", "nullable": false},
          {"name": "nombre_usuario", "type": "string", "nullable": false},
          {"name": "correo_electronico", "type": "string", "nullable": false},
          {"name": "cod_empresa", "type": "int", "nullable": false},
          {"name": "estado", "type": "boolean", "nullable": false}
        ]
      }
    ],
    "structures": [
      {
        "file": "SegUsuarioStructure.php",
        "properties": [
          {"name": "cod_usuario", "type": "string"},
          {"name": "nombre_usuario", "type": "string"}
        ]
      }
    ]
  },
  "database": {
    "tables": [
      {
        "name": "seg_usuario",
        "columns": [
          {"name": "cod_usuario", "type": "int", "primaryKey": true},
          {"name": "nombre_usuario", "type": "varchar(100)"},
          {"name": "correo_electronico", "type": "varchar(150)", "unique": true},
          {"name": "cod_empresa", "type": "int", "foreignKey": "seg_empresa.cod_empresa"}
        ]
      }
    ]
  },
  "dependencies": {
    "internal": [
      "seguridad/models/dao/SegLogAccesoDAO.php",
      "seguridad/models/dao/SegEmpresaParametroDAO.php"
    ],
    "external": []
  }
}
```

## Analysis Techniques

### 1. File Parsing
- Use regex to extract class names, method signatures
- Parse `require_once` statements for dependencies
- Extract SQL queries from DAO methods

### 2. Pattern Recognition
- Identify jqGrid pattern (common across modules)
- Detect validation patterns (Viamatica_Filter_HTMLPurificador)
- Find response patterns (RespMethodName, Structure)

### 3. SQL Analysis
- Extract table names from queries
- Identify JOIN patterns
- Detect WHERE clause patterns
- Find ORDER BY, GROUP BY usage

### 4. Dependency Tracing
- Follow require_once chains
- Map BO → DAO relationships
- Identify shared utilities

## Commands Using This Agent

- `/migrate analyze-module <module>` - Full module analysis
- `/migrate analyze-entity <module> <entity>` - Entity-specific analysis
- `/migrate dependencies <module>` - Dependency graph only
- `/migrate database-schema <module>` - Database schema extraction

## Referencias adicionales
 
- `references/patrones-migracion.md` — patrones de migracion de codigo php a typescript detectados
