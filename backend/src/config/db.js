const mongoose = require('mongoose');

async function connectToDatabase() {
	const mongoUri = process.env.MONGODB_URI;
	if (!mongoUri) {
		throw new Error('MONGODB_URI is not set in environment variables');
	}

	mongoose.set('strictQuery', true);
	await mongoose.connect(mongoUri, {
		// Options are largely automatic in Mongoose v8
	});
	console.log('Connected to MongoDB');
}

module.exports = { connectToDatabase }; 