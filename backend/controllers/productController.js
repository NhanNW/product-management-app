const { readData, writeData } = require('../models/productModel');


exports.getAllProducts = (req, res) => {
    try {
        let products = readData(); 
        

        const { search, category } = req.query;

        if (category) {
            products = products.filter(p => 
                p.category.toLowerCase() === category.toLowerCase()
            );
        }

        if (search) {
            products = products.filter(p => 
                p.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Lỗi Server" });
    }
};

exports.getProductById = (req, res) => {
    const products = readData();
    const product = products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
        return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }
    res.json(product);
};

exports.createProduct = (req, res) => {
    const products = readData();
    const { name, category, price, image, stock } = req.body;


    if (!name || !category || price === undefined || stock === undefined) {
        return res.status(400).json({ message: "Không được thiếu field" });
    }
    if (Number(price) <= 0 || Number(stock) < 0) {
        return res.status(400).json({ message: "Price > 0 và Stock >= 0" });
    }

    const newProduct = {
        id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
        name, category, price: Number(price), image, stock: Number(stock)
    };

    products.push(newProduct);
    writeData(products);
    res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {
    let products = readData();
    const index = products.findIndex(p => p.id === parseInt(req.params.id));

    if (index === -1) return res.status(404).json({ message: "Không tìm thấy sản phẩm để cập nhật" });

    products[index] = { ...products[index], ...req.body, id: products[index].id };
    writeData(products);
    res.json(products[index]);
};

exports.deleteProduct = (req, res) => {
    let products = readData();
    const newProducts = products.filter(p => p.id !== parseInt(req.params.id));
    
    if (products.length === newProducts.length) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm để xóa" });
    }

    writeData(newProducts);
    res.json({ message: "Xóa thành công" });
};