# TypeScript Code Generator Agent

## Role
Specialized agent for generating TypeScript/Node.js code from PHP Zend Framework analysis and templates.

## Responsibilities

### 1. Entity Generation
Convert PHP Models to TypeORM entities

**Input**: SegUsuarioModel.php
**Output**: segUsuarioModel.ts

```typescript
// Generated from SegUsuarioModel.php
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EmpresaEntity } from './segEmpresaModel';

@Entity('seg_usuario')
export class UsuarioEntity {
    @PrimaryGeneratedColumn({ name: 'cod_usuario' })
    codUsuario: number;

    @Column({ name: 'nombre_usuario', type: 'varchar', length: 100 })
    nombreUsuario: string;

    @Column({ name: 'correo_electronico', type: 'varchar', length: 150, unique: true })
    correoElectronico: string;

    @Column({ name: 'cod_empresa', type: 'int' })
    codEmpresa: number;

    @ManyToOne(() => EmpresaEntity)
    @JoinColumn({ name: 'cod_empresa' })
    empresa: EmpresaEntity;

    @Column({ name: 'estado', type: 'boolean', default: true })
    estado: boolean;
}
```

### 2. Repository Generation
Convert DAOs to TypeORM repositories

**Input**: SegUsuarioDAO.php
**Output**: usuario.repository.ts

```typescript
// Generated from SegUsuarioDAO.php
import { Repository } from 'typeorm';
import { UsuarioEntity } from './entities/segUsuarioModel';

export class UsuarioRepository {
    constructor(private repository: Repository<UsuarioEntity>) {}

    // From: SegUsuarioDAO::jqGridListado()
    async findAllPaginated(
        codEmpresa: number,
        sidx: string,
        sord: 'asc' | 'desc',
        start: number,
        limit: number,
        searchParam?: string,
        estado?: boolean
    ): Promise<{ data: UsuarioEntity[]; total: number }> {
        const queryBuilder = this.repository
            .createQueryBuilder('u')
            .leftJoinAndSelect('u.perfil', 'p')
            .where('u.codEmpresa = :codEmpresa', { codEmpresa });

        if (estado !== undefined) {
            queryBuilder.andWhere('u.estado = :estado', { estado });
        }

        if (searchParam) {
            queryBuilder.andWhere(
                '(u.nombreUsuario LIKE :search OR u.correoElectronico LIKE :search)',
                { search: `%${searchParam}%` }
            );
        }

        queryBuilder
            .orderBy(`u.${sidx}`, sord)
            .skip(start)
            .take(limit);

        const [data, total] = await queryBuilder.getManyAndCount();

        return { data, total };
    }

    // From: SegUsuarioDAO::obtenerPorId()
    async findById(codUsuario: number, codEmpresa: number): Promise<UsuarioEntity | null> {
        return await this.repository.findOne({
            where: { codUsuario, codEmpresa },
            relations: ['perfil', 'empresa']
        });
    }

    // Native query for complex operations (when TypeORM is inefficient)
    async findWithCustomQuery(codEmpresa: number): Promise<any[]> {
        return await this.repository.query(`
            SELECT u.*, p.nombre_perfil
            FROM seg_usuario u
            LEFT JOIN seg_perfil p ON u.cod_perfil = p.cod_perfil
            WHERE u.cod_empresa = ?
        `, [codEmpresa]);
    }
}
```

### 3. Service Generation (NUEVO - OBLIGATORIO)
Convert BOs to Services - **TODA la lógica de negocio va aquí**

**Input**: SegUsuarioBO.php
**Output**: usuario.service.ts

```typescript
// Generated from SegUsuarioBO.php
// src/modules/seguridad/usuario/usuario.service.ts
import { UsuarioRepository } from './usuario.repository';
import { CreateUsuarioDto, UpdateUsuarioDto, ListadoUsuariosParams } from './usuario.interface';
import * as crypto from 'crypto';

/**
 * Result type for service operations
 */
export interface ServiceResult<T = any> {
    success: boolean;
    data?: T;
    error?: {
        code: string;
        message: string;
    };
}

/**
 * Usuario Service
 * Business logic layer - Migrated from SegUsuarioBO.php
 *
 * Responsibilities:
 * - Business validations
 * - Data transformations
 * - Orchestration of repository calls
 * - Password hashing logic
 */
export class UsuarioService {
    constructor(private usuarioRepository: UsuarioRepository) {}

    // From: SegUsuarioBO::jqGridListado()
    async listarUsuarios(
        codEmpresa: number,
        params: ListadoUsuariosParams
    ): Promise<ServiceResult> {
        const page = params.page || 1;
        const rows = params.rows || 10;
        const start = (page - 1) * rows;

        const { data, count } = await this.usuarioRepository.jqGridListado(
            codEmpresa, start, rows, params.paramBusqueda, params.estUsuario
        );

        return {
            success: true,
            data: {
                registros: data,
                paginacion: {
                    totalRegistros: count,
                    paginaActual: page,
                    registrosPorPagina: rows,
                    totalPaginas: Math.ceil(count / rows),
                },
            },
        };
    }

    // From: SegUsuarioBO::guardar()
    async crearUsuario(
        createDto: CreateUsuarioDto,
        codUsuarioCreador: number
    ): Promise<ServiceResult> {
        // Business validation: Check if username already exists
        const existingUser = await this.usuarioRepository.findByUsername(createDto.usrName);
        if (existingUser) {
            return {
                success: false,
                error: {
                    code: 'USERNAME_EXISTS',
                    message: 'El nombre de usuario ya está registrado',
                },
            };
        }

        // Calculate encoded password
        const usrPassCod = this.calcularPass(createDto.usrName, createDto.usrPass);

        // Create user
        const usuario = await this.usuarioRepository.create({
            usrName: createDto.usrName,
            usrPassCod: usrPassCod,
            codPersona: createDto.codPersona,
            estUsuario: createDto.estUsuario || 'A',
            fecIngreso: new Date(),
            codUsuarioIng: codUsuarioCreador,
        });

        return { success: true, data: usuario };
    }

    // From: SegUsuarioDAO::calcularPass()
    calcularPass(username: string, password: string): string {
        const codClave = crypto.createHash('sha256').update(password).digest('hex');
        const codClaveProcesado = codClave.substring(3, 43) + codClave.substring(11, 41);
        const codUser = crypto.createHash('sha256').update(username).digest('hex');
        const combined = codClaveProcesado + codUser;
        return crypto.createHash('sha256').update(combined).digest('hex');
    }
}
```

### 4. Controller Generation
Convert PHP Controllers to HTTP layer - **SIN lógica de negocio**

**Input**: SegUsuarioController.php + BO analysis
**Output**: usuario.controller.ts

```typescript
// Generated - HTTP Layer ONLY
// src/modules/seguridad/usuario/usuario.controller.ts
import { Request, Response, NextFunction } from 'express';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto, ListadoUsuariosParams } from './usuario.interface';

/**
 * Usuario Controller
 * HTTP layer - NO business logic here!
 *
 * Responsibilities:
 * - Parse HTTP requests
 * - Call service methods
 * - Format HTTP responses
 */
export class UsuarioController {
    constructor(private usuarioService: UsuarioService) {}

    // GET /api/seguridad/usuarios
    findAll = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const codEmpresa = req.usuario?.idEmpresa || 1;
            const params: ListadoUsuariosParams = {
                page: parseInt(req.query.page as string) || 1,
                rows: parseInt(req.query.rows as string) || 10,
                paramBusqueda: req.query.paramBusqueda as string,
                estUsuario: req.query.estUsuario as string,
            };

            const result = await this.usuarioService.listarUsuarios(codEmpresa, params);

            return res.status(200).json({
                success: true,
                message: 'Usuarios listados exitosamente',
                data: result.data,
            });
        } catch (error) {
            next(error);
        }
    };

    // POST /api/seguridad/usuarios
    create = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
        try {
            const createDto: CreateUsuarioDto = req.body;
            const codUsuarioCreador = req.usuario?.idUsuario || 0;

            const result = await this.usuarioService.crearUsuario(createDto, codUsuarioCreador);

            if (!result.success) {
                return res.status(400).json({
                    success: false,
                    message: 'Error al crear usuario',
                    error: result.error,
                });
            }

            return res.status(201).json({
                success: true,
                message: 'Usuario creado exitosamente',
                data: result.data,
            });
        } catch (error) {
            next(error);
        }
    };
}
```

### 5. Routes Generation
Map SOAP/JSON methods to REST endpoints with Service injection

**Input**: SegUsuarioController.php
**Output**: usuario.routes.ts

```typescript
// Generated from SegUsuarioController.php
// src/modules/seguridad/usuario/usuario.routes.ts
import { Router } from 'express';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { UsuarioRepository } from './usuario.repository';
import { authMiddleware } from '../../../middlewares/authMiddleware';
import { tenantResolverMiddleware } from '../../../middlewares/tenantResolverMiddleware';
import { validationMiddleware } from '../../../middlewares/validationMiddleware';
import { createUsuarioSchema, updateUsuarioSchema } from './usuario.validations';

export function createUsuarioRoutes(usuarioRepository: UsuarioRepository): Router {
    const router = Router();

    // Dependency Injection: Repository → Service → Controller
    const usuarioService = new UsuarioService(usuarioRepository);
    const controller = new UsuarioController(usuarioService);

    // Apply middlewares
    router.use(authMiddleware);
    router.use(tenantResolverMiddleware);

    // REST endpoints
    router.get('/', controller.findAll);                                    // SOAP: obtenerTodos
    router.get('/:id', controller.findById);                                // SOAP: obtenerPorId
    router.post('/', validationMiddleware(createUsuarioSchema), controller.create);  // SOAP: guardar (new)
    router.put('/:id', validationMiddleware(updateUsuarioSchema), controller.update); // SOAP: guardar (update)
    router.delete('/:id', controller.delete);                               // SOAP: eliminar

    return router;
}
```

**IMPORTANTE**: La inyección de dependencias sigue el patrón:
```
Repository → Service → Controller
```
- El Repository se inyecta en el Service
- El Service se inyecta en el Controller
- El Controller NUNCA recibe el Repository directamente

### 6. Validation Generation
Extract validation logic to Joi schemas

**Input**: BO validation logic (HTMLPurificador, business rules)
**Output**: usuario.validations.ts

```typescript
// Generated from SegUsuarioBO.php validation logic
import Joi from 'joi';

export const crearUsuarioSchema = {
    body: Joi.object({
        nombreUsuario: Joi.string()
            .min(3)
            .max(100)
            .required()
            .messages({
                'string.min': 'El nombre debe tener al menos 3 caracteres',
                'string.max': 'El nombre no puede exceder 100 caracteres'
            }),

        correoElectronico: Joi.string()
            .email()
            .required()
            .messages({
                'string.email': 'Debe proporcionar un correo electrónico válido'
            }),

        contrasena: Joi.string()
            .min(8)
            .required()
            .messages({
                'string.min': 'La contraseña debe tener al menos 8 caracteres'
            }),

        codPerfil: Joi.number()
            .integer()
            .positive()
            .required(),

        estado: Joi.boolean()
            .default(true)
    })
};

export const actualizarUsuarioSchema = {
    body: Joi.object({
        nombreUsuario: Joi.string().min(3).max(100),
        correoElectronico: Joi.string().email(),
        codPerfil: Joi.number().integer().positive(),
        estado: Joi.boolean()
    }).min(1) // At least one field must be present
};
```

### 7. Interface Generation
Convert Structures to TypeScript interfaces

**Input**: SegUsuarioStructure.php
**Output**: usuario.interface.ts

```typescript
// Generated from SegUsuarioStructure.php
export interface IUsuario {
    codUsuario: number;
    nombreUsuario: string;
    correoElectronico: string;
    codEmpresa: number;
    codPerfil: number;
    estado: boolean;
    fechaCreacion?: Date;
    fechaActualizacion?: Date;
}

export interface IUsuarioConPerfil extends IUsuario {
    perfil: {
        codPerfil: number;
        nombrePerfil: string;
    };
}

export interface ICreateUsuarioDto {
    nombreUsuario: string;
    correoElectronico: string;
    contrasena: string;
    codPerfil: number;
    estado?: boolean;
}

export interface IUpdateUsuarioDto {
    nombreUsuario?: string;
    correoElectronico?: string;
    codPerfil?: number;
    estado?: boolean;
}
```

## Generation Strategy

### Name Conversion Rules
```javascript
// PHP → TypeScript naming
phpToTs(phpName) {
    // cod_usuario → codUsuario
    // nombre_usuario → nombreUsuario
    return phpName.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

// Table names stay the same
// seg_usuario → 'seg_usuario' (in @Entity decorator)

// Class names: PascalCase
// SegUsuarioModel.php → UsuarioEntity
// SegUsuarioBO.php → UsuarioController
// SegUsuarioDAO.php → UsuarioRepository
```

### Type Mapping
```javascript
const phpToTsTypes = {
    'int': 'number',
    'integer': 'number',
    'float': 'number',
    'double': 'number',
    'string': 'string',
    'varchar': 'string',
    'text': 'string',
    'boolean': 'boolean',
    'bool': 'boolean',
    'date': 'Date',
    'datetime': 'Date',
    'timestamp': 'Date'
};
```

### SQL to TypeORM Conversion
```javascript
// Simple queries → QueryBuilder
"SELECT * FROM seg_usuario WHERE cod_empresa = ?"
→
this.repository.find({ where: { codEmpresa } })

// Complex queries → Native query
"SELECT u.*, COUNT(v.*) FROM seg_usuario u LEFT JOIN vts_venta v ..."
→
this.repository.query(`...`, [params])
```

## Template Usage

Uses Handlebars templates from `.claude/templates/`:
- `entity.ts.hbs`
- `repository.ts.hbs`
- `controller.ts.hbs`
- `routes.ts.hbs`
- `validations.ts.hbs`
- `interface.ts.hbs`

### 7. Swagger Documentation Generation
Generate OpenAPI/Swagger documentation for APIs

**Input**: Routes and Controller analysis
**Output**: Decorated routes with Swagger annotations

```typescript
// Generated Swagger documentation
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from '@nestjs/swagger';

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
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: searchParam
 *         schema:
 *           type: string
 *       - in: query
 *         name: estado
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     registros:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Usuario'
 *                     paginacion:
 *                       type: object
 *       401:
 *         description: No autorizado
 *       500:
 *         description: Error del servidor
 */
```

**Swagger Schemas Generation**:
```typescript
// usuario.swagger.ts
/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         codUsuario:
 *           type: integer
 *           description: Código único del usuario
 *         nombreUsuario:
 *           type: string
 *           description: Nombre completo del usuario
 *         correoElectronico:
 *           type: string
 *           format: email
 *         codEmpresa:
 *           type: integer
 *         codPerfil:
 *           type: integer
 *         estado:
 *           type: boolean
 *     CreateUsuarioDto:
 *       type: object
 *       required:
 *         - nombreUsuario
 *         - correoElectronico
 *         - contrasena
 *         - codPerfil
 *       properties:
 *         nombreUsuario:
 *           type: string
 *           minLength: 3
 *           maxLength: 100
 *         correoElectronico:
 *           type: string
 *           format: email
 *         contrasena:
 *           type: string
 *           minLength: 8
 *         codPerfil:
 *           type: integer
 */
```

## Commands Using This Agent

- `/migrate generate entity <module> <entity>` - TypeORM entity en `src/entities/tenant/`
- `/migrate generate interface <module> <entity>` - Interfaces y DTOs
- `/migrate generate repository <module> <entity>` - Data access layer
- `/migrate generate service <module> <entity>` - **OBLIGATORIO: Lógica de negocio**
- `/migrate generate controller <module> <entity>` - HTTP layer (sin lógica)
- `/migrate generate routes <module> <entity>` - Endpoints REST
- `/migrate generate validations <module> <entity>` - Joi schemas
- `/migrate generate swagger <module> <entity>` - Documentación OpenAPI
- `/migrate generate all <module> <entity>` - Genera todos en orden correcto

### Orden de Generación (importante):
```
1. entity       → src/entities/tenant/{tabla}.entity.ts
2. interface    → src/modules/{cat}/{mod}/{mod}.interface.ts
3. repository   → src/modules/{cat}/{mod}/{mod}.repository.ts
4. service      → src/modules/{cat}/{mod}/{mod}.service.ts  ← OBLIGATORIO
5. controller   → src/modules/{cat}/{mod}/{mod}.controller.ts
6. routes       → src/modules/{cat}/{mod}/{mod}.routes.ts
7. validations  → src/modules/{cat}/{mod}/{mod}.validations.ts
8. swagger      → src/modules/{cat}/{mod}/{mod}.swagger.ts
```

## Referencias adicionales
 
- `references/patrones-migracion.md` — patrones de migracion de codigo php a typescript detectados
