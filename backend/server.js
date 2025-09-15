require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectToDatabase } = require('./src/config/db');

const productRoutes = require('./src/routes/products');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
	res.json({ status: 'OK', message: 'Product Catalog API' });
});

const PORT = process.env.PORT || 5000;

connectToDatabase()
	.then(() => {
		app.listen(PORT, () => {
			console.log(`Server running on port ${PORT}`);
		});
	})
	.catch((error) => {
		console.error('Failed to start server due to DB connection error:', error);
		process.exit(1);
	}); 