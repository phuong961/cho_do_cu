import React, { useEffect, useState } from 'react';
import api from '../api';
import {
    Trash2, ToggleLeft, ToggleRight, Eye, Search, X,
    ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight
} from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [activeImage, setActiveImage] = useState(null);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);

    useEffect(() => {
        if (selectedProduct) {
            setActiveImage(selectedProduct.image);
        } else {
            setActiveImage(null);
        }
    }, [selectedProduct]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await api.get('/products', {
                params: {
                    page: currentPage,
                    limit: pageSize,
                    search: searchTerm
                }
            });
            setProducts(response.data.data);
            setTotalRecords(response.data.total);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [currentPage, pageSize]);

    // Debounced search
    useEffect(() => {
        const delaySearch = setTimeout(() => {
            if (currentPage !== 1) {
                setCurrentPage(1);
            } else {
                fetchProducts();
            }
        }, 500);
        return () => clearTimeout(delaySearch);
    }, [searchTerm]);

    const toggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'inactive' : 'active';

        setProducts(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
        if (selectedProduct?.id === id) {
            setSelectedProduct(prev => ({ ...prev, status: newStatus }));
        }

        try {
            await api.patch(`/products/${id}/status`, { status: newStatus });
        } catch (err) {
            console.error(err);
            setProducts(prev => prev.map(p => p.id === id ? { ...p, status: currentStatus } : p));
            if (selectedProduct?.id === id) {
                setSelectedProduct(prev => ({ ...prev, status: currentStatus }));
            }
            alert('Failed to update status');
        }
    };

    const deleteProduct = async (id) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            fetchProducts();
            if (selectedProduct?.id === id) {
                setSelectedProduct(null);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const getImageUrl = (img) => {
        if (!img) return '';
        return img.startsWith('http') ? img : `http://localhost:5001${img.startsWith('/') ? '' : '/'}${img}`;
    };

    const totalPages = Math.ceil(totalRecords / pageSize);

    return (
        <div style={{ display: 'flex', gap: '2rem', minHeight: 'calc(100vh - 4rem)' }}>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1>Product Management</h1>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by product name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                                borderRadius: '10px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border)',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                    </div>
                </div>

                <div className="glass" style={{ borderRadius: '12px', overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Category</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>Loading...</td></tr>
                                ) : products.length === 0 ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>No products found</td></tr>
                                ) : products.map(product => (
                                    <tr key={product.id} onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
                                        <td style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <img
                                                src={getImageUrl(product.image)}
                                                alt={product.name}
                                                style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                                            />
                                            <span style={{
                                                maxWidth: '200px',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}>
                                                {product.name}
                                            </span>
                                        </td>
                                        <td>{product.price.toLocaleString()}đ</td>
                                        <td>{product.category}</td>
                                        <td>
                                            <span className={`status-pill status-${product.status || 'active'}`}>
                                                {product.status || 'active'}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.75rem' }} onClick={(e) => e.stopPropagation()}>
                                                <button onClick={() => setSelectedProduct(product)} style={{ background: 'transparent', color: 'var(--accent)' }}>
                                                    <Eye size={18} />
                                                </button>
                                                <button onClick={() => toggleStatus(product.id, product.status || 'active')} style={{ background: 'transparent', color: product.status === 'inactive' ? 'var(--text-muted)' : 'var(--success)' }}>
                                                    {product.status === 'inactive' ? <ToggleLeft size={20} /> : <ToggleRight size={20} />}
                                                </button>
                                                <button onClick={() => deleteProduct(product.id)} style={{ background: 'transparent', color: 'var(--danger)' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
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

            {selectedProduct && (
                <div className="glass" style={{ width: '450px', padding: '2rem', borderRadius: '16px', height: 'fit-content', position: 'sticky', top: '2rem', maxHeight: 'calc(100vh - 4rem)', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>Product Details</h3>
                        <button onClick={() => setSelectedProduct(null)} style={{ background: 'transparent', color: 'var(--text-muted)' }}>
                            <X size={24} />
                        </button>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <img
                            src={getImageUrl(activeImage)}
                            alt={selectedProduct.name}
                            style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '1rem' }}
                        />

                        {/* Thumbnails */}
                        {selectedProduct.images && selectedProduct.images.length > 1 && (
                            <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                {[selectedProduct.image, ...selectedProduct.images.filter(img => img !== selectedProduct.image)].map((img, index) => (
                                    <img
                                        key={index}
                                        src={getImageUrl(img)}
                                        alt={`${selectedProduct.name} - ${index}`}
                                        onClick={() => setActiveImage(img)}
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            objectFit: 'cover',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            border: activeImage === img ? '2px solid var(--accent)' : '1px solid var(--border)',
                                            opacity: activeImage === img ? 1 : 0.6,
                                            transition: 'all 0.2s'
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Product Name</p>
                            <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{selectedProduct.name}</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Price</p>
                                <p style={{ color: 'var(--accent)', fontWeight: 600 }}>{selectedProduct.price.toLocaleString()}đ</p>
                            </div>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Status</p>
                                <span className={`status-pill status-${selectedProduct.status || 'active'}`}>
                                    {selectedProduct.status || 'active'}
                                </span>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>General Info</p>
                            <div style={{ gridTemplateColumns: '1fr 1fr', display: 'grid', gap: '0.75rem', fontSize: '0.9rem' }}>
                                <div><span style={{ color: 'var(--text-muted)' }}>Category:</span> {selectedProduct.category}</div>
                                <div><span style={{ color: 'var(--text-muted)' }}>Usage:</span> {selectedProduct.usage}</div>
                                <div><span style={{ color: 'var(--text-muted)' }}>Brand:</span> {selectedProduct.brand}</div>
                                <div><span style={{ color: 'var(--text-muted)' }}>Condition:</span> {selectedProduct.condition}</div>
                                <div><span style={{ color: 'var(--text-muted)' }}>Origin:</span> {selectedProduct.origin}</div>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Seller Info</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                                <div><span style={{ color: 'var(--text-muted)' }}>Seller:</span> {selectedProduct.seller}</div>
                                <div><span style={{ color: 'var(--text-muted)' }}>Phone:</span> {selectedProduct.phone}</div>
                                <div><span style={{ color: 'var(--text-muted)' }}>Address:</span> {selectedProduct.address}</div>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Description</p>
                            <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-main)' }}>
                                {selectedProduct.description || 'No description provided.'}
                            </p>
                        </div>

                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right', marginTop: '1rem' }}>
                            ID: {selectedProduct.id} | Created: {new Date(selectedProduct.created_at).toLocaleString()}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
