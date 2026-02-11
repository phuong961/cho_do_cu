import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Users, Package, ShoppingCart, LogOut } from 'lucide-react';

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('admin_user');
        navigate('/login');
    };

    const linkStyle = ({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: '8px',
        textDecoration: 'none',
        color: isActive ? 'white' : 'var(--text-muted)',
        background: isActive ? 'var(--primary)' : 'transparent',
        transition: 'all 0.2s ease'
    });

    return (
        <div className="glass" style={{
            width: 'var(--sidebar-width)',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            padding: '2rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            borderRight: '1px solid var(--border)'
        }}>
            <div style={{ padding: '0 1rem' }}>
                <h2 style={{ fontSize: '1.25rem', color: 'var(--accent)', fontWeight: 700 }}>CHO DO CU</h2>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Admin Panel</p>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                <NavLink to="/users" style={linkStyle}>
                    <Users size={20} />
                    <span>Users</span>
                </NavLink>
                <NavLink to="/orders" style={linkStyle}>
                    <ShoppingCart size={20} />
                    <span>Orders</span>
                </NavLink>
                <NavLink to="/products" style={linkStyle}>
                    <Package size={20} />
                    <span>Products</span>
                </NavLink>
            </nav>

            <button onClick={handleLogout} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                color: 'var(--text-muted)',
                background: 'transparent',
                marginTop: 'auto'
            }}>
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
