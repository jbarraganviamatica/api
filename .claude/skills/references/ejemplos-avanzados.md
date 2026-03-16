# Ejemplos Avanzados — murano-swagger-doc

Referencia complementaria para casos que van más allá del CRUD básico.
Leer cuando el módulo tenga endpoints con paginación, filtros compuestos, responses con data tipada, o subrecursos.

---

## 1. Response con data tipada (no solo RespEndpoint genérico)

Cuando el equipo quiere ver la forma exacta del `data` en Swagger UI, extender el schema:

```typescript
/**
 * @swagger
 * components:
 *   schemas:
 *     UsuarioGetAllResponse:
 *       allOf:
 *         - $ref: '#/components/schemas/RespEndpoint'
 *         - type: object
 *           properties:
 *             data:
 *               type: object
 *               properties:
 *                 rows:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/UsuarioItem'
 *                 paginacion:
 *                   $ref: '#/components/schemas/Paginacion'
 *
 *     UsuarioItem:
 *       type: object
 *       properties:
 *         codUsuario:   { type: integer, example: 1      }
 *         nomUsuario:   { type: string,  example: "Juan" }
 *         correo:       { type: string,  format: email   }
 *         estado:       { type: string,  enum: [A, I]    }
 *         fecCreacion:  { type: string,  format: date-time }
 */
```

En el JSDoc de la ruta, referenciar el response tipado:
```typescript
/**
 * @swagger
 * /seg/usuario:
 *   get:
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioGetAllResponse'
 */
```

---

## 2. Endpoint con filtros compuestos (query params múltiples)

Cuando `getAllValidate` tiene varios filtros opcionales:

```typescript
/**
 * @swagger
 * /seg/usuario:
 *   get:
 *     summary: Obtener usuarios con filtros
 *     tags: [Usuario]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *       - in: query
 *         name: codEmpresa
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *       - in: query
 *         name: nomUsuario
 *         required: false
 *         schema:
 *           type: string
 *         description: Búsqueda parcial por nombre
 *       - in: query
 *         name: estado
 *         required: false
 *         schema:
 *           type: string
 *           enum: [A, I]
 *         description: "A = Activo, I = Inactivo"
 *       - in: query
 *         name: pagina
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limite
 *         required: false
 *         schema:
 *           type: integer
 *           default: 10
 *           maximum: 100
 */
```

---

## 3. Endpoint con path params (GET by code)

Cuando hay un endpoint tipo `/seg/usuario/:codEmpresa/:codUsuario`:

```typescript
/**
 * @swagger
 * /seg/usuario/{codEmpresa}/{codUsuario}:
 *   get:
 *     summary: Obtener usuario por código
 *     tags: [Usuario]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *       - in: path
 *         name: codEmpresa
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *       - in: path
 *         name: codUsuario
 *         required: true
 *         schema:
 *           type: integer
 *         example: 42
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.get('/:codEmpresa/:codUsuario', tokenMdw, conexionMdw, desencriptacionMdw, validate(getByCodUsuarioValidate), accessElasticMdw, controller.getByCod);
```

---

## 4. Endpoint de acción personalizada (no CRUD)

Para rutas tipo `/anular`, `/activar`, `/get-autocomplete`:

```typescript
/**
 * @swagger
 * /seg/usuario/anular/{codEmpresa}/{codUsuario}:
 *   put:
 *     summary: Anular usuario
 *     tags: [Usuario]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *       - in: path
 *         name: codEmpresa
 *         required: true
 *         schema: { type: integer }
 *       - in: path
 *         name: codUsuario
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.put('/anular/:codEmpresa/:codUsuario', tokenMdw, conexionMdw, desencriptacionMdw, validate(anularUsuarioValidate), accessElasticMdw, controller.anular);

/**
 * @swagger
 * /seg/usuario/get-autocomplete:
 *   get:
 *     summary: Autocompletar usuarios (búsqueda rápida)
 *     tags: [Usuario]
 *     parameters:
 *       - $ref: '#/components/parameters/codModulo'
 *       - $ref: '#/components/parameters/codOpcion'
 *       - in: query
 *         name: search
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 2
 *         description: Texto de búsqueda (mínimo 2 caracteres)
 *       - in: query
 *         name: codEmpresa
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 */
router.get('/get-autocomplete', tokenMdw, conexionMdw, desencriptacionMdw, validate(getAutocompleteUsuarioValidate), accessElasticMdw, controller.getAutocomplete);
```

---

## 5. Schema con objetos anidados

Cuando el body tiene sub-objetos o arrays de detalle:

```typescript
/**
 * @swagger
 * components:
 *   schemas:
 *     EmpresaInsertRequest:
 *       # Sync con: validations.ts → insertEmpresaValidate
 *       type: object
 *       required:
 *         - nomEmpresa
 *         - correo
 *         - direccion
 *       properties:
 *         nomEmpresa:
 *           type: string
 *           example: "Empresa Demo S.A."
 *         correo:
 *           type: string
 *           format: email
 *           example: "demo@empresa.com"
 *         direccion:
 *           type: object
 *           required: [calle, ciudad]
 *           properties:
 *             calle:    { type: string }
 *             ciudad:   { type: string }
 *             codPostal:{ type: string, nullable: true }
 *         perfiles:
 *           type: array
 *           items:
 *             type: object
 *             required: [codPerfil]
 *             properties:
 *               codPerfil:  { type: integer }
 *               esPrincipal:{ type: boolean, default: false }
 */
```

---

## 6. Endpoint de login / auth (sinTokenMdw)

Patrón especial para endpoints públicos que generan o renuevan el token:

```typescript
/**
 * @swagger
 * /seg/auth/login:
 *   post:
 *     summary: Autenticar usuario y obtener JWT
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login exitoso — data contiene el token JWT
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/RespEndpoint'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         token:
 *                           type: string
 *                           description: JWT para usar en Authorization header
 *                         tiempoVida:
 *                           type: integer
 *                           description: Segundos de validez del token
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *
 * components:
 *   schemas:
 *     LoginRequest:
 *       # Sync con: validations.ts → loginValidate
 *       type: object
 *       required: [usuario, password]
 *       properties:
 *         usuario:
 *           type: string
 *           example: "juan.perez"
 *         password:
 *           type: string
 *           format: password
 *           example: "••••••••"
 *         codEmpresa:
 *           type: integer
 *           example: 1
 */
```

---

## 7. Verificar prefix del router en routes.ts central

El path en `@swagger` debe incluir el prefijo registrado en `src/modules/routes.ts`.

Ejemplo: si en routes.ts central está:
```typescript
router.use('/seg/usuario', usuarioRouter);
```

Entonces el path en `@swagger` es `/seg/usuario` (no solo `/usuario`).

Para verificar el prefijo correcto:
```bash
grep -n "usuarioRouter\|use.*usuario" src/modules/routes.ts
```

---

## 8. Múltiples tags para un mismo endpoint

Cuando un endpoint es relevante para más de una categoría:

```typescript
/**
 * @swagger
 * /seg/usuario-perfil:
 *   get:
 *     tags:
 *       - Usuario
 *       - Perfil
 *     summary: Obtener perfiles asignados a un usuario
 */
```