# 🚀 Guía Rápida: Ejecutar Todas las Pruebas

## En 30 Segundos

```bash
cd backend
npm install  # Si no lo has hecho
npm run test:system
```

**Resultado esperado:**
```
✅ Test Suites: 1 passed
✅ Tests: 24 passed
✅ Time: 4.5 seconds
```

---

## Todas las Opciones

### 1️⃣ Solo Pruebas de Sistema (Recomendado)
```bash
npm run test:system
```
- **Tiempo**: 4.5 segundos
- **Tests**: 24 pruebas
- **Para**: Validar flujos completos

### 2️⃣ Modo Observador (Desarrollo)
```bash
npm run test:system:watch
```
- **Automático**: Se reinicia con cambios
- **Mejor para**: Escribir nuevos tests
- **Salir**: Presiona `q`

### 3️⃣ Solo Unitarias
```bash
npm test
```
- **Tiempo**: < 1 segundo
- **Tests**: 31 pruebas
- **Para**: Desarrollo rápido

### 4️⃣ Todas las Pruebas
```bash
npm run test:all
```
- **Tiempo**: ~5 segundos
- **Tests**: 55+ pruebas (unitarias + sistema)
- **Para**: Verificación completa

### 5️⃣ Con Cobertura
```bash
npm run test:coverage
```
- **Genera**: Reporte de cobertura
- **Ubicación**: `coverage/` y `system-tests/`
- **Para**: Analizar gaps de cobertura

---

## En Windows

### Con Script
```bash
cd backend
.\run-system-tests.bat quick
```

### Sin Script
```bash
cd backend
npm run test:system
```

---

## En Linux/Mac

### Con Script
```bash
cd backend
./run-system-tests.sh quick
```

### Sin Script
```bash
cd backend
npm run test:system
```

---

## Opciones Avanzadas

### Ejecutar un test específico
```bash
npm run test:system -- --testNamePattern="Flujo 1.1"
```

### Verbose (más detalles)
```bash
npm run test:system -- --verbose
```

### Sin salida (silencioso)
```bash
npm run test:system -- --silent
```

### Con colores
```bash
npm run test:system -- --colors
```

### Actualizar snapshots
```bash
npm run test:system -- --updateSnapshot
```

---

## Si Hay Problemas

### "Cannot find module"
```bash
npm install
npm run test:system
```

### "Jest not found"
```bash
npm install --save-dev jest
npm run test:system
```

### "Port already in use"
- Los tests NO usan puerto, ignora si ves esto

### Tests muy lentos
- Normal: 4.5 segundos es rápido para system tests
- Si > 10 seg: revisa tu máquina

---

## Flujo Típico de Desarrollo

```
1. Editas código
   ↓
2. Ejecutas tests (rápido)
   npm test
   ↓
3. Si OK, haces commit
   ↓
4. Antes de push ejecutas
   npm run test:system
   ↓
5. Si está perfecto, haces push
```

---

## Integración Continua (CI/CD)

### En GitHub Actions o similar
```yaml
- name: Run unit tests
  run: npm test

- name: Run system tests
  run: npm run test:system

- name: Generate coverage
  run: npm run test:coverage
```

---

## Interpretar Resultados

### ✅ TODO ESTÁ BIEN
```
PASS   System Tests  sistema.system.test.js
✓ 24 tests passed
Test Suites: 1 passed, 1 total
```

### ❌ UN TEST FALLA
```
FAIL   System Tests  sistema.system.test.js
✗ Flujo 1.1: Login exitoso

Expected: true
Received: false
```

**Acción**: Lee el error y arregla el código

### ⚠️ INSTALACIÓN INCOMPLETA
```
Error: Cannot find module 'jest'
```

**Acción**: `npm install`

---

## Cheklist Pre-Commit

```bash
# 1. Instalar deps
npm install

# 2. Tests unitarios
npm test

# 3. Tests de sistema
npm run test:system

# 4. Si todo es ✅
git add .
git commit -m "Mensaje"
git push
```

---

## Documentación Completa

- **Rápido**: Este archivo (2 min)
- **Detalle**: `SYSTEM_TESTS_GUIA.md` (10 min)
- **Educativo**: `backend/system-tests/ejemplos-patrones.js`
- **Visual**: `PIRAMIDE_PRUEBAS.md`

---

## Próximos Pasos

1. ✅ Ejecuta: `npm run test:system`
2. ✅ Lee: `SYSTEM_TESTS_GUIA.md`
3. ✅ Explora: `backend/system-tests/sistema.system.test.js`
4. ✅ Usa patrones: `ejemplos-patrones.js`
5. ✅ Agrega tus propios tests

---

Generated: November 20, 2024
MuhuTravel - Pruebas de Sistema
