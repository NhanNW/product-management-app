import React, { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import AddProduct from '../components/AddProduct';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');

    const navigate = useNavigate();

  
    const fetchProducts = async (searchVal = '', categoryVal = '') => {
        try {
            setLoading(true);
            const res = await axiosClient.get('/products', {
                params: { search: searchVal, category: categoryVal }
            });
            setProducts(res.data);
        } catch (err) {
            console.error("Lỗi kết nối Backend");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchProducts(searchTerm, filterCategory);
    }, [searchTerm, filterCategory]);


    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleRowClick = (id) => {
        navigate(`/products/${id}`);
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (window.confirm("Xác nhận xóa sản phẩm này?")) {
            try {
                await axiosClient.delete(`/products/${id}`);
                fetchProducts(searchTerm, filterCategory);
            } catch {
                alert("Xóa thất bại!");
            }
        }
    };

    return (
        <div style={{ padding: '30px', background: '#f4f6f8', minHeight: '100vh' }}>
            

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
            }}>
                <h1 style={{ color: '#2c3e50' }}> Product Management</h1>
            </div>


            <div style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '20px',
                background: '#fff',
                padding: '15px',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
                <input
                    placeholder="🔍 Search product..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '6px',
                        border: '1px solid #ccc'
                    }}
                />

                <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    style={{
                        padding: '10px',
                        borderRadius: '6px',
                        border: '1px solid #ccc'
                    }}
                >
                    <option value="">All</option>
                    <option value="Phone">Phone</option>
                    <option value="Laptop">Laptop</option>
                </select>
            </div>

            <AddProduct onProductAdded={() => fetchProducts(searchTerm, filterCategory)} />


            <div style={{
                background: '#fff',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
                {loading ? (
                    <p style={{ padding: '20px' }}>Loading...</p>
                ) : (
                    <table width="100%" style={{ borderCollapse: 'collapse' }}>
                        <thead style={{ background: '#2c3e50', color: '#fff' }}>
                            <tr>
                                <th style={{ padding: '12px' }}>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? products.map(p => (
                                <tr
                                    key={p.id}
                                    onClick={() => handleRowClick(p.id)}
                                    style={{
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        borderBottom: '1px solid #eee',
                                        transition: '0.2s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f1f1f1'}
                                    onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                                >
                                    <td style={{ padding: '10px' }}>
                                        <img 
                                            src={p.image} 
                                            alt={p.name} 
                                            width="60" 
                                            height="60"
                                            style={{ borderRadius: '6px', objectFit: 'cover' }}
                                        />
                                    </td>
                                    <td style={{ fontWeight: 'bold', color: '#3498db' }}>{p.name}</td>
                                    <td>{p.category}</td>
                                    <td style={{ color: '#e67e22', fontWeight: 'bold' }}>
                                        ${p.price}
                                    </td>
                                    <td>{p.stock}</td>
                                    <td>
                                        <button
                                            onClick={(e) => handleDelete(e, p.id)}
                                            style={{
                                                padding: '5px 10px',
                                                border: 'none',
                                                background: '#e74c3c',
                                                color: '#fff',
                                                borderRadius: '5px',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" style={{ padding: '20px' }}>
                                        Không tìm thấy sản phẩm
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default HomePage;