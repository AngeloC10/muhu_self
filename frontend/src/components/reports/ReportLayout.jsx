import React from 'react';
import { Printer } from 'lucide-react';

const ReportLayout = ({ title, children, filters, filterSummary }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="report-layout">
      {/* Header & Controls */}
      <div className="report-controls">
        <div className="report-title">
          <h2>{title}</h2>
          <p>Genera e imprime este reporte</p>
        </div>

        <div className="report-actions">
          {filters}
          <button
            onClick={handlePrint}
            className="btn-print"
          >
            <Printer size={18} />
            Imprimir
          </button>
        </div>
      </div>

      {/* Report Content (Printable Area) */}
      <div className="report-content-wrapper">
        <div className="report-printable-area">
          {/* Print Header (Visible only on print or if desired) */}
          <div className="print-header">
            <h1>Muhu Travel - {title}</h1>
            <p>Fecha de generación: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</p>
            {filterSummary && (
              <p style={{ fontSize: '0.875rem', color: '#4a5568', marginTop: '0.5rem', fontStyle: 'italic' }}>
                Filtros aplicados: {filterSummary}
              </p>
            )}
          </div>

          {children}

          {/* Print Footer */}
          <div className="print-footer">
            <p>Generado por Sistema Muhu Travel</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportLayout;
