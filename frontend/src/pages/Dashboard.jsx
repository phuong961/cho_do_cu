import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
    const token = localStorage.getItem('token');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <main style={{
                marginLeft: 'var(--sidebar-width)',
                flex: 1,
                padding: '2rem',
                minHeight: '100vh',
                backgroundColor: 'var(--bg-dark)'
            }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Dashboard;
