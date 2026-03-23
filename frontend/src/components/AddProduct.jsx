import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';

const AddProduct = ({ onProductAdded }) => {
    const [formData, setFormData] = useState({
        name: '', category: 'Laptop', price: 0, image: '', stock: 0
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post('/products', formData);
            alert("Thêm thành công!");
            onProductAdded(); 
        } catch (err) {
            alert("Lỗi: " + err.response?.data?.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '15px' }}>
            <h3>Thêm sản phẩm mới</h3>
            <input placeholder="Tên" onChange={e => setFormData({...formData, name: e.target.value})} required />
            <select onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="Laptop">Laptop</option>
                <option value="Phone">Phone</option>
            </select>
            <input type="number" placeholder="Giá" onChange={e => setFormData({...formData, price: e.target.value})} required />
            <input placeholder="Link ảnh" onChange={e => setFormData({...formData, image: e.target.value})} />
            <input type="number" placeholder="Số lượng" onChange={e => setFormData({...formData, stock: e.target.value})} required />
            <button type="submit">Lưu sản phẩm</button>
        </form>
    );
};

export default AddProduct;