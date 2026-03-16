---
name: gen-tests
description: >
  Genera automáticamente tests unitarios con Jest para el microservicio ms-seguridad
  (Node.js 22 + TypeScript + Express + TypeORM). Úsalo siempre que el usuario pida
  crear, generar o agregar tests/pruebas unitarias para middlewares, components,
  repositories o helpers del proyecto. También aplica cuando el usuario diga
  "cúbreme este archivo con tests", "genera los tests del módulo X", o cualquier
  variante de automatizar la generación de pruebas.
---

# Skill: Generador de Tests Unitarios — ms-seguridad

## Stack objetivo
- **Node.js**: 22.x  
- **TypeScript**: 5.x  
- **Test framework**: Jest 29 + ts-jest 29  
- **HTTP testing**: supertest 7  
- **ORM**: TypeORM 0.3.x  
- **Express**: 4.x  

---

## Reglas globales (aplicar siempre)

### 1. Clasificación del archivo
Antes de generar el test, identifica el tipo:

| Tipo | Patrón de ruta | Prioridad |
|---|---|---|
| `middleware` | `src/middlewares/*.ts` | 🔴 Alta |
| `helper` | `src/helpers/*.ts` | 🔴 Alta |
| `component` | `src/modules/**/component.ts` | 🔴 Alta |
| `repository` | `src/modules/**/repository.ts` | 🔴 Alta |
| `controller` | `src/modules/**/controller.ts` | ⚠️ Solo si orquesta lógica compleja |
| `validation` | `src/modules/**/validations.ts` | ⚠️ Solo si las reglas Joi son complejas |
| `routes` | `src/modules/**/routes.ts` | ❌ No generar |
| `entity` | `src/entities/*.ts` | ❌ No generar |

### 2. Ruta del archivo de test
Siempre respetar el espejo de la ruta fuente:
```
src/middlewares/tokenMdw.ts        → src/__tests__/middlewares/tokenMdw.test.ts
src/helpers/respEndpointHelper.ts  → src/__tests__/helpers/respEndpointHelper.test.ts
src/modules/seguridad/login/component.ts → src/__tests__/modules/seguridad/login/component.test.ts
```

### 3. Mocks obligatorios
Siempre mockear estas librerías si aparecen en el archivo fuente:

```typescript
jest.mock('@viamatica/mv3-lib-seg-accesos-sistema');
jest.mock('@viamatica/mv3-lib-seg-parametros');
jest.mock('@viamatica/mv3-lib-logs');
```

### 4. Mocks de TypeORM
```typescript
const mockEntityManager = {
  query: jest.fn(),
  findOne: jest.fn(),
  save: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};
```

### 5. Mocks de Request / Response
```typescript
const mockRequest = (overrides: Partial<Request> = {}) =>
  ({ headers: {}, body: {}, params: {}, query: {}, ...overrides } as unknown as Request);

const mockResponse = () => {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json  = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext: NextFunction = jest.fn();
```

### 6. Formato de respuesta del proyecto
Siempre validar contra `RespEndpointHelper`:
```typescript
expect(res.json).toHaveBeenCalledWith(
  expect.objectContaining({
    msj: expect.any(String),
    data: expect.anything(),
    publicKey: expect.any(String),
    publicKeyValido: expect.any(Boolean),
    tokenValido: expect.any(Boolean),
  })
);
```

### 7. Estructura base de todo test
```typescript
import { Request, Response, NextFunction } from 'express';
// imports del archivo bajo test...

jest.mock('@viamatica/...'); // mocks antes de cualquier import del módulo

describe('<NombreArchivo>', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('<función o método>', () => {
    it('debe <comportamiento esperado> cuando <condición>', async () => {
      // arrange
      // act
      // assert
    });
  });
});
```

---

## Casos obligatorios por tipo

### middleware
- ✅ Rechaza si no hay token / header faltante → HTTP 401
- ✅ Rechaza si el token es inválido → HTTP 401
- ✅ Continúa (llama `next()`) si el token es válido
- ✅ Setea correctamente `global.usuarioSistema` en el caso exitoso
- ✅ Maneja error si la librería externa lanza excepción

### helper (`respEndpointHelper`)
- ✅ `success()` retorna HTTP 200 con estructura correcta
- ✅ `fail()` retorna el código HTTP de error correcto
- ✅ `fail()` incluye `msj` con el mensaje de error

### component
- ✅ Caso exitoso — retorna la data esperada
- ✅ Error de validación de negocio
- ✅ Caso borde (lista vacía, valor nulo, ID inexistente)
- ✅ Propaga correctamente el error si el repository falla

### repository
- ✅ Query correcta — retorna estructura esperada
- ✅ Query sin resultados — retorna `[]` o `null`
- ✅ Error SQL — lanza o maneja la excepción correctamente
- ✅ Verifica que `entityManager.query` fue llamado con los parámetros correctos

### controller (solo si aplica)
- ✅ Llama al component correcto
- ✅ Retorna la respuesta usando `RespEndpointHelper`
- ✅ Maneja y transforma errores del component

---

## Flujo de generación paso a paso

1. **Leer** el archivo fuente completo
2. **Clasificar** según la tabla de tipos
3. **Identificar** todas las dependencias externas a mockear
4. **Mapear** la ruta de destino del test
5. **Generar** el archivo test con los casos obligatorios del tipo
6. **Escribir** el archivo en disco en la ruta correcta
7. **Reportar** en consola: casos generados, ruta del archivo, cobertura estimada

---

## Configuración de Jest (verificar que exista)

Si `jest.config.ts` no existe en la raíz, crearlo:

```typescript
import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: './src',
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleNameMapper: {
    '^@viamatica/(.*)$': '<rootDir>/../__mocks__/@viamatica/$1'
  },
  coverageDirectory: '../coverage',
  collectCoverageFrom: [
    'middlewares/**/*.ts',
    'modules/**/*.ts',
    'helpers/**/*.ts',
    '!**/*.d.ts'
  ]
};

export default config;
```

Si `package.json` no tiene los scripts de test, agregar:
```json
"test": "jest",
"test:watch": "jest --watch",
"test:coverage": "jest --coverage"
```

---

## Dependencias requeridas (Node 22 compatible)

Si no están instaladas, indicar al usuario que ejecute:
```bash
npm install --save-dev jest@29 ts-jest@29 @types/jest@29 supertest@7 @types/supertest@6
```

---

## Archivos mock de @viamatica (crear si no existen)

**`__mocks__/@viamatica/mv3-lib-seg-accesos-sistema.ts`**
```typescript
export const verificarToken     = jest.fn();
export const obtenerKeyConexion = jest.fn();
export const obtenerKeyCache    = jest.fn();
export const desencriptarDatos  = jest.fn();
export const registrarKey       = jest.fn();
```

**`__mocks__/@viamatica/mv3-lib-logs.ts`**
```typescript
export const elasticsearch = {
  accessLog: jest.fn(),
  errorLog:  jest.fn(),
};
```

**`__mocks__/@viamatica/mv3-lib-seg-parametros.ts`**
```typescript
export const obtenerParametro = jest.fn();
export const obtenerParametros = jest.fn();
```

> Los mocks van en la raíz del proyecto en `__mocks__/`, NO dentro de `src/`.

### ⚠️ CRÍTICO — tsconfig.json al crear __mocks__/

Cuando se crean archivos `.ts` en `__mocks__/` (fuera de `src/`), TypeScript cambia
el `rootDir` inferido de `src/` a `.` (raíz), lo que rompe la compilación:
el output pasa de `dist/` a `dist/src/`, rompiendo `npm start`.

**Después de crear `__mocks__/` por primera vez, verificar que `tsconfig.json` tenga:**

```json
"include": ["src/**/*.ts"],
"exclude": ["node_modules", "__mocks__", "src/__tests__"]
```

Si no están, agregarlos antes de compilar. Verificar con:

```bash
npx tsc && ls dist/server.js   # debe existir en dist/ directamente, no en dist/src/
```