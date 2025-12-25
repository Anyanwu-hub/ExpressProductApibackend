const products = [];
let currentId = 1;

// GET all products
const getProducts = (req, res) => {
    res.status(200).json(products);
};

// GET single product
const getProduct = (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
};

// CREATE product
const createProduct = (req, res) => {
    const product = {
        id: currentId++,
        name: req.body.name,
        quantity: req.body.quantity,
        price: req.body.price
    };

    products.push(product);
    res.status(201).json(product);
};

// UPDATE product
const updateProduct = (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    products[index] = {
        ...products[index],
        ...req.body
    };

    res.status(200).json(products[index]);
};

// DELETE product
const deleteProduct = (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    products.splice(index, 1);
    res.status(200).json({ message: 'Product deleted successfully' });
};

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
};
