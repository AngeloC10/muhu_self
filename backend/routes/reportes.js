const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. REPORTE DE VENTAS (Por rango de fechas y estado)
router.get('/ventas', async (req, res) => {
  try {
    const { fechaInicio, fechaFin, estado } = req.query;

    let query = `
      SELECT 
        r.id,
        r.numero_reserva,
        r.fecha_reserva,
        c.nombres || ' ' || c.apellidos as cliente,
        p.nombre as paquete,
        r.cantidad_personas,
        r.precio_total,
        r.estado
      FROM reservas r
      JOIN clientes c ON r.cliente_id = c.id
      JOIN paquetes p ON r.paquete_id = p.id
      WHERE 1=1
    `;

    const params = [];
    let paramCount = 1;

    if (fechaInicio) {
      query += ` AND r.fecha_reserva >= $${paramCount}`;
      params.push(fechaInicio);
      paramCount++;
    }

    if (fechaFin) {
      query += ` AND r.fecha_reserva <= $${paramCount}`;
      params.push(fechaFin);
      paramCount++;
    }

    if (estado && estado !== 'todos') {
      query += ` AND r.estado = $${paramCount}`;
      params.push(estado);
      paramCount++;
    }

    query += ` ORDER BY r.fecha_reserva DESC`;

    const result = await pool.query(query, params);

    // Calcular totales
    const totalVentas = result.rows.reduce((acc, curr) => acc + parseFloat(curr.precio_total), 0);
    const totalReservas = result.rows.length;

    res.json({
      data: result.rows,
      resumen: {
        totalVentas,
        totalReservas
      }
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// 2. REPORTE DE PAQUETES POPULARES
router.get('/paquetes-populares', async (req, res) => {
  try {
    const query = `
      SELECT 
        p.nombre,
        p.destino,
        COUNT(r.id) as total_reservas,
        SUM(r.cantidad_personas) as total_personas,
        SUM(r.precio_total) as ingresos_generados
      FROM paquetes p
      LEFT JOIN reservas r ON p.id = r.paquete_id
      GROUP BY p.id, p.nombre, p.destino
      ORDER BY total_reservas DESC
      LIMIT 10
    `;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// 3. REPORTE DE CLIENTES (Actividad y Gasto)
router.get('/clientes', async (req, res) => {
  try {
    const { minGasto } = req.query;

    let query = `
      SELECT 
        c.nombres || ' ' || c.apellidos as nombre_completo,
        c.email,
        c.telefono,
        c.ciudad,
        COUNT(r.id) as total_reservas,
        COALESCE(SUM(r.precio_total), 0) as total_gastado,
        MAX(r.fecha_reserva) as ultima_reserva
      FROM clientes c
      LEFT JOIN reservas r ON c.id = r.cliente_id
      GROUP BY c.id
    `;

    if (minGasto) {
      query += ` HAVING COALESCE(SUM(r.precio_total), 0) >= ${minGasto}`;
    }

    query += ` ORDER BY total_gastado DESC`;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// 4. REPORTE DE PENDIENTES (Deudas o Confirmaciones)
router.get('/pendientes', async (req, res) => {
  try {
    const query = `
      SELECT 
        r.numero_reserva,
        c.nombres || ' ' || c.apellidos as cliente,
        c.telefono,
        p.nombre as paquete,
        r.fecha_reserva,
        r.precio_total,
        r.estado
      FROM reservas r
      JOIN clientes c ON r.cliente_id = c.id
      JOIN paquetes p ON r.paquete_id = p.id
      WHERE r.estado = 'pendiente'
      ORDER BY r.fecha_reserva ASC
    `;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
