/**
 * EJEMPLOS ADICIONALES Y PATRONES PARA PRUEBAS DE SISTEMA
 * Usa estos ejemplos como referencia para crear tus propios tests
 */

// ==================== PATRÓN 1: VALIDACIÓN DE DATOS ====================

describe('EJEMPLO: Validación de datos de entrada', () => {
  test('Validar que el email tenga formato correcto', () => {
    const validarEmail = (email) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    };

    expect(validarEmail('juan@example.com')).toBe(true);
    expect(validarEmail('email-invalido')).toBe(false);
    expect(validarEmail('otro@dominio.co.uk')).toBe(true);
  });

  test('Validar que el documento tenga 8 dígitos (Perú)', () => {
    const validarDocumento = (doc) => {
      return /^\d{8}$/.test(doc);
    };

    expect(validarDocumento('12345678')).toBe(true);
    expect(validarDocumento('1234567')).toBe(false); // Muy corto
    expect(validarDocumento('123456789')).toBe(false); // Muy largo
  });

  test('Validar que el teléfono tenga 9 dígitos (Perú)', () => {
    const validarTelefono = (tel) => {
      return /^\d{9}$/.test(tel);
    };

    expect(validarTelefono('987654321')).toBe(true);
    expect(validarTelefono('98765432')).toBe(false);
  });

  test('Validar que campos requeridos no estén vacíos', () => {
    const datos = {
      nombres: 'Juan',
      apellidos: '',
      email: 'juan@example.com'
    };

    const validarRequeridos = (data) => {
      return data.nombres && data.apellidos && data.email;
    };

    expect(validarRequeridos(datos)).toBe(false);

    datos.apellidos = 'Pérez';
    expect(validarRequeridos(datos)).toBe(true);
  });
});

// ==================== PATRÓN 2: BÚSQUEDA Y FILTRADO ====================

describe('EJEMPLO: Búsqueda y filtrado avanzado', () => {
  const clientes = [
    { id: 1, nombres: 'Juan', apellidos: 'Pérez', ciudad: 'Lima', activo: true },
    { id: 2, nombres: 'María', apellidos: 'García', ciudad: 'Cusco', activo: true },
    { id: 3, nombres: 'Carlos', apellidos: 'López', ciudad: 'Lima', activo: false },
    { id: 4, nombres: 'Ana', apellidos: 'Martínez', ciudad: 'Arequipa', activo: true }
  ];

  test('Buscar cliente por nombre completo', () => {
    const buscar = (query) => {
      return clientes.filter(c => 
        c.nombres.toLowerCase().includes(query.toLowerCase()) ||
        c.apellidos.toLowerCase().includes(query.toLowerCase())
      );
    };

    const resultado = buscar('juan');
    expect(resultado.length).toBe(1);
    expect(resultado[0].id).toBe(1);
  });

  test('Filtrar clientes activos e inactivos', () => {
    const activos = clientes.filter(c => c.activo);
    const inactivos = clientes.filter(c => !c.activo);

    expect(activos.length).toBe(3);
    expect(inactivos.length).toBe(1);
  });

  test('Filtrar por ciudad con búsqueda', () => {
    const filtrarPorCiudad = (ciudad) => {
      return clientes.filter(c => c.ciudad === ciudad && c.activo);
    };

    const limaActivos = filtrarPorCiudad('Lima');
    expect(limaActivos.length).toBe(1);
    expect(limaActivos[0].nombres).toBe('Juan');
  });

  test('Búsqueda multi-criterio', () => {
    const buscarAvanzado = (criterios) => {
      return clientes.filter(c => {
        if (criterios.ciudad && c.ciudad !== criterios.ciudad) return false;
        if (criterios.activo !== undefined && c.activo !== criterios.activo) return false;
        if (criterios.apellido && !c.apellidos.includes(criterios.apellido)) return false;
        return true;
      });
    };

    const resultado = buscarAvanzado({ ciudad: 'Lima', activo: true });
    expect(resultado.length).toBe(1);
  });
});

// ==================== PATRÓN 3: PAGINACIÓN ====================

describe('EJEMPLO: Paginación de resultados', () => {
  const items = Array.from({ length: 47 }, (_, i) => ({
    id: i + 1,
    nombre: `Item ${i + 1}`
  }));

  test('Paginar resultados con tamaño de página 10', () => {
    const paginar = (items, page, pageSize) => {
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      return {
        data: items.slice(start, end),
        total: items.length,
        page,
        pageSize,
        totalPages: Math.ceil(items.length / pageSize)
      };
    };

    const page1 = paginar(items, 1, 10);
    expect(page1.data.length).toBe(10);
    expect(page1.data[0].id).toBe(1);
    expect(page1.totalPages).toBe(5);

    const page5 = paginar(items, 5, 10);
    expect(page5.data.length).toBe(7);
    expect(page5.data[0].id).toBe(41);
  });

  test('Validar página inválida', () => {
    const paginar = (items, page, pageSize) => {
      if (page < 1 || page > Math.ceil(items.length / pageSize)) {
        throw new Error('Página inválida');
      }
      return items.slice((page - 1) * pageSize, page * pageSize);
    };

    expect(() => paginar(items, 0, 10)).toThrow();
    expect(() => paginar(items, 100, 10)).toThrow();
    expect(() => paginar(items, 5, 10)).not.toThrow();
  });
});

// ==================== PATRÓN 4: TRANSACCIONES Y ESTADOS ====================

describe('EJEMPLO: Máquina de estados de reserva', () => {
  class ReservaEstado {
    constructor(id) {
      this.id = id;
      this.estado = 'pendiente';
    }

    confirmar() {
      if (this.estado !== 'pendiente') {
        throw new Error('Solo puedes confirmar una reserva pendiente');
      }
      this.estado = 'confirmada';
      return this;
    }

    cancelar() {
      if (this.estado === 'completada') {
        throw new Error('No puedes cancelar una reserva completada');
      }
      this.estado = 'cancelada';
      return this;
    }

    completar() {
      if (this.estado !== 'confirmada') {
        throw new Error('Solo puedes completar una reserva confirmada');
      }
      this.estado = 'completada';
      return this;
    }

    getEstado() {
      return this.estado;
    }
  }

  test('Flujo correcto de estados: pendiente → confirmada → completada', () => {
    const reserva = new ReservaEstado(1);
    
    expect(reserva.getEstado()).toBe('pendiente');
    
    reserva.confirmar();
    expect(reserva.getEstado()).toBe('confirmada');
    
    reserva.completar();
    expect(reserva.getEstado()).toBe('completada');
  });

  test('No permitir transiciones inválidas', () => {
    const reserva = new ReservaEstado(1);
    
    expect(() => reserva.completar()).toThrow(); // Debe estar confirmada primero
    
    reserva.confirmar();
    expect(() => reserva.confirmar()).toThrow(); // No puedes confirmar dos veces
  });

  test('Cancelar en diferentes estados', () => {
    const reserva1 = new ReservaEstado(1);
    reserva1.cancelar(); // OK desde pendiente
    expect(reserva1.getEstado()).toBe('cancelada');

    const reserva2 = new ReservaEstado(2);
    reserva2.confirmar();
    reserva2.cancelar(); // OK desde confirmada
    expect(reserva2.getEstado()).toBe('cancelada');

    const reserva3 = new ReservaEstado(3);
    reserva3.confirmar();
    reserva3.completar();
    expect(() => reserva3.cancelar()).toThrow(); // NO permite cancelar completada
  });
});

// ==================== PATRÓN 5: DATOS RELACIONADOS ====================

describe('EJEMPLO: Relaciones entre entidades', () => {
  class SistemaReservas {
    constructor() {
      this.clientes = new Map();
      this.reservas = new Map();
      this.paquetes = new Map();
      this.nextClienteId = 1;
      this.nextReservaId = 1;
    }

    crearCliente(datos) {
      const id = this.nextClienteId++;
      this.clientes.set(id, { id, ...datos });
      return id;
    }

    crearReserva(clienteId, paqueteId, cantidad) {
      if (!this.clientes.has(clienteId)) {
        throw new Error('Cliente no existe');
      }
      const id = this.nextReservaId++;
      this.reservas.set(id, { id, clienteId, paqueteId, cantidad, estado: 'pendiente' });
      return id;
    }

    getReservasDelCliente(clienteId) {
      return Array.from(this.reservas.values()).filter(r => r.clienteId === clienteId);
    }

    getTotalGastosCliente(clienteId) {
      const reservas = this.getReservasDelCliente(clienteId);
      return reservas.reduce((total, r) => {
        const paquete = this.paquetes.get(r.paqueteId);
        return total + (paquete.precio * r.cantidad);
      }, 0);
    }

    setPaquete(id, datos) {
      this.paquetes.set(id, { id, ...datos });
    }
  }

  test('Crear cliente y múltiples reservas', () => {
    const sistema = new SistemaReservas();
    sistema.setPaquete(1, { nombre: 'Machu Picchu', precio: 1500 });
    sistema.setPaquete(2, { nombre: 'Amazonía', precio: 1800 });

    const clienteId = sistema.crearCliente({ nombres: 'Juan', apellidos: 'Pérez' });
    
    const reserva1 = sistema.crearReserva(clienteId, 1, 2);
    const reserva2 = sistema.crearReserva(clienteId, 2, 1);

    const reservas = sistema.getReservasDelCliente(clienteId);
    expect(reservas.length).toBe(2);
    expect(reservas[0].paqueteId).toBe(1);
  });

  test('Calcular gasto total por cliente', () => {
    const sistema = new SistemaReservas();
    sistema.setPaquete(1, { nombre: 'Machu Picchu', precio: 1500 });
    sistema.setPaquete(2, { nombre: 'Amazonía', precio: 1800 });

    const clienteId = sistema.crearCliente({ nombres: 'Juan' });
    sistema.crearReserva(clienteId, 1, 2); // 1500 * 2 = 3000
    sistema.crearReserva(clienteId, 2, 1); // 1800 * 1 = 1800

    const total = sistema.getTotalGastosCliente(clienteId);
    expect(total).toBe(4800);
  });
});

// ==================== PATRÓN 6: CONCURRENCIA SIMULADA ====================

describe('EJEMPLO: Manejo de operaciones concurrentes', () => {
  class InventarioSeguro {
    constructor(cantidad) {
      this.cantidad = cantidad;
    }

    reservar(cantidad) {
      if (this.cantidad >= cantidad) {
        this.cantidad -= cantidad;
        return true;
      }
      return false;
    }

    liberar(cantidad) {
      this.cantidad += cantidad;
    }

    disponible() {
      return this.cantidad;
    }
  }

  test('Múltiples reservas concurrentes no pueden exceder disponibilidad', () => {
    const inventario = new InventarioSeguro(10);

    // Simular 5 usuarios intentando reservar simultáneamente
    const reservas = [];
    for (let i = 0; i < 5; i++) {
      const reservo = inventario.reservar(3);
      reservas.push(reservo);
    }

    // Solo los primeros 3 deberían ser exitosos (10 / 3 = 3)
    expect(reservas.filter(r => r).length).toBe(3);
    expect(inventario.disponible()).toBe(1);
  });

  test('Liberar reserva vuelve a permitir nuevas', () => {
    const inventario = new InventarioSeguro(10);
    
    const reserva1 = inventario.reservar(5);
    expect(reserva1).toBe(true);
    expect(inventario.disponible()).toBe(5);

    inventario.liberar(3);
    expect(inventario.disponible()).toBe(8);

    const reserva2 = inventario.reservar(8);
    expect(reserva2).toBe(true);
  });
});

// ==================== PATRÓN 7: AUDITORÍA Y LOGGING ====================

describe('EJEMPLO: Auditoría de cambios', () => {
  class AuditoriaCliente {
    constructor() {
      this.clientes = new Map();
      this.auditoria = [];
    }

    crearCliente(id, datos) {
      this.clientes.set(id, datos);
      this.auditoria.push({
        timestamp: new Date(),
        accion: 'CREAR',
        clienteId: id,
        datos
      });
    }

    actualizarCliente(id, datos) {
      const anterior = this.clientes.get(id);
      this.clientes.set(id, { ...anterior, ...datos });
      this.auditoria.push({
        timestamp: new Date(),
        accion: 'ACTUALIZAR',
        clienteId: id,
        cambios: datos,
        anterior
      });
    }

    eliminarCliente(id) {
      const datos = this.clientes.get(id);
      this.clientes.delete(id);
      this.auditoria.push({
        timestamp: new Date(),
        accion: 'ELIMINAR',
        clienteId: id,
        datos
      });
    }

    getAuditoriaCliente(clienteId) {
      return this.auditoria.filter(a => a.clienteId === clienteId);
    }
  }

  test('Auditoría completa de operaciones', () => {
    const auditoria = new AuditoriaCliente();

    auditoria.crearCliente(1, { nombres: 'Juan', email: 'juan@example.com' });
    auditoria.actualizarCliente(1, { email: 'newemail@example.com' });
    auditoria.eliminarCliente(1);

    const historial = auditoria.getAuditoriaCliente(1);
    expect(historial.length).toBe(3);
    expect(historial[0].accion).toBe('CREAR');
    expect(historial[1].accion).toBe('ACTUALIZAR');
    expect(historial[2].accion).toBe('ELIMINAR');
  });
});

// ==================== PATRÓN 8: REPORTES ====================

describe('EJEMPLO: Generación de reportes', () => {
  class GeneradorReportes {
    constructor(reservas) {
      this.reservas = reservas;
    }

    reportePorEstado() {
      const resultado = {};
      this.reservas.forEach(r => {
        resultado[r.estado] = (resultado[r.estado] || 0) + 1;
      });
      return resultado;
    }

    reportePorPeriodo(fechaInicio, fechaFin) {
      return this.reservas.filter(r => {
        const fecha = new Date(r.fecha);
        return fecha >= fechaInicio && fecha <= fechaFin;
      });
    }

    reporteIngresos() {
      return this.reservas.reduce((total, r) => total + r.monto, 0);
    }

    reporteTop5Clientes() {
      const gastos = {};
      this.reservas.forEach(r => {
        gastos[r.clienteId] = (gastos[r.clienteId] || 0) + r.monto;
      });
      return Object.entries(gastos)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    }
  }

  test('Reporte de reservas por estado', () => {
    const reservas = [
      { id: 1, estado: 'confirmada', monto: 1500 },
      { id: 2, estado: 'pendiente', monto: 1800 },
      { id: 3, estado: 'confirmada', monto: 2000 },
      { id: 4, estado: 'cancelada', monto: 1200 }
    ];

    const reporte = new GeneradorReportes(reservas);
    const porEstado = reporte.reportePorEstado();

    expect(porEstado.confirmada).toBe(2);
    expect(porEstado.pendiente).toBe(1);
    expect(porEstado.cancelada).toBe(1);
  });

  test('Reporte de ingresos totales', () => {
    const reservas = [
      { id: 1, estado: 'confirmada', monto: 1500 },
      { id: 2, estado: 'confirmada', monto: 2000 },
      { id: 3, estado: 'confirmada', monto: 1500 }
    ];

    const reporte = new GeneradorReportes(reservas);
    expect(reporte.reporteIngresos()).toBe(5000);
  });
});

// ==================== PATRÓN 9: CACHÉ Y RENDIMIENTO ====================

describe('EJEMPLO: Optimizaciones de rendimiento', () => {
  class ClientesConCache {
    constructor() {
      this.clientes = new Map();
      this.cache = new Map();
      this.contadorBusquedas = 0;
    }

    agregarCliente(id, datos) {
      this.clientes.set(id, datos);
      this.cache.clear(); // Invalidar cache
    }

    buscar(criterio) {
      const claveCache = `buscar:${criterio}`;
      
      if (this.cache.has(claveCache)) {
        return this.cache.get(claveCache);
      }

      this.contadorBusquedas++;
      const resultado = Array.from(this.clientes.values()).filter(c =>
        c.nombres.includes(criterio) || c.apellidos.includes(criterio)
      );

      this.cache.set(claveCache, resultado);
      return resultado;
    }

    obtenerEstadisticas() {
      return {
        totalClientes: this.clientes.size,
        busquedas: this.contadorBusquedas,
        itemsEnCache: this.cache.size
      };
    }
  }

  test('Cache reduce búsquedas duplicadas', () => {
    const clientes = new ClientesConCache();
    clientes.agregarCliente(1, { nombres: 'Juan', apellidos: 'Pérez' });
    clientes.agregarCliente(2, { nombres: 'María', apellidos: 'García' });

    // Primera búsqueda
    clientes.buscar('Juan');
    expect(clientes.obtenerEstadisticas().busquedas).toBe(1);

    // Segunda búsqueda (del cache)
    clientes.buscar('Juan');
    expect(clientes.obtenerEstadisticas().busquedas).toBe(1); // No aumentó

    // Nueva búsqueda diferente
    clientes.buscar('María');
    expect(clientes.obtenerEstadisticas().busquedas).toBe(2);
  });
});

module.exports = {
  // Exportar si necesitas importar en otros archivos de test
};
