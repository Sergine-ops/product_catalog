require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

async function run() {
	const mongoUri = process.env.MONGODB_URI;
	if (!mongoUri) {
		throw new Error('MONGODB_URI is not set in environment variables');
	}
	await mongoose.connect(mongoUri);

	const sampleProducts = [
		{ name: 'Wireless Headphones', price: 79.99, category: 'Electronics', image: 'https://via.placeholder.com/300x200?text=Headphones' },
		{ name: 'Bluetooth Speaker', price: 49.99, category: 'Electronics', image: 'https://via.placeholder.com/300x200?text=Speaker' },
		{ name: 'Graphic T-Shirt', price: 19.99, category: 'Clothing', image: 'https://via.placeholder.com/300x200?text=T-Shirt' },
		{ name: 'Running Shoes', price: 59.99, category: 'Clothing', image: 'https://via.placeholder.com/300x200?text=Shoes' },
		{ name: 'Smart Watch', price: 129.99, category: 'Electronics', image: 'https://via.placeholder.com/300x200?text=Watch' },
		{ name: 'Denim Jacket', price: 69.99, category: 'Clothing', image: 'https://via.placeholder.com/300x200?text=Jacket' },
		{ name: 'USB-C Charger', price: 24.99, category: 'Electronics', image: 'https://via.placeholder.com/300x200?text=Charger' },
		{ name: 'Laptop Backpack', price: 39.99, category: 'Accessories', image: 'https://via.placeholder.com/300x200?text=Backpack' },
		{ name: 'Sunglasses', price: 14.99, category: 'Accessories', image: 'https://via.placeholder.com/300x200?text=Sunglasses' },
		{ name: 'Hoodie', price: 34.99, category: 'Clothing', image: 'https://via.placeholder.com/300x200?text=Hoodie' },
	];

	await Product.deleteMany({});
	await Product.insertMany(sampleProducts);
	console.log('Database seeded with sample products');
	await mongoose.disconnect();
}

run().catch((err) => {
	console.error(err);
	process.exit(1);
}); 