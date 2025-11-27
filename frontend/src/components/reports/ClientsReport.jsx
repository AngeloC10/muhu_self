import React, { useState, useEffect } from 'react';
import ReportLayout from './ReportLayout';
import { reportesService } from '../../services/api';

const ClientsReport = () => {
    const [data, setData] = useState([]);
    const [minGasto, setMinGasto] = useState('');

    useEffect(() => {
        fetchData();
    }, [minGasto]);

    const fetchData = async () => {
        try {
            const response = await reportesService.getClientes({ minGasto });
            setData(response.data);
        } catch (error) {
            console.error('Error fetching clients report:', error);
        }
    };

    const FilterControls = (
        <div className="filter-group">
            <input
                type="number"
                placeholder="Gasto Mínimo (S/)"
                value={minGasto}
                onChange={(e) => setMinGasto(e.target.value)}
                className="filter-input"
                style={{ width: '150px' }}
            />
        </div>
    );

    const getFilterSummary = () => {
        return minGasto ? `Gasto Mínimo: S/ ${minGasto}` : 'Ninguno';
    };

    return (
        <ReportLayout title="Actividad de Clientes" filters={FilterControls} filterSummary={getFilterSummary()}>
            <table className="report-table">
                <thead>
                    <tr>
                        <th>Cliente</th>
                        <th>Contacto</th>
                        <th>Ubicación</th>
                        <th className="text-center">Reservas</th>
                        <th className="text-right">Total Gastado</th>
                        <th className="text-right">Última Reserva</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index}>
                            <td className="font-medium">
                                {row.nombre_completo}
                            </td>
                            <td>
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span>{row.email}</span>
                                    <span style={{ fontSize: '0.75rem', color: '#718096' }}>{row.telefono}</span>
                                </div>
                            </td>
                            <td>{row.ciudad}</td>
                            <td className="text-center">
                                {row.total_reservas}
                            </td>
                            <td className="text-right font-bold" style={{ color: '#2f855a' }}>
                                S/ {parseFloat(row.total_gastado).toFixed(2)}
                            </td>
                            <td className="text-right">
                                {row.ultima_reserva ? new Date(row.ultima_reserva).toLocaleDateString() : '-'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </ReportLayout>
    );
};

export default ClientsReport;
