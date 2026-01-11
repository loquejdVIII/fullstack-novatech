import express from 'express'
import cors from 'cors'
import contactRoutes from './routes/contact.routes.js'

// Crear instancia de Express
const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Rutas
app.use('/api', contactRoutes)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Exportar la app
export default app
