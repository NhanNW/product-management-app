import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';

const ProductForm = ({ onProductAdded }) => {
    const [formData, setFormData] = useState({
        name: '', category: 'Laptop', price: '', image: '', stock: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post('/products', formData);
            alert("Thêm sản phẩm thành công!");
            setFormData({ name: '', category: 'Laptop', price: '', image: '', stock: '' }); 
            onProductAdded(); 
        } catch (error) {
            alert("Lỗi: " + (error.response?.data?.message || "Không thể thêm sản phẩm"));
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd' }}>
            <h3>Thêm sản phẩm mới</h3>
            <input type="text" placeholder="Tên sản phẩm" value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} required /><br/>
            
            <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                <option value="Laptop">Laptop</option>
                <option value="Phone">Phone</option>
            </select><br/>

            <input type="number" placeholder="Giá" value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})} required /><br/>

            <input type="text" placeholder="URL hình ảnh" value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})} /><br/>

            <input type="number" placeholder="Số lượng tồn" value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})} required /><br/>

            <button type="submit" style={{ marginTop: '10px', background: 'green', color: 'white' }}>Lưu sản phẩm</button>
        </form>
    );
};

export default ProductForm;