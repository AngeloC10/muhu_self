import React, { useState, useEffect } from 'react';
import ReportLayout from './ReportLayout';
import { reportesService } from '../../services/api';

const PendingReport = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await reportesService.getPendientes();
            setData(response.data);
        } catch (error) {
            console.error('Error fetching pending report:', error);
        }
    };

    return (
        <ReportLayout title="Reservas Pendientes">
            <table className="report-table">
                <thead>
                    <tr>
                        <th>Fecha Reserva</th>
                        <th># Reserva</th>
                        <th>Cliente</th>
                        <th>Contacto</th>
                        <th>Paquete</th>
                        <th className="text-right">Monto Pendiente</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={row.numero_reserva}>
                            <td>
                                {new Date(row.fecha_reserva).toLocaleDateString()}
                            </td>
                            <td className="font-medium">
                                {row.numero_reserva}
                            </td>
                            <td>{row.cliente}</td>
                            <td>{row.telefono}</td>
                            <td>{row.paquete}</td>
                            <td className="text-right font-bold" style={{ color: '#c53030' }}>
                                S/ {parseFloat(row.precio_total).toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </ReportLayout>
    );
};

export default PendingReport;
