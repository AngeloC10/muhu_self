import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SalesReport from '../components/reports/SalesReport';
import PopularPackagesReport from '../components/reports/PopularPackagesReport';
import ClientsReport from '../components/reports/ClientsReport';
import PendingReport from '../components/reports/PendingReport';
import { BarChart3, Package, Users, Clock } from 'lucide-react';
import './Reports.css';

const ReportsPage = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('ventas');

    const tabs = [
        { id: 'ventas', label: 'Ventas', icon: BarChart3 },
        { id: 'paquetes', label: 'Paquetes Populares', icon: Package },
        { id: 'clientes', label: 'Clientes', icon: Users },
        { id: 'pendientes', label: 'Pendientes', icon: Clock },
    ];

    const renderReport = () => {
        switch (activeTab) {
            case 'ventas': return <SalesReport />;
            case 'paquetes': return <PopularPackagesReport />;
            case 'clientes': return <ClientsReport />;
            case 'pendientes': return <PendingReport />;
            default: return <SalesReport />;
        }
    };

    return (
        <div className="page-wrapper">
            <Header user={user} onLogout={onLogout} />
            <div className="page-content">
                <div className="container">
                    <div className="reports-container">
                        <div className="reports-header">
                            <h1>Reportes</h1>
                            <p>Visualiza e imprime reportes clave del negocio.</p>
                        </div>

                        {/* Tabs Navigation */}
                        <div className="reports-tabs">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                                    >
                                        <Icon size={18} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Active Report Area */}
                        <div className="animate-fadeIn">
                            {renderReport()}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ReportsPage;
