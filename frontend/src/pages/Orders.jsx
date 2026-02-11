import React, { useEffect, useState } from 'react';
import api from '../api';
import {
    Eye, CheckCircle, ChevronLeft, ChevronRight,
    ChevronsLeft, ChevronsRight, X
} from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await api.get('/orders', {
                params: {
                    page: currentPage,
                    limit: pageSize
                }
            });
            setOrders(response.data.data);
            setTotalRecords(response.data.total);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [currentPage, pageSize]);

    const viewDetails = async (id) => {
        try {
            const response = await api.get(`/orders/${id}`);
            setSelectedOrder(response.data);
        } catch (err) {
            console.error(err);
        }
    };

    const markComplete = async (id, e) => {
        e.stopPropagation();
        if (!confirm('Mark this order as complete?')) return;
        try {
            await api.patch(`/orders/${id}/complete`);
            fetchOrders();
            if (selectedOrder?.id === id) {
                viewDetails(id);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const totalPages = Math.ceil(totalRecords / pageSize);

    return (
        <div style={{ display: 'flex', gap: '2rem', minHeight: 'calc(100vh - 4rem)' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h1 style={{ marginBottom: '2rem' }}>Order Management</h1>
                <div className="glass" style={{ borderRadius: '12px', overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Total</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>Loading...</td></tr>
                                ) : orders.length === 0 ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>No orders found</td></tr>
                                ) : orders.map(order => (
                                    <tr key={order.id} onClick={() => viewDetails(order.id)} style={{ cursor: 'pointer' }}>
                                        <td style={{ fontSize: '0.8rem' }}>{order.id.substring(0, 8)}...</td>
                                        <td>{order.total.toLocaleString()}đ</td>
                                        <td>{new Date(order.order_date).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`status-pill status-${order.status}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={(e) => { e.stopPropagation(); viewDetails(order.id); }} style={{ background: 'transparent', color: 'var(--accent)' }}>
                                                <Eye size={18} />
                                            </button>
                                            {order.status !== 'completed' && (
                                                <button onClick={(e) => markComplete(order.id, e)} style={{ background: 'transparent', color: 'var(--success)' }}>
                                                    <CheckCircle size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Show</span>
                            <select
                                value={pageSize}
                                onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
                                style={{ background: 'var(--bg-dark)', color: 'white', border: '1px solid var(--border)', borderRadius: '4px', padding: '2px 4px' }}
                            >
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                                <option value={50}>50</option>
                            </select>
                            <span style={{ color: 'var(--text-muted)' }}>entries</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginRight: '1rem' }}>
                                Page {currentPage} of {totalPages || 1}
                            </span>
                            <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} style={{ background: 'transparent', color: currentPage === 1 ? 'var(--border)' : 'white', cursor: currentPage === 1 ? 'default' : 'pointer' }}>
                                <ChevronsLeft size={18} />
                            </button>
                            <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} style={{ background: 'transparent', color: currentPage === 1 ? 'var(--border)' : 'white', cursor: currentPage === 1 ? 'default' : 'pointer' }}>
                                <ChevronLeft size={18} />
                            </button>
                            <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage >= totalPages} style={{ background: 'transparent', color: currentPage >= totalPages ? 'var(--border)' : 'white', cursor: currentPage >= totalPages ? 'default' : 'pointer' }}>
                                <ChevronRight size={18} />
                            </button>
                            <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage >= totalPages} style={{ background: 'transparent', color: currentPage >= totalPages ? 'var(--border)' : 'white', cursor: currentPage >= totalPages ? 'default' : 'pointer' }}>
                                <ChevronsRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {selectedOrder && (
                <div className="glass" style={{ width: '400px', padding: '1.5rem', borderRadius: '12px', height: 'fit-content' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>Order Details</h3>
                        <button onClick={() => setSelectedOrder(null)} style={{ background: 'transparent', color: 'var(--text-muted)' }}>
                            <X size={20} />
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Customer</p>
                            <p>{selectedOrder.shipping_name}</p>
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Phone</p>
                            <p>{selectedOrder.shipping_phone}</p>
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-muted)' }}>Address</p>
                            <p>{selectedOrder.shipping_address}</p>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>
                            <p style={{ marginBottom: '1rem', fontWeight: 600 }}>Items</p>
                            {selectedOrder.items.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>{item.product_name} x{item.quantity}</span>
                                    <span>{(item.price * item.quantity).toLocaleString()}đ</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                            <span>Total</span>
                            <span style={{ color: 'var(--accent)' }}>{selectedOrder.total.toLocaleString()}đ</span>
                        </div>

                        {selectedOrder.status !== 'completed' && (
                            <button className="btn-success" onClick={(e) => markComplete(selectedOrder.id, e)} style={{ width: '100%', marginTop: '1.5rem' }}>
                                Mark as Completed
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;

