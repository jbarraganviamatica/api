# Checklist de Refactorización — ms-seguridad

Usar en Fase 1 para refactorizaciones. Marcar cada punto antes de generar el plan.

---

## Lectura previa obligatoria

```bash
# Leer el archivo completo (nunca refactorizar desde memoria)
cat src/modules/<dominio>/<feature>/<archivo>.ts

# Ver qué otros archivos del mismo módulo existen
ls -la src/modules/<dominio>/<feature>/

# Ver la interface que implementa
grep "implements" src/modules/<dominio>/<feature>/<archivo>.ts
cat src/interfaces/<dominio>/<interface>.ts

# Buscar todos los callers
grep -r "from.*<feature>" src/ --include="*.ts" -n
grep -r "new <ClassName>" src/ --include="*.ts" -n
```

---

## Checklist SRP (Single Responsibility)

### En component.ts — debe SOLO orquestar lógica de negocio

```bash
# Detectar TypeORM directo (NO debe existir en component.ts)
grep -n "getRepository\|createQueryBuilder\|cnxConsulta\.\|cnxProceso\." \
  src/modules/<dominio>/<feature>/component.ts

# Detectar manipulación de req/res (NO debe existir)
grep -n "req\.\|res\.\|Response\|Request" \
  src/modules/<dominio>/<feature>/component.ts

# Detectar llamadas HTTP directas (deben ir en helpers)
grep -n "fetch\|axios\|http\." \
  src/modules/<dominio>/<feature>/component.ts
```

Señales de violación SRP en component.ts:
- [ ] Tiene queries TypeORM → mover a repository.ts
- [ ] Tiene más de 200 líneas → candidato a dividir
- [ ] Tiene más de 8 métodos → revisar si algunos son helpers
- [ ] Tiene lógica de formato/mapeo repetida → extraer a helper

### En repository.ts — debe SOLO hacer queries

```bash
# Detectar lógica de negocio (NO debe existir)
grep -n "if\|switch\|throw new Error\|mensajes\." \
  src/modules/<dominio>/<feature>/repository.ts
```

Señales de violación SRP en repository.ts:
- [ ] Tiene validaciones de negocio → mover a component.ts
- [ ] Tiene lanzamiento de errores de negocio → mover a component.ts
- [ ] Tiene cálculos o transformaciones → mover a component.ts

### En controller.ts — debe SOLO extraer params y llamar component

```bash
# Detectar lógica de negocio (NO debe existir)
grep -n "if\|switch\|filter\|map\|reduce\|find\b" \
  src/modules/<dominio>/<feature>/controller.ts

# Detectar queries directas (NO debe existir)
grep -n "cnxConsulta\|cnxProceso\|getRepository" \
  src/modules/<dominio>/<feature>/controller.ts
```

---

## Checklist de código duplicado

```bash
# Buscar métodos con nombre igual en el mismo dominio
for f in src/modules/<dominio>/*/component.ts; do
  echo "=== $f ==="; grep -n "async " "$f"
done

# Buscar queries similares en repositories del mismo dominio
grep -n "SELECT\|FROM\|WHERE\|JOIN" \
  src/modules/<dominio>/*/repository.ts
```

Regla: si un bloque de >5 líneas aparece en 2+ lugares → extraer a helper.

---

## Checklist de uso correcto de cnx

```bash
# Verificar que SELECT usa cnxConsulta
grep -n "cnxProceso.*find\|cnxProceso.*findOne\|cnxProceso.*query.*SELECT" \
  src/modules/<dominio>/<feature>/repository.ts

# Verificar que INSERT/UPDATE/DELETE usa cnxProceso
grep -n "cnxConsulta.*save\|cnxConsulta.*update\|cnxConsulta.*delete\|cnxConsulta.*insert" \
  src/modules/<dominio>/<feature>/repository.ts

# Verificar transacciones en operaciones multi-paso
grep -n "transaction\|cnxTran" \
  src/modules/<dominio>/<feature>/component.ts
```

---

## Checklist de tipado

```bash
# Detectar any sin comentario justificativo
grep -n ": any\b" src/modules/<dominio>/<feature>/*.ts | \
  grep -v "\/\/ "   # excluir líneas que tienen comentario

# Detectar retornos implícitos any
grep -n "async.*{$\|async.*=> {" src/modules/<dominio>/<feature>/*.ts
```

---

## Checklist de manejo de errores

```bash
# Detectar promesas sin await (posible floating promise)
grep -n "^\s*[a-zA-Z].*\(.*\);" \
  src/modules/<dominio>/<feature>/component.ts | \
  grep -v "await\|return\|const\|let\|var\|//"

# Verificar que existe try/catch en métodos async
grep -n "async\|try\|catch" \
  src/modules/<dominio>/<feature>/component.ts
```

---

## Checklist de interfaces

Antes de cambiar cualquier firma de método:

```bash
# Ver la interface implementada
grep -n "implements" src/modules/<dominio>/<feature>/component.ts
# luego leer esa interface

# Ver todos los que implementan la misma interface
grep -r "implements ComponentGenInterface\|implements RepositoryInterface\|implements ControllerInterface" \
  src/ --include="*.ts" -n
```

Si el cambio modifica la interface → es **breaking change** → riesgo Alto.

---

## Orden recomendado para refactors multi-archivo

Siempre de adentro hacia afuera:

```
1. Interfaces (si cambian)
2. Entities (si cambian)
3. Repository (capa más interna)
4. Component (depende de repository)
5. Controller (depende de component)
6. Routes (capa más externa)
7. Tests (actualizar specs)
8. Swagger (actualizar documentación)
```

Nunca empezar por routes o controller — los errores de compilación se propagan hacia abajo y confunden el diagnóstico.

---

## Plantilla de diagnóstico (incluir en el plan)

```markdown
## Diagnóstico

### Problemas encontrados
1. **[SRP]** `component.ts` línea 45: query TypeORM directa que debe ir en repository
2. **[DRY]** Método `mapearUsuario()` duplicado en component.ts y en helper X
3. **[Tipado]** 3 usos de `any` sin justificación (líneas 12, 67, 134)
4. **[cnx]** `cnxProceso` usado para SELECT en línea 89 (debe ser cnxConsulta)

### Problemas NO incluidos en este plan
- La validación en routes.ts tiene un campo faltante — se planifica en issue separado
- El repository tiene una query lenta — requiere análisis de query plan, fuera de alcance
```