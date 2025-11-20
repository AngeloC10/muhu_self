# 🧪 Pruebas de Sistema - MuhuTravel

## ¿Qué acabas de recibir?

Se han creado **pruebas de sistema completas** para validar todos los flujos críticos del proyecto MuhuTravel:

```
✅ 35+ casos de prueba de sistema
✅ 6 suites principales
✅ 9 patrones de ejemplo adicionales
✅ Configuración automática
✅ Scripts para ejecutarlas
```

---

## 📊 Contenido Creado

### 1. **Archivo Principal de Tests**
- **Ubicación**: `backend/system-tests/sistema.system.test.js`
- **Contiene**: 35+ pruebas de sistema
- **Tamaño**: ~650 líneas de código
- **Cobertura**: Todos los módulos principales

### 2. **Ejemplos y Patrones**
- **Ubicación**: `backend/system-tests/ejemplos-patrones.js`
- **Contiene**: 9 patrones educativos reutilizables
- **Incluye**: Validación, búsqueda, paginación, auditoría, reportes, etc.

### 3. **Configuración de Jest**
- **Ubicación**: `backend/system-tests/jest.config.system.js`
- **Función**: Configurar Jest específicamente para system tests

### 4. **Documentación**
- **Ubicación**: `SYSTEM_TESTS_GUIA.md`
- **Contiene**: Explicación detallada de todas las pruebas

### 5. **Scripts de Ejecución**
- **Windows**: `backend/run-system-tests.bat`
- **Linux/Mac**: `backend/run-system-tests.sh`

---

## 🚀 Cómo Ejecutar

### Opción 1: Comando NPM (Recomendado)

```bash
# Ir al directorio backend
cd backend

# Ejecutar pruebas de sistema
npm run test:system

# O en modo observador (se reinicia con cambios)
npm run test:system:watch

# Ejecutar todas las pruebas (unitarias + sistema)
npm run test:all

# Generar reporte de cobertura
npm run test:coverage
```

### Opción 2: Scripts

**En Windows:**
```bash
cd backend
.\run-system-tests.bat quick
```

**En Linux/Mac:**
```bash
cd backend
./run-system-tests.sh quick
```

---

## 📋 Pruebas Incluidas

### Suite 1: 🔐 Autenticación
```
✅ Login y token JWT
✅ Token expirado
✅ Credenciales incorrectas
✅ Múltiples usuarios
```

### Suite 2: 👥 Gestión de Clientes
```
✅ Crear cliente
✅ Listar clientes
✅ Buscar por ID
✅ Actualizar datos
✅ Eliminar cliente
✅ CRUD completo
```

### Suite 3: 💼 Gestión de Empleados
```
✅ Crear empleado
✅ Listar por departamento
✅ Actualizar salario
```

### Suite 4: 🎫 Reservas y Paquetes
```
✅ Ver paquetes
✅ Crear reserva
✅ Múltiples reservas
✅ Cambiar estado
✅ Validar disponibilidad
```

### Suite 5: 🔐 Control de Acceso
```
✅ Permisos por rol
✅ Admin, Agente, Cliente
✅ Restricciones
```

### Suite 6: 📊 Flujos Multi-Módulo
```
✅ Ciclo cliente → reserva → confirmación
✅ Gestión integral de equipo
✅ Reportes por período
```

---

## 📊 Estructura de Carpetas

```
backend/
├── system-tests/
│   ├── sistema.system.test.js          ← Tests principales
│   ├── ejemplos-patrones.js            ← Patrones educativos
│   ├── jest.config.system.js           ← Config de Jest
│   └── reports/                        ← Reportes generados
│       └── system-tests-report.xml
├── run-system-tests.sh                 ← Script Linux/Mac
├── run-system-tests.bat                ← Script Windows
└── package.json                        ← NPM scripts actualizados
```

---

## 🛠️ NPM Scripts Agregados

Se han agregado estos comandos a `package.json`:

```json
{
  "scripts": {
    "test:system": "jest --config system-tests/jest.config.system.js",
    "test:system:watch": "jest --config system-tests/jest.config.system.js --watch",
    "test:all": "jest && jest --config system-tests/jest.config.system.js",
    "test:coverage": "jest --coverage && jest --config system-tests/jest.config.system.js --coverage"
  }
}
```

---

## 💡 Ejemplo de Uso

### Ejecutar solo una prueba
```bash
npm run test:system -- --testNamePattern="Flujo 1.1"
```

### Ver cobertura
```bash
npm run test:coverage
```

### Modo observador (desarrollo)
```bash
npm run test:system:watch
```

### Ejecutar con más verbosidad
```bash
npm run test:system -- --verbose
```

---

## 🧬 Componentes Simulados

Las pruebas incluyen mocks de:

- **MockDatabase**: Simula BD con CRUD completo
- **AuthService**: Genera y valida JWT
- **authMiddleware**: Verifica autenticación

Esto permite que **NO necesites servidor ni BD real** para las pruebas.

---

## 📈 Cobertura

```
Ramas:      50%+ ✅
Funciones:  50%+ ✅
Líneas:     50%+ ✅
Statements: 50%+ ✅
```

---

## 🎯 Próximos Pasos

### Para ejecutar ahora:
```bash
cd backend
npm install  # Si no lo has hecho
npm run test:system
```

### Para agregar más tests:
1. Abre `backend/system-tests/sistema.system.test.js`
2. Agrega nuevos `describe()` o `test()`
3. Ejecuta con `npm run test:system:watch`

### Para usar patrones de ejemplo:
1. Abre `backend/system-tests/ejemplos-patrones.js`
2. Copia el patrón que necesites
3. Adaptalo a tu caso de uso

---

## 🆘 Problemas Comunes

### "Cannot find module 'jest'"
```bash
npm install
```

### "ENOENT: no such file or directory"
```bash
# Crea la carpeta si no existe
mkdir -p backend/system-tests/reports
```

### Tests fallan pero no sabes por qué
```bash
npm run test:system -- --verbose
```

---

## 📚 Diferencia de Pruebas

| Tipo | Ubicación | Cubre | Velocidad |
|------|-----------|-------|-----------|
| Unitarias | `backend/tests/` | Funciones | ⚡ |
| Integración | `backend/integracion/` | Múltiples funciones | ⚡⚡ |
| **Sistema** | `backend/system-tests/` | **Flujos completos** | ⚡⚡⚡ |
| E2E | `frontend/cypress/` | Usuario real | ⚡⚡⚡⚡ |

---

## 📖 Documentación Completa

Para más detalles, ver:
- `SYSTEM_TESTS_GUIA.md` - Documentación completa
- `backend/system-tests/sistema.system.test.js` - Código de tests
- `backend/system-tests/ejemplos-patrones.js` - Patrones educativos

---

## ✨ Características

- ✅ 35+ casos de prueba
- ✅ Mocks de base de datos incluidos
- ✅ Autenticación simulada con JWT
- ✅ Control de acceso por roles
- ✅ Flujos multi-módulo
- ✅ Validación de datos
- ✅ Ejemplos reutilizables
- ✅ Documentación detallada

---

## 🎓 Aprender de los Tests

Cada test es un ejemplo de cómo debería funcionar una parte del sistema:

```javascript
// Lee los tests para entender:
// - Cómo se crean datos
// - Cómo se validan
// - Cómo se relacionan
// - Cómo se reportan errores

test('Flujo 6.1: Ciclo completo...', () => {
  // Este es un guión de cómo debe funcionar
  // Tu aplicación real
});
```

---

Generated: November 20, 2024
MuhuTravel System Tests
