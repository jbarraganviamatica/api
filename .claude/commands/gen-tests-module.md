# Generar tests para un módulo completo

Genera todos los tests unitarios para el módulo en: **$ARGUMENTS**

## Proceso obligatorio

Sigue estos pasos en orden, sin saltarte ninguno:

### Paso 1 — Escanear el módulo
Lista todos los archivos `.ts` dentro de la carpeta indicada en $ARGUMENTS.

### Paso 2 — Filtrar archivos a testear
Aplica esta clasificación a cada archivo encontrado:

| Archivo | Acción |
|---|---|
| `component.ts` | ✅ Generar test (prioridad alta) |
| `repository.ts` | ✅ Generar test (prioridad alta) |
| `controller.ts` | ⚠️ Generar solo si tiene lógica de orquestación compleja |
| `validations.ts` | ⚠️ Generar solo si tiene reglas Joi condicionales o complejas |
| `routes.ts` | ❌ Omitir |
| `*.entity.ts` | ❌ Omitir |

### Paso 3 — Verificar dependencias y configuración
Mismo proceso que gen-tests pasos 3, 4 y 5:
- Verificar `jest@29`, `ts-jest@29`, `@types/jest@29`, `supertest@7` en package.json
- Verificar/crear `jest.config.ts`
- Verificar/crear `__mocks__/@viamatica/` con los tres archivos mock

### Paso 4 — Generar en orden de dependencias
Siempre en este orden: `repository` → `component` → `controller`

Para cada archivo a testear, aplica el mismo proceso de gen-tests (pasos 6-8):

**Para repository.ts:**
- Mock de TypeORM EntityManager completo
- Casos: query exitosa, sin resultados, error SQL, verificar parámetros
- Verificar que `entityManager.query()` recibe los parámetros correctos

**Para component.ts:**
- Mock del repository importado
- Casos: éxito, error de negocio, casos borde, propagación de errores

**Para controller.ts (si aplica):**
- Mock del component importado
- Casos: llama component, retorna con RespEndpointHelper, maneja errores
- Validar formato: `{ msj, data, publicKey, publicKeyValido, tokenValido }`

### Paso 5 — Generar test de integración del módulo
Crea `src/__tests__/modules/<modulo>/index.integration.test.ts` usando supertest:

```typescript
import request from 'supertest';
import app from '../../../app'; // instancia Express exportada

jest.mock('@viamatica/mv3-lib-seg-accesos-sistema');
jest.mock('@viamatica/mv3-lib-logs');

describe('Integración — <NombreModulo>', () => {
  // flujo completo: request → middleware → controller → component → repository
  it('POST /<ruta> — debe retornar 400 si faltan parámetros requeridos');
  it('POST /<ruta> — debe retornar 200 con respuesta correcta en flujo exitoso');
  it('GET  /<ruta> — debe retornar 401 sin token válido');
});
```

> Nota: Si `app.ts` no exporta la instancia Express por separado de `server.ts`, indica al usuario que debe separar la instancia antes de correr los tests de integración.

### Paso 6 — Escribir todos los archivos en disco
Crea los directorios necesarios y escribe cada archivo test.

### Paso 7 — Reporte final en tabla
```
╔══════════════════════════════════════════════════════════════╗
║  RESUMEN — Tests generados para: <nombre-modulo>            ║
╠══════════════════════╦══════════════╦════════════════════════╣
║ Archivo              ║ Casos        ║ Ruta generada          ║
╠══════════════════════╬══════════════╬════════════════════════╣
║ repository.test.ts   ║ N casos      ║ src/__tests__/...      ║
║ component.test.ts    ║ N casos      ║ src/__tests__/...      ║
║ controller.test.ts   ║ N casos      ║ src/__tests__/...      ║
║ index.integration.ts ║ N casos      ║ src/__tests__/...      ║
╚══════════════════════╩══════════════╩════════════════════════╝

▶️  Ejecutar todos: npm test -- --testPathPattern=<nombre-modulo>
▶️  Ver cobertura:  npm run test:coverage
```