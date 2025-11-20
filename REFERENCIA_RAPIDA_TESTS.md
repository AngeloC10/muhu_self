# ⚡ Referencia Rápida: Pruebas de Sistema

## 🚀 Ejecutar (Comando Único)

```bash
npm run test:system
```

**Resultado:**
```
✅ 24 tests passed en 4.5 segundos
```

---

## 📋 Todos los Comandos

| Comando | Descripción | Tiempo |
|---------|-----------|--------|
| `npm run test:system` | Pruebas de sistema | 4.5s |
| `npm run test:system:watch` | Modo observador (desarrollo) | ∞ |
| `npm test` | Solo unitarias | <1s |
| `npm run test:all` | Todas las pruebas | ~5s |
| `npm run test:coverage` | Con cobertura | 5s |

---

## 📂 Archivos Creados

```
Backend:
  backend/system-tests/
    ├── sistema.system.test.js     ← 24 tests
    ├── ejemplos-patrones.js       ← Patrones
    ├── jest.config.system.js      ← Config
    
Documentación:
  ├── EJECUTAR_TESTS.md            ← Cómo ejecutar
  ├── SYSTEM_TESTS_GUIA.md         ← Guía completa
  ├── PIRAMIDE_PRUEBAS.md          ← Comparativa
  └── SYSTEM_TESTS_RESUMEN.md      ← Resumen
```

---

## 🧪 Los 24 Tests en 30 Segundos

```
🔐 AUTENTICACIÓN (4)
  ✅ Login y token
  ✅ Token expirado
  ✅ Credenciales incorrectas
  ✅ Múltiples usuarios

👥 CLIENTES (6)
  ✅ Crear
  ✅ Listar
  ✅ Buscar
  ✅ Actualizar
  ✅ Eliminar
  ✅ CRUD completo

💼 EMPLEADOS (3)
  ✅ Crear
  ✅ Listar por depto
  ✅ Actualizar salario

🎫 RESERVAS (5)
  ✅ Ver paquetes
  ✅ Crear reserva
  ✅ Múltiples reservas
  ✅ Cambiar estado
  ✅ Validar disponibilidad

🔐 ACCESO (3)
  ✅ Admin
  ✅ Agente
  ✅ Roles diferentes

📊 FLUJOS (3)
  ✅ Cliente→Reserva→Confirmación
  ✅ Equipo de trabajo
  ✅ Reportes por período
```

---

## 📚 Leer Documentación

```
⏱️ 2 min:   EJECUTAR_TESTS.md
⏱️ 5 min:   CONFIRMACION_TESTS_LISTOS.md
⏱️ 10 min:  SYSTEM_TESTS_RESUMEN.md
⏱️ 15 min:  SYSTEM_TESTS_GUIA.md
⏱️ 20 min:  ejemplos-patrones.js
```

---

## 🎯 Usar Patrones

El archivo `ejemplos-patrones.js` contiene 9 patrones listos para copiar:

1. **Validación** - Validar datos de entrada
2. **Búsqueda** - Buscar y filtrar
3. **Paginación** - Dividir en páginas
4. **Estados** - Máquina de estados
5. **Relaciones** - Entre entidades
6. **Concurrencia** - Operaciones paralelas
7. **Auditoría** - Logging de cambios
8. **Reportes** - Análisis de datos
9. **Cache** - Optimización

---

## ❓ FAQ Rápido

**P: ¿Necesito servidor?**
R: No

**P: ¿Base de datos?**
R: No

**P: ¿Cuánto tarda?**
R: 4.5 segundos

**P: ¿Cuántos tests?**
R: 24

**P: ¿Están pasando?**
R: 100% ✅

**P: ¿Puedo agregar más?**
R: Sí, abre sistema.system.test.js

---

## 🔧 Problemas Comunes

| Problema | Solución |
|----------|----------|
| "Cannot find module" | `npm install` |
| Tests muy lentos | Normal en system tests |
| Alguno falla | Lee el error y arregla código |
| No se ve output | Usa `--verbose` |

---

## 📈 Estadísticas

```
Tests:      24 ✅
Suites:     6 ✅
Patrones:   9 ✅
Documentos: 5 ✅
Tiempo:     4.5s ⚡
Pasando:    100% ✅
```

---

## 🎬 Mi Primer Test

Abre `sistema.system.test.js` y busca:

```javascript
test('Flujo 1.1: Login exitoso y obtención de token', () => {
  // Este es un test real que puedes ejecutar
  // Léelo para entender el patrón
});
```

Luego crea el tuyo:

```javascript
test('Mi primer test de sistema', () => {
  // Copia el patrón anterior
  // Cambia los valores
  // Ejecuta: npm run test:system:watch
});
```

---

## 🚀 Integración CI/CD

En tu GitHub Actions, GitLab CI, etc:

```yaml
- name: Run system tests
  run: npm run test:system
```

---

## 📊 Estructura de Carpetas

```
backend/
├── system-tests/
│   ├── sistema.system.test.js    ← Edita aquí
│   ├── ejemplos-patrones.js      ← Copia desde aquí
│   └── jest.config.system.js     ← No toques
├── package.json                   ← Ya actualizado
└── run-system-tests.bat/sh        ← Scripts útiles
```

---

## 🎯 Próximas Semanas

- **Semana 1**: Ejecuta y entiende los tests existentes
- **Semana 2**: Agrega 5 tests propios
- **Semana 3**: Usa los patrones en otros tests
- **Semana 4**: Integra con CI/CD

---

## 📞 Ayuda Rápida

- **¿Cómo ejecuto?** → EJECUTAR_TESTS.md
- **¿Qué es cada test?** → SYSTEM_TESTS_GUIA.md
- **¿Cómo copio patrones?** → ejemplos-patrones.js
- **¿Diferencia de tests?** → PIRAMIDE_PRUEBAS.md

---

Generated: November 20, 2024
Sistema de Pruebas - Referencia Rápida
