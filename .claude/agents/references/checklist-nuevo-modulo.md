# Checklist de Nuevo Módulo — ms-seguridad

Usar en Fase 1 cuando el tipo de solicitud es Nueva funcionalidad.

---

## Lectura previa obligatoria

```bash
# 1. Ver qué dominios ya existen
ls src/modules/

# 2. Identificar módulo similar como referencia
ls src/modules/<dominio-similar>/

# 3. Ver las entidades disponibles
ls src/entities/ | grep -i <keyword>

# 4. Ver interfaces disponibles
ls src/interfaces/

# 5. Ver cómo están registradas las rutas
cat src/modules/routes.ts

# 6. Ver globals disponibles
cat src/globals/mensajes.ts | head -50
cat src/globals/environment.ts
```

---

## Checklist de decisiones previas al plan

### Entidad

- [ ] ¿Existe ya una entidad para este módulo en `src/entities/`?
  - Si existe → reusarla, no crear duplicado
  - Si no existe → crear `seg<Opcion>Model.ts` con el generador de TypeORM
- [ ] ¿La entidad requiere relaciones con otras entidades existentes?
- [ ] ¿Requiere migración de BD o la tabla ya existe?

```bash
# Buscar entidad existente
ls src/entities/ | grep -i <nombre>
cat src/entities/seg<Opcion>Model.ts
```

### Interfaces

- [ ] ¿Existe interfaz para este dominio en `src/interfaces/`?
  - Si existe → agregar las nuevas interfaces al archivo existente
  - Si no existe → crear `<mod><opcion>.interface.ts`
- [ ] ¿Los tipos de los parámetros reutilizan interfaces existentes?

```bash
ls src/interfaces/<dominio>/
```

### Rutas

- [ ] ¿Ya existe un router para este dominio en `src/modules/routes.ts`?
- [ ] ¿El prefijo de ruta sigue el patrón `/seg/<opcion>`?
- [ ] ¿Algún endpoint no requiere token (`sinTokenMdw`)?

```bash
grep -n "use\|router\|Router" src/modules/routes.ts
```

### Validaciones

- [ ] ¿Se reusan validaciones de otro módulo o todo es nuevo?
- [ ] ¿Hay campos con `valid()` que deban mapearse a un enum?

---

## Estructura de archivos a crear

```
src/modules/<dominio>/<feature>/
├── validations.ts
├── repository.ts
├── component.ts
├── controller.ts
├── routes.ts
└── swagger.schemas.ts        ← documentación Swagger

src/interfaces/<dominio>/
└── <mod><feature>.interface.ts

src/entities/                 ← solo si la tabla/entidad es nueva
└── seg<Feature>Model.ts

src/enum/                     ← solo si hay valores enumerados
└── seg<Feature>Enum.ts
```

---

## Convenciones de nombres a verificar

| Elemento | Patrón correcto | Ejemplo |
|----------|----------------|---------|
| Clase entidad | `Seg<Opcion>Model` | `SegPerfilModel` |
| Archivo entidad | `seg<Opcion>Model.ts` | `segPerfilModel.ts` |
| Interfaz | `<Mod><Opcion><Accion>Interface` | `SegPerfilGetAllInterface` |
| Archivo interfaz | `<mod><opcion>.interface.ts` | `segPerfil.interface.ts` |
| Validación | `<accion><Opcion>Validate` | `getAllPerfilValidate` |
| Enum clase | `Seg<Opcion>Enum` | `SegEstadoEnum` |
| Archivo enum | `seg<Opcion>Enum.ts` | `segEstadoEnum.ts` |
| Path endpoint | kebab-case infinitivo | `/get-autocomplete` |

---

## Módulo de referencia — leer antes de planificar

Leer un módulo similar completo para copiar el patrón exacto:

```bash
# Si es un CRUD estándar, leer un módulo CRUD existente
cat src/modules/<dominio-similar>/<feature>/routes.ts
cat src/modules/<dominio-similar>/<feature>/controller.ts
cat src/modules/<dominio-similar>/<feature>/component.ts
cat src/modules/<dominio-similar>/<feature>/repository.ts
cat src/modules/<dominio-similar>/<feature>/validations.ts
```

Identificar del módulo de referencia:
- Cómo se usa `req.conn.cnxConsulta` vs `req.conn.cnxProceso`
- Cómo se llama a `RespEndpointHelper.success()` y `.fail()`
- Cómo se tipan los parámetros del componente
- Qué globals se usan (`global.usuarioSistema.codEmpresa`, etc.)

---

## Plantilla de sección "Archivos a crear" para el plan

```markdown
## Archivos que se crearán

| Archivo | Basado en | Notas |
|---------|-----------|-------|
| `src/interfaces/seguridad/segPerfil.interface.ts` | Nuevo | Interfaces GetAll, Insert, Update, Delete |
| `src/modules/seguridad/perfil/validations.ts` | `src/modules/seguridad/usuario/validations.ts` | Adaptar campos |
| `src/modules/seguridad/perfil/repository.ts` | `src/modules/seguridad/usuario/repository.ts` | Queries sobre SegPerfilModel |
| `src/modules/seguridad/perfil/component.ts` | `src/modules/seguridad/usuario/component.ts` | Lógica de negocio de perfiles |
| `src/modules/seguridad/perfil/controller.ts` | `src/modules/seguridad/usuario/controller.ts` | Extracción de params |
| `src/modules/seguridad/perfil/routes.ts` | `src/modules/seguridad/usuario/routes.ts` | Prefijo: /seg/perfil |
| `src/modules/seguridad/perfil/swagger.schemas.ts` | Nuevo | Schemas Swagger del módulo |

## Archivos que se modificarán

| Archivo | Cambio | Riesgo |
|---------|--------|--------|
| `src/modules/routes.ts` | Registrar router de perfil | Bajo |

## Archivos que NO se tocan
- `src/entities/segUsuarioModel.ts` — la entidad de perfil es independiente
- `src/middlewares/*.ts` — sin cambios en middlewares
```

---

## Verificación de compilación al final

```bash
# Debe compilar sin errores
npx tsc --noEmit

# Verificar que la ruta nueva aparece
curl -s http://localhost:5000/api-docs.json | \
  grep -o '"/seg/<feature>[^"]*"' | sort -u
```