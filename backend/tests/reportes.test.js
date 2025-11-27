const request = require('supertest');
const express = require('express');
const reportesRouter = require('../routes/reportes');
const pool = require('../db');

// Mock db
jest.mock('../db', () => ({
    query: jest.fn()
}));

const app = express();
app.use(express.json());
app.use('/api/reportes', reportesRouter);

describe('Reportes Routes', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('GET /api/reportes/ventas returns sales data', async () => {
        pool.query.mockResolvedValue({
            rows: [
                { id: 1, precio_total: '100.00', estado: 'confirmada' }
            ]
        });

        const res = await request(app).get('/api/reportes/ventas');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('data');
        expect(res.body).toHaveProperty('resumen');
    });

    test('GET /api/reportes/paquetes-populares returns list', async () => {
        pool.query.mockResolvedValue({ rows: [] });
        const res = await request(app).get('/api/reportes/paquetes-populares');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    test('GET /api/reportes/clientes returns list', async () => {
        pool.query.mockResolvedValue({ rows: [] });
        const res = await request(app).get('/api/reportes/clientes');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    test('GET /api/reportes/pendientes returns list', async () => {
        pool.query.mockResolvedValue({ rows: [] });
        const res = await request(app).get('/api/reportes/pendientes');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    test('GET /api/reportes/operativo returns list', async () => {
        pool.query.mockResolvedValue({ rows: [] });
        const res = await request(app).get('/api/reportes/operativo');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });
});
