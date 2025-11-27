import React, { useState, useEffect } from 'react';
import ReportLayout from './ReportLayout';
import { reportesService } from '../../services/api';

const SalesReport = () => {
    const [data, setData] = useState([]);
    const [resumen, setResumen] = useState({ totalVentas: 0, totalReservas: 0 });
    const [filters, setFilters] = useState({
        fechaInicio: '',
        fechaFin: '',
        estado: 'todos'
    });

    useEffect(() => {
        fetchData();
    }, [filters]);

    const fetchData = async () => {
        try {
            const response = await reportesService.getVentas(filters);
            setData(response.data.data);
            setResumen(response.data.resumen);
        } catch (error) {
            console.error('Error fetching sales report:', error);
        }
    };

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const FilterControls = (
        <div className="filter-group">
            <input
                type="date"
                name="fechaInicio"
                value={filters.fechaInicio}
                onChange={handleChange}
                className="filter-input"
            />
            <span style={{ color: '#cbd5e0' }}>-</span>
            <input
                type="date"
                name="fechaFin"
                value={filters.fechaFin}
                onChange={handleChange}
                className="filter-input"
            />
            <select
                name="estado"
                value={filters.estado}
                onChange={handleChange}
                className="filter-input"
            >
                <option value="todos">Todos los estados</option>
                <option value="confirmada">Confirmada</option>
                <option value="pendiente">Pendiente</option>
                <option value="cancelada">Cancelada</option>
            </select>
        </div>
    );

    const getFilterSummary = () => {
        const parts = [];
        if (filters.fechaInicio) parts.push(`Desde: ${new Date(filters.fechaInicio).toLocaleDateString()}`);
        if (filters.fechaFin) parts.push(`Hasta: ${new Date(filters.fechaFin).toLocaleDateString()}`);
        if (filters.estado && filters.estado !== 'todos') parts.push(`Estado: ${filters.estado}`);
        return parts.length > 0 ? parts.join(' | ') : 'Ninguno';
    };

    return (
        <ReportLayout title="Reporte de Ventas" filters={FilterControls} filterSummary={getFilterSummary()}>
            <div className="summary-grid">
                <div className="summary-card blue">
                    <p className="summary-label">Total Ventas</p>
                    <p className="summary-value">
                        S/ {parseFloat(resumen.totalVentas).toFixed(2)}
                    </p>
                </div>
                <div className="summary-card green">
                    <p className="summary-label">Total Reservas</p>
                    <p className="summary-value">{resumen.totalReservas}</p>
                </div>
            </div>

            <table className="report-table">
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Reserva #</th>
                        <th>Cliente</th>
                        <th>Paquete</th>
                        <th>Estado</th>
                        <th className="text-right">Monto</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={row.id}>
                            <td>
                                {new Date(row.fecha_reserva).toLocaleDateString()}
                            </td>
                            <td className="font-medium">
                                {row.numero_reserva}
                            </td>
                            <td>{row.cliente}</td>
                            <td>{row.paquete}</td>
                            <td>
                                <span className={`badge 
                  ${row.estado === 'confirmada' ? 'badge-green' :
                                        row.estado === 'pendiente' ? 'badge-yellow' :
                                            'badge-red'}`}>
                                    {row.estado}
                                </span>
                            </td>
                            <td className="text-right">
                                S/ {parseFloat(row.precio_total).toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </ReportLayout>
    );
};

export default SalesReport;
