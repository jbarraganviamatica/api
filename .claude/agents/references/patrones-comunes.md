# Patrones Comunes — ms-seguridad

Patrones recurrentes detectados en el proyecto. Usar como referencia al planificar.

---

## Patrones de mejora frecuentes

### Patrón 1 — Query N+1 en component

**Síntoma**: el component llama al repository dentro de un loop.

```typescript
// ❌ Problema detectado
async getAll(conn, params) {
  const empresas = await this.repo.getAll(conn, params);
  for (const empresa of empresas) {
    empresa.usuarios = await this.repoUsuario.getByEmpresa(conn, empresa.codEmpresa);
  }
}
```

**Plan de mejora**:
- Paso 1: Mover el JOIN a la query del repository (un solo SELECT con JOIN)
- Paso 2: Actualizar la interfaz de retorno para incluir los datos relacionados
- Riesgo: Bajo si la interface de retorno es interna al módulo

---

### Patrón 2 — cnxProceso usado para lecturas

**Síntoma**: `cnxProceso` aparece en métodos `getAll` o `getBy`.

```typescript
// ❌ Problema detectado
async getAll(conn: CnxInterface) {
  return await conn.cnxProceso.find(SegUsuarioModel);  // Debe ser cnxConsulta
}
```

**Plan de corrección**:
- Cambio de una línea: `cnxProceso` → `cnxConsulta`
- Riesgo: Bajo (solo lectura, sin cambio de lógica)
- Verificación: el método sigue retornando los mismos datos

---

### Patrón 3 — Lógica de negocio en repository

**Síntoma**: `throw`, `if` con reglas de negocio, o mensajes de error en repository.ts.

```typescript
// ❌ Problema detectado en repository.ts
async getById(conn, cod) {
  const result = await conn.cnxConsulta.findOne(...);
  if (!result) throw new Error('Usuario no encontrado');  // negocio en repository
  return result;
}
```

**Plan de refactor**:
- Repository: retornar `null` o el resultado sin validar
- Component: validar el retorno y lanzar el error de negocio
- Riesgo: Medio — hay que verificar que el component maneje el null

---

### Patrón 4 — Método demasiado largo en component

**Síntoma**: método `insert` o `update` con más de 50 líneas.

**Plan de refactor**:
- Extraer validaciones de negocio a método privado `_validar<Accion>()`
- Extraer mapeo de datos a método privado `_mapear<Entidad>()`
- El método público queda como orquestador de 5-10 líneas
- Riesgo: Bajo — los métodos privados no afectan contratos externos

---

### Patrón 5 — Transacción faltante en operación multi-paso

**Síntoma**: component hace 2+ escrituras en `cnxProceso` sin `transaction()`.

```typescript
// ❌ Problema detectado
async insert(conn, data) {
  await this.repo.insertCabecera(conn, data);     // escritura 1
  await this.repo.insertDetalle(conn, data.items); // escritura 2 — sin transacción
}
```

**Plan de mejora**:
- Envolver ambas escrituras en `cnxProceso.transaction(async (cnxTran) => { ... })`
- Pasar `cnxTran` al repository en lugar de `conn`
- Riesgo: Medio — cambio de firma en los métodos de repository

---

## Patrones de nueva funcionalidad frecuentes

### Endpoint de autocomplete

Patrón estándar para búsqueda rápida:

```typescript
// routes.ts
router.get('/get-autocomplete', tokenMdw, conexionMdw, desencriptacionMdw,
  validate(getAutocomplete<Modulo>Validate), accessElasticMdw, controller.getAutocomplete);

// validations.ts
const getAutocomplete<Modulo>Validate = {
  query: Joi.object({
    codEmpresa: Joi.number().integer().required(),
    search: Joi.string().min(2).max(100).required(),
  })
};

// repository.ts — usar LIKE con cnxConsulta
async getAutocomplete(conn, params) {
  return await conn.cnxConsulta
    .getRepository(Seg<Modulo>Model)
    .createQueryBuilder('m')
    .where('m.codEmpresa = :codEmpresa', { codEmpresa: params.codEmpresa })
    .andWhere('m.nom<Modulo> LIKE :search', { search: `%${params.search}%` })
    .andWhere('m.estado = :estado', { estado: 'A' })
    .select(['m.cod<Modulo>', 'm.nom<Modulo>'])
    .limit(20)
    .getMany();
}
```

### Endpoint de anulación (soft delete)

Patrón estándar para anular sin eliminar físicamente:

```typescript
// Cambia estado de 'A' a 'I' en lugar de DELETE físico
async anular(conn, params) {
  await conn.cnxProceso.transaction(async (cnxTran) => {
    await this.repo.anular(
      { cnxConsulta: conn.cnxConsulta, cnxProceso: cnxTran },
      params
    );
  });
}

// repository.ts
async anular(conn, params) {
  await conn.cnxProceso
    .getRepository(Seg<Modulo>Model)
    .update(
      { cod<Modulo>: params.cod<Modulo>, codEmpresa: params.codEmpresa },
      { estado: 'I', usrModificacion: global.usuarioSistema.codUsuario }
    );
}
```

---

## Anti-patrones a señalar siempre en el plan

Si se detecta alguno de estos durante el análisis, incluirlo en el diagnóstico aunque no sea el objetivo principal del plan:

| Anti-patrón | Señal | Nota en el plan |
|-------------|-------|-----------------|
| `console.log` en producción | `grep -n "console.log"` | "Existe console.log en línea X — fuera del alcance de este plan" |
| Import sin usar | `grep -n "^import"` y verificar uso | "Imports sin usar detectados — fuera del alcance" |
| `any` sin comentario | `grep -n ": any"` sin `//` | Incluir en diagnóstico con líneas exactas |
| Magic numbers | `grep -n "[0-9]\{3,\}"` | Señalar si representan códigos de negocio |
| Hardcoded strings de mensajes | `grep -n '"[A-Z][a-z].*\."'` | Deben ir en `src/globals/mensajes.ts` |

---

## Comandos de diagnóstico rápido

```bash
# Health check completo de un módulo
echo "=== SRP component ===" && \
grep -n "cnxConsulta\|cnxProceso\|getRepository" src/modules/<d>/<f>/component.ts && \
echo "=== SRP controller ===" && \
grep -n "if\|switch\|\.filter\|\.map\|\.find\b" src/modules/<d>/<f>/controller.ts && \
echo "=== cnx usage ===" && \
grep -n "cnxProceso.*find\|cnxConsulta.*save\|cnxConsulta.*update" src/modules/<d>/<f>/repository.ts && \
echo "=== any sin comentario ===" && \
grep -n ": any\b" src/modules/<d>/<f>/*.ts | grep -v "// " && \
echo "=== console.log ===" && \
grep -rn "console.log" src/modules/<d>/<f>/

# Sustituir <d> por dominio y <f> por feature
```