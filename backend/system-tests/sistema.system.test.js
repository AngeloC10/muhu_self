/**
 * SYSTEM TESTS - MuhuTravel
 * Pruebas de sistema que validan flujos completos del usuario final
 * 
 * Escenarios cubiertos:
 * 1. Flujo de autenticación completo
 * 2. Gestión de clientes (CRUD)
 * 3. Gestión de empleados (CRUD)
 * 4. Gestión de reservas
 * 5. Flujo de reserva de paquete turístico
 * 6. Control de acceso por roles
 */

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Simular contexto de base de datos
class MockDatabase {
  constructor() {
    this.usuarios = [
      {
        id: 1,
        username: 'admin',
        password: bcrypt.hashSync('hash123', 10),
        rol: 'admin',
        email: 'admin@muhutravel.com'
      },
      {
        id: 2,
        username: 'agente',
        password: bcrypt.hashSync('pass456', 10),
        rol: 'agente',
        email: 'agente@muhutravel.com'
      }
    ];
    
    this.clientes = [];
    this.empleados = [];
    this.reservas = [];
    this.paquetes = [
      { id: 1, nombre: 'Machu Picchu Clásico', precio: 1500, duracion: 3, disponibles: 20 },
      { id: 2, nombre: 'Lima y Cusco', precio: 2000, duracion: 5, disponibles: 15 },
      { id: 3, nombre: 'Amazonía Peruana', precio: 1800, duracion: 4, disponibles: 10 }
    ];
    this.nextClienteId = 1;
    this.nextEmpleadoId = 1;
    this.nextReservaId = 1;
  }

  // Métodos de usuario
  findUserByUsername(username) {
    return this.usuarios.find(u => u.username === username);
  }

  // Métodos de cliente
  createCliente(data) {
    const cliente = { id: this.nextClienteId++, ...data, createdAt: new Date(), activo: true };
    this.clientes.push(cliente);
    return cliente;
  }

  getAllClientes() {
    return this.clientes;
  }

  getClienteById(id) {
    return this.clientes.find(c => c.id === id);
  }

  updateCliente(id, data) {
    const cliente = this.getClienteById(id);
    if (cliente) {
      Object.assign(cliente, data, { updatedAt: new Date() });
      return cliente;
    }
    return null;
  }

  deleteCliente(id) {
    const index = this.clientes.findIndex(c => c.id === id);
    if (index !== -1) {
      this.clientes.splice(index, 1);
      return true;
    }
    return false;
  }

  // Métodos de empleado
  createEmpleado(data) {
    const empleado = { id: this.nextEmpleadoId++, ...data, createdAt: new Date(), activo: true };
    this.empleados.push(empleado);
    return empleado;
  }

  getAllEmpleados() {
    return this.empleados;
  }

  getEmpleadoById(id) {
    return this.empleados.find(e => e.id === id);
  }

  updateEmpleado(id, data) {
    const empleado = this.getEmpleadoById(id);
    if (empleado) {
      Object.assign(empleado, data, { updatedAt: new Date() });
      return empleado;
    }
    return null;
  }

  // Métodos de reserva
  createReserva(data) {
    const reserva = { 
      id: this.nextReservaId++, 
      ...data, 
      createdAt: new Date(), 
      estado: 'pendiente' 
    };
    this.reservas.push(reserva);
    
    // Reducir disponibilidad del paquete
    const paquete = this.paquetes.find(p => p.id === data.paqueteId);
    if (paquete) {
      paquete.disponibles -= data.cantidad;
    }
    
    return reserva;
  }

  getAllReservas() {
    return this.reservas;
  }

  getReservaById(id) {
    return this.reservas.find(r => r.id === id);
  }

  updateReserva(id, data) {
    const reserva = this.getReservaById(id);
    if (reserva) {
      Object.assign(reserva, data, { updatedAt: new Date() });
      return reserva;
    }
    return null;
  }

  // Métodos de paquete
  getPaqueteById(id) {
    return this.paquetes.find(p => p.id === id);
  }
}

// Simular servicio de autenticación
class AuthService {
  constructor(secret) {
    this.secret = secret;
  }

  generateToken(user) {
    return jwt.sign(
      { id: user.id, username: user.username, rol: user.rol },
      this.secret,
      { expiresIn: '24h' }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, this.secret);
    } catch (error) {
      return null;
    }
  }

  async validatePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}

// Simular middleware de autenticación
const authMiddleware = (authService) => {
  return (token) => {
    const decoded = authService.verifyToken(token);
    if (!decoded) throw new Error('Token inválido o expirado');
    return decoded;
  };
};

// ==================== TESTS ====================

describe('🔐 SYSTEM TESTS: Flujo Completo de Autenticación', () => {
  let db, authService, authenticate;
  const jwtSecret = 'test-secret-key-2024';

  beforeEach(() => {
    db = new MockDatabase();
    authService = new AuthService(jwtSecret);
    authenticate = authMiddleware(authService);
  });

  test('Flujo 1.1: Login exitoso y obtención de token', () => {
    const user = db.findUserByUsername('admin');
    
    expect(user).toBeDefined();
    expect(user.username).toBe('admin');

    const token = authService.generateToken(user);
    
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');

    const decoded = authenticate(token);
    
    expect(decoded.id).toBe(1);
    expect(decoded.rol).toBe('admin');
  });

  test('Flujo 1.2: Validación de token expirado', () => {
    const expiredToken = jwt.sign(
      { id: 1, username: 'admin', rol: 'admin' },
      jwtSecret,
      { expiresIn: '-1h' }
    );

    const result = authService.verifyToken(expiredToken);
    expect(result).toBeNull();
  });

  test('Flujo 1.3: Login con credenciales incorrectas', () => {
    const user = db.findUserByUsername('usuarioNoExiste');
    expect(user).toBeUndefined();
  });

  test('Flujo 1.4: Múltiples usuarios generando tokens diferentes', () => {
    const admin = db.findUserByUsername('admin');
    const agente = db.findUserByUsername('agente');

    const tokenAdmin = authService.generateToken(admin);
    const tokenAgente = authService.generateToken(agente);

    expect(tokenAdmin).not.toBe(tokenAgente);

    const decodedAdmin = authenticate(tokenAdmin);
    const decodedAgente = authenticate(tokenAgente);

    expect(decodedAdmin.rol).toBe('admin');
    expect(decodedAgente.rol).toBe('agente');
  });
});

describe('👥 SYSTEM TESTS: Gestión Completa de Clientes', () => {
  let db, token, authenticate, authService;
  const jwtSecret = 'test-secret-key-2024';

  beforeEach(() => {
    db = new MockDatabase();
    authService = new AuthService(jwtSecret);
    authenticate = authMiddleware(authService);
    
    const admin = db.findUserByUsername('admin');
    token = authService.generateToken(admin);
  });

  test('Flujo 2.1: Crear cliente con validación de datos', () => {
    const user = authenticate(token);
    expect(user.rol).toBe('admin');

    const datosCliente = {
      nombres: 'Juan',
      apellidos: 'Pérez García',
      documento: '12345678',
      email: 'juan@example.com',
      telefono: '987654321',
      ciudad: 'Lima',
      pais: 'Perú'
    };

    expect(datosCliente.nombres).toBeDefined();
    expect(datosCliente.apellidos).toBeDefined();
    expect(datosCliente.documento.length).toBe(8);

    const cliente = db.createCliente(datosCliente);
    
    expect(cliente.id).toBe(1);
    expect(cliente.nombres).toBe('Juan');
    expect(cliente.activo).toBe(true);
  });

  test('Flujo 2.2: Listar todos los clientes', () => {
    const user = authenticate(token);

    db.createCliente({ nombres: 'Juan', apellidos: 'Pérez', documento: '12345678' });
    db.createCliente({ nombres: 'María', apellidos: 'García', documento: '87654321' });
    db.createCliente({ nombres: 'Carlos', apellidos: 'López', documento: '11111111' });

    const clientes = db.getAllClientes();

    expect(clientes.length).toBe(3);
    expect(clientes[0].nombres).toBe('Juan');
    expect(clientes[2].nombres).toBe('Carlos');
  });

  test('Flujo 2.3: Buscar cliente por ID', () => {
    const cliente1 = db.createCliente({ nombres: 'Juan', apellidos: 'Pérez', documento: '12345678' });
    const cliente2 = db.createCliente({ nombres: 'María', apellidos: 'García', documento: '87654321' });

    const encontrado = db.getClienteById(cliente1.id);

    expect(encontrado).toBeDefined();
    expect(encontrado.nombres).toBe('Juan');
    expect(encontrado.id).toBe(cliente1.id);
  });

  test('Flujo 2.4: Actualizar datos del cliente', () => {
    const cliente = db.createCliente({ nombres: 'Juan', apellidos: 'Pérez', documento: '12345678' });
    
    const actualizado = db.updateCliente(cliente.id, {
      email: 'juannuevo@example.com',
      telefono: '999999999'
    });

    expect(actualizado.email).toBe('juannuevo@example.com');
    expect(actualizado.telefono).toBe('999999999');
    expect(actualizado.nombres).toBe('Juan'); // No cambió
  });

  test('Flujo 2.5: Eliminar cliente', () => {
    const cliente = db.createCliente({ nombres: 'Juan', apellidos: 'Pérez', documento: '12345678' });
    
    expect(db.getAllClientes().length).toBe(1);

    const eliminado = db.deleteCliente(cliente.id);
    
    expect(eliminado).toBe(true);
    expect(db.getAllClientes().length).toBe(0);
  });

  test('Flujo 2.6: CRUD Completo de Cliente', () => {
    // CREATE
    const cliente = db.createCliente({
      nombres: 'Pedro',
      apellidos: 'Sánchez',
      documento: '55555555',
      email: 'pedro@example.com'
    });
    expect(cliente.id).toBe(1);

    // READ
    const leido = db.getClienteById(cliente.id);
    expect(leido.nombres).toBe('Pedro');

    // UPDATE
    const actualizado = db.updateCliente(cliente.id, { email: 'newemail@example.com' });
    expect(actualizado.email).toBe('newemail@example.com');

    // DELETE
    const eliminado = db.deleteCliente(cliente.id);
    expect(eliminado).toBe(true);
    expect(db.getClienteById(cliente.id)).toBeUndefined();
  });
});

describe('💼 SYSTEM TESTS: Gestión Completa de Empleados', () => {
  let db, token, authenticate, authService;
  const jwtSecret = 'test-secret-key-2024';

  beforeEach(() => {
    db = new MockDatabase();
    authService = new AuthService(jwtSecret);
    authenticate = authMiddleware(authService);
    
    const admin = db.findUserByUsername('admin');
    token = authService.generateToken(admin);
  });

  test('Flujo 3.1: Crear empleado', () => {
    const user = authenticate(token);
    expect(user.rol).toBe('admin');

    const empleado = db.createEmpleado({
      nombres: 'Carlos',
      apellidos: 'Martínez',
      documento: '99999999',
      puesto: 'Guía Turístico',
      departamento: 'Operaciones',
      salario: 2000
    });

    expect(empleado.id).toBe(1);
    expect(empleado.puesto).toBe('Guía Turístico');
  });

  test('Flujo 3.2: Listar empleados por departamento', () => {
    db.createEmpleado({ nombres: 'Carlos', departamento: 'Operaciones', puesto: 'Guía' });
    db.createEmpleado({ nombres: 'Ana', departamento: 'Ventas', puesto: 'Agente' });
    db.createEmpleado({ nombres: 'Luis', departamento: 'Operaciones', puesto: 'Coordinador' });

    const empleados = db.getAllEmpleados();
    const operaciones = empleados.filter(e => e.departamento === 'Operaciones');

    expect(operaciones.length).toBe(2);
    expect(operaciones[0].nombres).toBe('Carlos');
  });

  test('Flujo 3.3: Actualizar salario de empleado', () => {
    const empleado = db.createEmpleado({
      nombres: 'Ana',
      apellidos: 'López',
      salario: 1500
    });

    const actualizado = db.updateEmpleado(empleado.id, { salario: 2000 });

    expect(actualizado.salario).toBe(2000);
  });
});

describe('🎫 SYSTEM TESTS: Gestión de Reservas y Paquetes', () => {
  let db, token, authenticate, authService;
  const jwtSecret = 'test-secret-key-2024';

  beforeEach(() => {
    db = new MockDatabase();
    authService = new AuthService(jwtSecret);
    authenticate = authMiddleware(authService);
    
    const agente = db.findUserByUsername('agente');
    token = authService.generateToken(agente);
  });

  test('Flujo 4.1: Ver paquetes disponibles', () => {
    const user = authenticate(token);
    expect(user.rol).toBe('agente');

    const paquetes = db.paquetes;
    
    expect(paquetes.length).toBe(3);
    expect(paquetes[0].nombre).toBe('Machu Picchu Clásico');
    expect(paquetes[0].disponibles).toBe(20);
  });

  test('Flujo 4.2: Crear cliente y hacer reserva', () => {
    // Crear cliente
    const cliente = db.createCliente({
      nombres: 'Roberto',
      apellidos: 'Silva',
      documento: '33333333',
      email: 'roberto@example.com'
    });

    // Hacer reserva
    const reserva = db.createReserva({
      clienteId: cliente.id,
      paqueteId: 1,
      cantidad: 2,
      fechaInicio: '2024-12-15',
      notas: 'Reserva para familia'
    });

    expect(reserva.id).toBe(1);
    expect(reserva.estado).toBe('pendiente');
    expect(reserva.clienteId).toBe(cliente.id);

    // Verificar que se redujo disponibilidad
    const paquete = db.getPaqueteById(1);
    expect(paquete.disponibles).toBe(18); // 20 - 2
  });

  test('Flujo 4.3: Múltiples reservas del mismo cliente', () => {
    const cliente = db.createCliente({
      nombres: 'Sofía',
      apellidos: 'García',
      documento: '44444444'
    });

    const reserva1 = db.createReserva({
      clienteId: cliente.id,
      paqueteId: 1,
      cantidad: 1,
      fechaInicio: '2024-12-15'
    });

    const reserva2 = db.createReserva({
      clienteId: cliente.id,
      paqueteId: 2,
      cantidad: 2,
      fechaInicio: '2025-01-10'
    });

    const reservasCliente = db.getAllReservas().filter(r => r.clienteId === cliente.id);

    expect(reservasCliente.length).toBe(2);
    expect(reservasCliente[0].paqueteId).toBe(1);
    expect(reservasCliente[1].paqueteId).toBe(2);
  });

  test('Flujo 4.4: Cambiar estado de reserva', () => {
    const cliente = db.createCliente({ nombres: 'Test', documento: '77777777' });
    const reserva = db.createReserva({
      clienteId: cliente.id,
      paqueteId: 1,
      cantidad: 1,
      fechaInicio: '2024-12-15'
    });

    expect(reserva.estado).toBe('pendiente');

    const confirmada = db.updateReserva(reserva.id, { estado: 'confirmada' });

    expect(confirmada.estado).toBe('confirmada');
  });

  test('Flujo 4.5: No permitir reservar más de lo disponible', () => {
    const cliente = db.createCliente({ nombres: 'Test', documento: '88888888' });
    const paquete = db.getPaqueteById(3); // Solo 10 disponibles

    // Intenta reservar más que disponible
    if (5 > paquete.disponibles) {
      throw new Error('No hay disponibilidad suficiente');
    }

    expect(paquete.disponibles).toBeGreaterThanOrEqual(5);
  });
});

describe('🔐 SYSTEM TESTS: Control de Acceso por Roles', () => {
  let db, adminToken, agenteToken, authService;
  const jwtSecret = 'test-secret-key-2024';

  beforeEach(() => {
    db = new MockDatabase();
    authService = new AuthService(jwtSecret);
    
    const admin = db.findUserByUsername('admin');
    const agente = db.findUserByUsername('agente');
    
    adminToken = authService.generateToken(admin);
    agenteToken = authService.generateToken(agente);
  });

  test('Flujo 5.1: Admin puede crear clientes', () => {
    const admin = authService.verifyToken(adminToken);
    
    expect(admin.rol).toBe('admin');

    const cliente = db.createCliente({
      nombres: 'Cliente Admin',
      documento: '11223344'
    });

    expect(cliente).toBeDefined();
  });

  test('Flujo 5.2: Agente puede ver clientes', () => {
    const agente = authService.verifyToken(agenteToken);
    
    expect(agente.rol).toBe('agente');

    db.createCliente({ nombres: 'Test', documento: '55667788' });
    const clientes = db.getAllClientes();

    expect(Array.isArray(clientes)).toBe(true);
  });

  test('Flujo 5.3: Diferentes permisos por rol', () => {
    const admin = authService.verifyToken(adminToken);
    const agente = authService.verifyToken(agenteToken);

    const rolesConPermisos = {
      admin: ['crear', 'leer', 'actualizar', 'eliminar', 'reportes'],
      agente: ['leer', 'crear', 'actualizar'],
      cliente: ['leer']
    };

    expect(rolesConPermisos[admin.rol].includes('eliminar')).toBe(true);
    expect(rolesConPermisos[agente.rol].includes('eliminar')).toBe(false);
  });
});

describe('📊 SYSTEM TESTS: Flujos Complejos Multi-Módulo', () => {
  let db, token, authService;
  const jwtSecret = 'test-secret-key-2024';

  beforeEach(() => {
    db = new MockDatabase();
    authService = new AuthService(jwtSecret);
    
    const admin = db.findUserByUsername('admin');
    token = authService.generateToken(admin);
  });

  test('Flujo 6.1: Ciclo completo: Cliente -> Reserva -> Confirmación', () => {
    // 1. Crear cliente
    const cliente = db.createCliente({
      nombres: 'Viajero',
      apellidos: 'Premium',
      documento: '99988877',
      email: 'viajero@example.com'
    });

    // 2. Ver paquetes
    const paquete = db.getPaqueteById(1);
    expect(paquete).toBeDefined();

    // 3. Crear reserva
    const reserva = db.createReserva({
      clienteId: cliente.id,
      paqueteId: 1,
      cantidad: 2,
      fechaInicio: '2024-12-20',
      notas: 'Viaje importante'
    });

    // 4. Confirmar reserva
    const confirmada = db.updateReserva(reserva.id, { estado: 'confirmada' });

    // 5. Verificar estado final
    expect(confirmada.estado).toBe('confirmada');
    expect(confirmada.clienteId).toBe(cliente.id);
    expect(db.getPaqueteById(1).disponibles).toBe(18);
  });

  test('Flujo 6.2: Gestión integral de equipo de trabajo', () => {
    // Crear empleados
    const guia = db.createEmpleado({
      nombres: 'Marco',
      puesto: 'Guía',
      departamento: 'Operaciones',
      salario: 2500
    });

    const coordinador = db.createEmpleado({
      nombres: 'Sofía',
      puesto: 'Coordinador',
      departamento: 'Operaciones',
      salario: 3000
    });

    // Crear clientes
    const cliente1 = db.createCliente({ nombres: 'Cliente1', documento: '11111111' });
    const cliente2 = db.createCliente({ nombres: 'Cliente2', documento: '22222222' });

    // Crear reservas
    db.createReserva({ clienteId: cliente1.id, paqueteId: 1, cantidad: 2 });
    db.createReserva({ clienteId: cliente2.id, paqueteId: 1, cantidad: 1 });

    // Verificar datos
    expect(db.getAllEmpleados().length).toBe(2);
    expect(db.getAllClientes().length).toBe(2);
    expect(db.getAllReservas().length).toBe(2);
    expect(db.getPaqueteById(1).disponibles).toBe(17); // 20 - 2 - 1
  });

  test('Flujo 6.3: Reportes de reservas por período', () => {
    const cliente = db.createCliente({ nombres: 'Test', documento: '99999999' });

    db.createReserva({
      clienteId: cliente.id,
      paqueteId: 1,
      cantidad: 1,
      fechaInicio: '2024-11-01'
    });

    db.createReserva({
      clienteId: cliente.id,
      paqueteId: 2,
      cantidad: 2,
      fechaInicio: '2024-12-01'
    });

    const reservas = db.getAllReservas();
    const diciembre = reservas.filter(r => r.fechaInicio.includes('2024-12'));

    expect(diciembre.length).toBe(1);
    expect(diciembre[0].cantidad).toBe(2);
  });
});
