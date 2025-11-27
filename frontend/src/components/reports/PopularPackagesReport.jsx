import React, { useState, useEffect } from 'react';
import ReportLayout from './ReportLayout';
import { reportesService } from '../../services/api';

const PopularPackagesReport = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await reportesService.getPaquetesPopulares();
            setData(response.data);
        } catch (error) {
            console.error('Error fetching packages report:', error);
        }
    };

    return (
        <ReportLayout title="Paquetes Más Populares">
            <table className="report-table">
                <thead>
                    <tr>
                        <th>Paquete</th>
                        <th>Destino</th>
                        <th className="text-center">Reservas</th>
                        <th className="text-center">Pasajeros</th>
                        <th className="text-right">Ingresos Generados</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index}>
                            <td className="font-medium">
                                {row.nombre}
                            </td>
                            <td>{row.destino}</td>
                            <td className="text-center">
                                {row.total_reservas}
                            </td>
                            <td className="text-center">
                                {row.total_personas}
                            </td>
                            <td className="text-right font-medium">
                                S/ {parseFloat(row.ingresos_generados).toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </ReportLayout>
    );
};

export default PopularPackagesReport;
