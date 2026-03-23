import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);


    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        image: '',
        stock: ''
    });


    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axiosClient.get(`/products/${id}`);
                setProduct(res.data);
                setFormData(res.data); 
            } catch (err) {
                alert("Không tìm thấy sản phẩm!");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

 
    const handleUpdate = async () => {
        try {
            await axiosClient.put(`/products/${id}`, formData);
            alert("Cập nhật thành công!");
            setProduct(formData);
            setIsEditing(false);
        } catch {
            alert("Cập nhật thất bại!");
        }
    };

    if (loading) return <h2 style={{ padding: "40px" }}>Loading...</h2>;
    if (!product) return <h2 style={{ padding: "40px" }}>Không có dữ liệu</h2>;

    return (
        <div style={{ padding: "40px", background: "#f4f6f8", minHeight: "100vh" }}>

           
            <button 
                onClick={() => navigate('/')}
                style={{
                    marginBottom: '20px',
                    padding: '8px 15px',
                    background: '#3498db',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                }}
            >
                ⬅ Back to Home
            </button>

            <div style={{
                background: "#fff",
                padding: "30px",
                borderRadius: "12px",
                maxWidth: "600px",
                margin: "auto",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
            }}>

                {isEditing ? (
                    <>
                        <h2>✏️ Edit Product</h2>

                        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" style={inputStyle} />
                        <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" style={inputStyle} />
                        <input name="price" value={formData.price} onChange={handleChange} placeholder="Price" style={inputStyle} />
                        <input name="image" value={formData.image} onChange={handleChange} placeholder="Image URL" style={inputStyle} />
                        <input name="stock" value={formData.stock} onChange={handleChange} placeholder="Stock" style={inputStyle} />

                       
                        {formData.image && (
                            <img src={formData.image} alt="" width="100%" style={{ marginTop: "10px", borderRadius: "8px" }} />
                        )}

                        <div style={{ marginTop: "15px" }}>
                            <button onClick={handleUpdate} style={saveBtn}>💾 Save</button>
                            <button onClick={() => setIsEditing(false)} style={cancelBtn}>❌ Cancel</button>
                        </div>
                    </>
                ) : (
                    <>
                        <img 
                            src={product.image} 
                            width="100%" 
                            style={{ borderRadius: "10px" }}
                            alt=""
                        />

                        <h2 style={{ marginTop: "20px" }}>{product.name}</h2>

                        <p><b>Category:</b> {product.category}</p>
                        <p><b>Price:</b> <span style={{ color: "green" }}>${product.price}</span></p>
                        <p><b>Stock:</b> {product.stock}</p>

                        <button onClick={() => setIsEditing(true)} style={editBtn}>
                            ✏️ Edit
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
};

const editBtn = {
    marginTop: "15px",
    padding: "10px 15px",
    background: "#f39c12",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
};

const saveBtn = {
    padding: "10px 15px",
    background: "#27ae60",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer"
};

const cancelBtn = {
    padding: "10px 15px",
    background: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
};

export default ProductDetail;