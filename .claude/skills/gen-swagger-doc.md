---
name: gen-swagger-doc
description: Genera documentación Swagger/OpenAPI para el microservicio ms-seguridad de Murano V3 siguiendo (swagger.schemas.ts por módulo). Úsalo SIEMPRE que el usuario pida documentar endpoints, agregar swagger, generar JSDoc de rutas, crear el archivo swagger.schemas.ts, documentar una API, o cualquier variante de "agrega swagger a X módulo". También aplica cuando el usuario diga "documenta los endpoints de X", "agrega la documentación a Y", o cuando se cree un módulo nuevo y haya que documentarlo. Activa este skill también cuando el usuario comparta un routes.ts o validations.ts y pida documentación.
---

# Murano Swagger Doc — Opción 2

Genera documentación Swagger/OpenAPI para módulos de ms-seguridad.
Arquitectura: **swagger.schemas.ts** por módulo + JSDoc de rutas en **routes.ts**.

## Contexto del proyecto

- Stack: Express + TypeScript + TypeORM + MySQL
- Respuesta estándar: `RespEndpointHelper` → `{ msj, data, publicKey, publicKeyValido, tokenValido }`
- Headers requeridos en TODOS los endpoints: `Authorization: Bearer`, `codModulo`, `codOpcion`
- Middlewares en cada ruta: `tokenMdw → conexionMdw → desencriptacionMdw → validate() → accessElasticMdw`
- Conexión dual: `cnxConsulta` (SELECT) / `cnxProceso` (INSERT/UPDATE/DELETE)

---

## Flujo de trabajo (seguir en orden)

### Paso 1 — Leer los archivos del módulo

Antes de generar cualquier cosa, leer:
```bash
# Leer siempre estos dos archivos del módulo objetivo
cat src/modules/<domain>/<feature>/routes.ts
cat src/modules/<domain>/<feature>/validations.ts
```

Extraer de `routes.ts`:
- Métodos HTTP y paths exactos (`router.get`, `router.post`, etc.)
- Middlewares especiales (p.ej. `sinTokenMdw` → endpoint sin auth)
- Parámetros de ruta (`:codEmpresa`, `:codUsuario`, etc.)

Extraer de `validations.ts`:
- Campos requeridos y opcionales por acción (getAllValidate, insertValidate, etc.)
- Tipos de datos (joi string/number/boolean/date)
- Restricciones (min/max, valid(), allow())

### Paso 2 — Determinar si existe swaggerConfig.ts

```bash
ls src/globals/swaggerConfig.ts 2>/dev/null || echo "NO_EXISTE"
```

- Si **no existe** → generarlo primero (ver sección Configuración Base)
- Si **existe** → solo generar los archivos del módulo

### Paso 3 — Generar swagger.schemas.ts

Crear en `src/modules/<domain>/<feature>/swagger.schemas.ts`.
Ver sección **Plantilla swagger.schemas.ts** más abajo.

### Paso 4 — Modificar routes.ts

Insertar JSDoc `@swagger` encima de cada `router.<method>()`.
Ver sección **Plantilla JSDoc en routes.ts** más abajo.

### Paso 5 — Verificar apis[] en swaggerConfig.ts

> ⚠️ **CRÍTICO — paths con `__dirname`:** El código compila a `dist/`, por lo que en runtime
> `__dirname` apunta a `dist/globals/`. Los archivos fuente `.ts` están en `src/`, no en `dist/`.
> Usar **siempre** `../../src/modules/` para subir dos niveles desde `dist/globals/` hasta la raíz
> y llegar a los `.ts` donde viven los JSDoc. Si se usa `../modules/` buscará en `dist/modules/`
> (archivos `.js`) y swagger-jsdoc no encontrará ninguna anotación.

Confirmar que el campo `apis` usa rutas relativas a `dist/globals/` apuntando a los fuentes:
```typescript
apis: [
  path.join(__dirname, '../../src/modules/**/routes.ts'),
  path.join(__dirname, '../../src/modules/**/swagger.schemas.ts'),
],
```

---

## Configuración Base (swaggerConfig.ts)

Solo generar si no existe. Ruta: `src/globals/swaggerConfig.ts`

```typescript
import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title:       'Murano V3 — ms-seguridad',
      version:     '3.0.0',
      description: 'Microservicio de seguridad: autenticación, autorización y gestión de accesos',
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Desarrollo' },
      { url: 'http://localhost:5004', description: 'Docker'     },
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      parameters: {
        codModulo: {
          name: 'codModulo', in: 'header', required: true,
          schema: { type: 'string' },
          description: 'Código del módulo del sistema',
        },
        codOpcion: {
          name: 'codOpcion', in: 'header', required: true,
          schema: { type: 'string' },
          description: 'Código de la opción dentro del módulo',
        },
      },
      schemas: {
        RespEndpoint: {
          type: 'object',
          properties: {
            msj:             { type: 'string',  description: 'Mensaje del resultado' },
            data:            { type: 'object',  description: 'Payload de respuesta'  },
            publicKey:       { type: 'string'  },
            publicKeyValido: { type: 'boolean' },
            tokenValido:     { type: 'boolean' },
          },
        },
        RespError: {
          type: 'object',
          properties: {
            msj:             { type: 'string'  },
            data:            { type: 'null'    },
            publicKey:       { type: 'string'  },
            publicKeyValido: { type: 'boolean' },
            tokenValido:     { type: 'boolean' },
          },
        },
        Paginacion: {
          type: 'object',
          properties: {
            pagina:    { type: 'integer', example: 1   },
            limite:    { type: 'integer', example: 10  },
            totalRows: { type: 'integer', example: 100 },
          },
        },
      },
      responses: {
        Success: {
          description: 'Operación exitosa',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RespEndpoint' } } },
        },
        Unauthorized: {
          description: 'Token inválido o expirado',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RespError' } } },
        },
        Forbidden: {
          description: 'Sin permisos para esta opción',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RespError' } } },
        },
        NotFound: {
          description: 'Recurso no encontrado',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RespError' } } },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [
    path.join(__dirname, '../../src/modules/**/routes.ts'),
    path.join(__dirname, '../../src/modules/**/swagger.schemas.ts'),
  ],
  // ⚠️ __dirname en runtime = dist/globals/ → subir ../../ para llegar a src/modules/
};

export const swaggerSpec = swaggerJsdoc(options);
```

Instrucciones para registrar en server.ts (agregar al archivo existente, no reemplazar):
```typescript
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './globals/swaggerConfig';

if (process.env.NODE_ENV !== 'production') {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get('/api-docs.json', (_req, res) => res.json(swaggerSpec));
}
```

---

## Plantilla swagger.schemas.ts

Este archivo contiene SOLO JSDoc — sin código ejecutable, solo `export {}` al final.

```typescript
/**
 * @swagger
 * tags:
 *   - name: <NombreModulo>
 *     description: <Descripción breve del módulo>
 *
 * components:
 *   schemas:
 *
 *     <Modulo>GetAllRequest:
 *       # Sync con: validations.ts → getAll<Modulo>Validate
 *       type: object
 *       properties:
 *         codEmpresa:
 *           type: integer
 *           example: 1
 *         pagina:
 *           type: integer
 *           example: 1
 *         limite:
 *           type: integer
 *           example: 10
 *         # ... campos extraídos de validations.ts
 *
 *     <Modulo>InsertRequest:
 *       # Sync con: validations.ts → insert<Modulo>Validate
 *       type: object
 *       required:
 *         - <campo_requerido_1>
 *         - <campo_requerido_2>
 *       properties:
 *         <campo_requerido_1>:
 *           type: string
 *           example: "valor ejemplo"
 *         <campo_opcional>:
 *           type: string
 *           nullable: true
 *
 *     <Modulo>UpdateRequest:
 *       # Sync con: validations.ts → update<Modulo>Validate
 *       type: object
 *       required:
 *         - cod<Modulo>
 *       properties:
 *         cod<Modulo>:
 *           type: integer
 *           example: 1
 *
 *     <Modulo>DeleteRequest:
 *       # Sync con: validations.ts → delete<Modulo>Validate
 *       type: object
 *       required:
 *         - cod<Modulo>
 *       properties:
 *         cod<Modulo>:
 *           type: integer
 *           example: 1
 */

export {};
```

---

## Plantilla JSDoc en routes.ts

Insertar encima de cada `router.<method>()`. Usar `$ref` para no repetir headers.

### GET (getAll)
```typescript
/**
 * @swagger
 * /seg/<modulo>:
 *   get:
 *     summary: Obtener todos los registros de <modulo>
 *     tags: [<NombreModulo>]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *       - in: query
 *         name: codEmpresa
 *         required: true
 *         schema:
 *           type: integer
 *       # ... parámetros query adicionales de validations.ts
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.get('/', tokenMdw, conexionMdw, desencriptacionMdw, validate(getAll<Modulo>Validate), accessElasticMdw, controller.getAll);
```

### POST (insert)
```typescript
/**
 * @swagger
 * /seg/<modulo>:
 *   post:
 *     summary: Crear nuevo registro en <modulo>
 *     tags: [<NombreModulo>]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/<Modulo>InsertRequest'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.post('/', tokenMdw, conexionMdw, desencriptacionMdw, validate(insert<Modulo>Validate), accessElasticMdw, controller.insert);
```

### PUT (update)
```typescript
/**
 * @swagger
 * /seg/<modulo>:
 *   put:
 *     summary: Actualizar registro de <modulo>
 *     tags: [<NombreModulo>]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/<Modulo>UpdateRequest'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.put('/', tokenMdw, conexionMdw, desencriptacionMdw, validate(update<Modulo>Validate), accessElasticMdw, controller.update);
```

### DELETE (con parámetros en URL)
```typescript
/**
 * @swagger
 * /seg/<modulo>/{codEmpresa}/{cod<Modulo>}:
 *   delete:
 *     summary: Eliminar registro de <modulo>
 *     tags: [<NombreModulo>]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *       - in: path
 *         name: codEmpresa
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: cod<Modulo>
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
router.delete('/:codEmpresa/:cod<Modulo>', tokenMdw, conexionMdw, desencriptacionMdw, validate(delete<Modulo>Validate), accessElasticMdw, controller.delete);
```

### Endpoint sin token (sinTokenMdw)
```typescript
/**
 * @swagger
 * /seg/<modulo>/<accion>:
 *   post:
 *     summary: <Descripción> (sin autenticación requerida)
 *     tags: [<NombreModulo>]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/<Modulo><Accion>Request'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 */
router.post('/<accion>', sinTokenMdw, conexionMdw, desencriptacionMdw, validate(<accion><Modulo>Validate), accessElasticMdw, controller.<accion>);
```

---

## Mapeo de tipos Joi → OpenAPI

Leer `validations.ts` y convertir según esta tabla:

| Joi                        | OpenAPI                              |
|----------------------------|--------------------------------------|
| `joi.string()`             | `type: string`                       |
| `joi.number()`             | `type: number`                       |
| `joi.number().integer()`   | `type: integer`                      |
| `joi.boolean()`            | `type: boolean`                      |
| `joi.date()`               | `type: string, format: date`         |
| `joi.array()`              | `type: array, items: { type: ... }`  |
| `.allow(null, '')`         | `nullable: true`                     |
| `.required()`              | agregar al array `required:`         |
| `.valid('A','B','C')`      | `type: string, enum: [A, B, C]`      |
| `.min(1).max(100)`         | `minimum: 1, maximum: 100`           |
| `.email()`                 | `type: string, format: email`        |

---

## Reglas críticas

1. **Nunca repetir headers** — siempre usar `$ref: '#/components/parameters/codModulo'`
2. **Nunca repetir responses** — siempre usar `$ref: '#/components/responses/Success'`
3. **Comentario de sync obligatorio** — cada schema lleva `# Sync con: validations.ts → <nombreValidate>`
4. **`security: []`** solo en endpoints con `sinTokenMdw` — todos los demás heredan el global
5. **Paths exactos** — copiar el path de `routes.ts` incluyendo el prefijo registrado en `src/modules/routes.ts`
6. **`export {}`** al final de swagger.schemas.ts — necesario para que TypeScript lo trate como módulo
7. **No código ejecutable** en swagger.schemas.ts — solo JSDoc y el export vacío
8. **Instalar dependencias** si no existen:
   ```bash
   npm install swagger-jsdoc swagger-ui-express
   npm install --save-dev @types/swagger-jsdoc @types/swagger-ui-express
   ```

---

## Verificación final

Después de generar los archivos, indicar al usuario que verifique:

```bash
# 1. Compilar sin errores
npx tsc --noEmit

# 2. Levantar servidor y abrir en browser
npm start
# Navegar a: http://localhost:5000/api-docs
```

Si el usuario reporta que un endpoint no aparece en Swagger UI, verificar:
- Que el path en `@swagger` coincide exactamente con el registrado en `src/modules/routes.ts`
- Que `swagger.schemas.ts` termina con `export {}`
- Que el patrón `apis[]` en `swaggerConfig.ts` incluye `swagger.schemas.ts`

---

## Referencias adicionales

Para casos complejos, leer:
- `references/ejemplos-avanzados.md` — endpoints con paginación, filtros, upload de archivos, responses con data tipada