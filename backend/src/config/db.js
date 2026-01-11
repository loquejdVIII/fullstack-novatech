import mongoose from 'mongoose'

const connectDB = async () => {
	try {
		const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/novatech'
		console.log('[db] Conectando a MongoDB:', mongoUri)
		await mongoose.connect(mongoUri)
		console.log('✅ MongoDB conectado')
	} catch (error) {
		console.error('❌ Error conectando a MongoDB:', error.message)
		process.exit(1)
	}
}

export default connectDB