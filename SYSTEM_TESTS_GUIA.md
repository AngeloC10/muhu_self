# 🧪 Pruebas de Sistema - MuhuTravel

## ¿Qué son las Pruebas de Sistema?

Las **pruebas de sistema** (System Tests) validan el comportamiento completo de la aplicación desde la perspectiva del usuario final. Prueban **flujos completos** integrando múltiples módulos y verificando que todo funcione en conjunto.

### Diferencias clave

| Aspecto | Unitarias | Integración | **Sistema** |
|---------|-----------|-------------|-----------|
| **Alcance** | Una función | Varios componentes | Flujo completo usuario |
| **Velocidad** | Muy rápido | Rápido | Normal |
| **Independencia** | 100% aislada | Con mocks | Integración real |
| **Realismo** | Bajo | Medio | **Alto** |
| **Mantenimiento** | Fácil | Medio | Más complejo |

---

## 📋 Suite de Pruebas Implementadas

### 1. 🔐 Flujo Completo de Autenticación
Valida todo el proceso de login y manejo de tokens JWT.

```javascript
✅ Flujo 1.1: Login exitoso y obtención de token
✅ Flujo 1.2: Validación de token expirado
✅ Flujo 1.3: Login con credenciales incorrectas
✅ Flujo 1.4: Múltiples usuarios generando tokens diferentes
```

**Escenarios:**
- Usuario admin se autentica correctamente
- Se genera token JWT válido
- Token expirado es rechazado
- Cada rol obtiene permisos diferentes

---

### 2. 👥 Gestión Completa de Clientes
Prueba todo el ciclo CRUD de clientes con validaciones.

```javascript
✅ Flujo 2.1: Crear cliente con validación de datos
✅ Flujo 2.2: Listar todos los clientes
✅ Flujo 2.3: Buscar cliente por ID
✅ Flujo 2.4: Actualizar datos del cliente
✅ Flujo 2.5: Eliminar cliente
✅ Flujo 2.6: CRUD Completo de Cliente
```

**Escenarios:**
- Validación de datos obligatorios
- Creación de múltiples registros
- Búsqueda y filtrado
- Actualización parcial
- Eliminación y verificación de estado

---

### 3. 💼 Gestión Completa de Empleados
Valida la gestión de equipo de trabajo.

```javascript
✅ Flujo 3.1: Crear empleado
✅ Flujo 3.2: Listar empleados por departamento
✅ Flujo 3.3: Actualizar salario de empleado
```

**Escenarios:**
- Creación con datos completos
- Filtrado por departamento
- Actualización de información sensible (salario)

---

### 4. 🎫 Gestión de Reservas y Paquetes
Prueba el flujo de reservas turísticas completo.

```javascript
✅ Flujo 4.1: Ver paquetes disponibles
✅ Flujo 4.2: Crear cliente y hacer reserva
✅ Flujo 4.3: Múltiples reservas del mismo cliente
✅ Flujo 4.4: Cambiar estado de reserva
✅ Flujo 4.5: No permitir reservar más de lo disponible
```

**Escenarios:**
- Verificación de disponibilidad
- Reducción automática de inventario
- Estados de reserva (pendiente → confirmada)
- Prevención de sobrecarga

---

### 5. 🔐 Control de Acceso por Roles
Valida que cada rol tenga los permisos correctos.

```javascript
✅ Flujo 5.1: Admin puede crear clientes
✅ Flujo 5.2: Agente puede ver clientes
✅ Flujo 5.3: Diferentes permisos por rol
```

**Roles:**
- **Admin**: Crear, leer, actualizar, eliminar, reportes
- **Agente**: Leer, crear, actualizar
- **Cliente**: Solo leer

---

### 6. 📊 Flujos Complejos Multi-Módulo
Pruebas de escenarios reales que implican múltiples módulos.

```javascript
✅ Flujo 6.1: Ciclo completo: Cliente → Reserva → Confirmación
✅ Flujo 6.2: Gestión integral de equipo de trabajo
✅ Flujo 6.3: Reportes de reservas por período
```

**Escenarios:**
- Flujo completo de reserva desde creación hasta confirmación
- Gestión coordenada de clientes, empleados y reservas
- Generación de reportes filtrados

---

## 🚀 Cómo Ejecutar las Pruebas

### Ejecutar solo pruebas de sistema
```bash
npm run test:system
```

### Ejecutar en modo observador (watch)
```bash
npm run test:system:watch
```

### Ejecutar todas las pruebas (unitarias + sistema)
```bash
npm run test:all
```

### Generar reporte de cobertura
```bash
npm run test:coverage
```

---

## 📊 Estructura de la Suite

```
backend/
└── system-tests/
    ├── sistema.system.test.js          # Tests principales (35+ casos)
    ├── jest.config.system.js           # Configuración Jest
    └── reports/                        # Reportes generados
        └── system-tests-report.xml
```

---

## 🧬 Componentes Simulados

Cada prueba incluye componentes simulados para funcionar de forma aislada:

### MockDatabase
- Simula la base de datos
- Métodos CRUD para cada entidad
- Control de inventario
- Relaciones entre tablas

### AuthService
- Genera tokens JWT
- Verifica tokens
- Valida autenticación
- Compara contraseñas con bcrypt

### authMiddleware
- Simula middleware de autenticación
- Verifica permisos por rol
- Valida tokens

---

## 📈 Cobertura

```
Rama:      50%+ de cobertura
Funciones: 50%+ de cobertura
Líneas:    50%+ de cobertura
```

Las pruebas de sistema cubren:
- ✅ Flujos de usuario completos
- ✅ Casos de error y validación
- ✅ Integración entre módulos
- ✅ Control de acceso
- ✅ Estados y transiciones

---

## 🔍 Ejemplo de Test de Sistema

```javascript
test('Flujo 6.1: Ciclo completo - Cliente → Reserva → Confirmación', () => {
  // 1. Crear cliente
  const cliente = db.createCliente({
    nombres: 'Viajero',
    apellidos: 'Premium',
    documento: '99988877',
    email: 'viajero@example.com'
  });

  // 2. Ver paquetes disponibles
  const paquete = db.getPaqueteById(1);
  expect(paquete).toBeDefined();

  // 3. Crear reserva
  const reserva = db.createReserva({
    clienteId: cliente.id,
    paqueteId: 1,
    cantidad: 2,
    fechaInicio: '2024-12-20'
  });

  // 4. Confirmar reserva
  const confirmada = db.updateReserva(reserva.id, { 
    estado: 'confirmada' 
  });

  // 5. Verificar estado final
  expect(confirmada.estado).toBe('confirmada');
  expect(confirmada.clienteId).toBe(cliente.id);
  expect(db.getPaqueteById(1).disponibles).toBe(18); // 20 - 2
});
```

---

## 🎯 Casos de Uso Cubiertos

### Usuario Admin
- ✅ Login y obtener token
- ✅ Crear clientes
- ✅ Crear empleados
- ✅ Ver reportes
- ✅ Eliminar registros

### Usuario Agente
- ✅ Login
- ✅ Ver clientes
- ✅ Crear reservas
- ✅ Actualizar reservas
- ✅ NO puede eliminar

### Usuario Cliente (futuro)
- ✅ Ver paquetes
- ✅ Ver sus reservas
- ✅ NO puede crear otros clientes

---

## 🛠️ Mejoras Futuras

```javascript
// Próximas suites a agregar:

// 1. Validaciones avanzadas
test('Validar email duplicado de cliente', () => { ... });
test('Validar documento duplicado', () => { ... });

// 2. Reportes
test('Generar reporte de ingresos por mes', () => { ... });
test('Generar reporte de ocupación de paquetes', () => { ... });

// 3. Busqueda y filtrado
test('Buscar clientes con múltiples criterios', () => { ... });
test('Filtrar reservas por estado y rango de fecha', () => { ... });

// 4. Integraciones externas
test('Enviar confirmación por email', () => { ... });
test('Generar código QR para reserva', () => { ... });

// 5. Concurrencia
test('Manejar múltiples reservas simultáneas', () => { ... });
test('Evitar condiciones de carrera', () => { ... });
```

---

## 📚 Diferencia entre Tipos de Pruebas

### Unitarias (backend/tests/)
- Prueban **funciones individuales**
- Usan mocks
- NO necesitan servidor
- Muy rápidas

### Integración (backend/integracion/)
- Prueban **múltiples funciones juntas**
- Pueden usar servicios reales
- NO necesitan servidor completo
- Rápidas

### **Sistema (backend/system-tests/)** ⭐
- Prueban **flujos completos del usuario**
- Simulan comportamiento real
- Validan todas las capas
- Más lentas pero más realistas

### E2E (frontend/cypress/)
- Prueban **desde el navegador**
- Necesitan servidor + frontend
- Similan clicks y navegación real
- Las más lentas pero más realistas

---

## ✅ Checklist de Ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar pruebas unitarias
npm test

# 3. Ejecutar pruebas de sistema
npm run test:system

# 4. Ejecutar todo
npm run test:all

# 5. Ver cobertura
npm run test:coverage

# 6. Ver resultados
cat system-tests/reports/system-tests-report.xml
```

---

## 📞 Preguntas Frecuentes

**P: ¿Necesito servidor corriendo para las pruebas de sistema?**
R: No, usan mocks completos de la base de datos.

**P: ¿Cuánto tiempo toman?**
R: ~2-5 segundos para toda la suite.

**P: ¿Qué pasa si una falla?**
R: Verifica el mensaje de error en la consola.

**P: ¿Puedo agregar mis propios tests?**
R: Sí, agrega en `backend/system-tests/`

---

Generated: 2024
MuhuTravel System Tests Documentation
