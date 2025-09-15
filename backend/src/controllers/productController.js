const Product = require('../models/Product');

// GET /api/products
// Supports filters: q (name search), category, maxPrice
async function getProducts(req, res) {
	try {
		const { q, category, maxPrice } = req.query;

		const filter = {};
		if (q && q.trim().length > 0) {
			filter.name = { $regex: q.trim(), $options: 'i' };
		}
		if (category && category.trim().length > 0) {
			filter.category = category.trim();
		}
		if (maxPrice && !Number.isNaN(Number(maxPrice))) {
			filter.price = { $lte: Number(maxPrice) };
		}

		const products = await Product.find(filter).sort({ createdAt: -1 });
		res.json(products);
	} catch (error) {
		console.error('Error fetching products', error);
		res.status(500).json({ message: 'Server error fetching products' });
	}
}

// POST /api/products
async function createProduct(req, res) {
	try {
		const { name, price, category, image } = req.body;
		if (!name || price == null || !category) {
			return res.status(400).json({ message: 'name, price, and category are required' });
		}
		const newProduct = await Product.create({ name, price, category, image });
		res.status(201).json(newProduct);
	} catch (error) {
		console.error('Error creating product', error);
		res.status(500).json({ message: 'Server error creating product' });
	}
}

module.exports = { getProducts, createProduct }; 