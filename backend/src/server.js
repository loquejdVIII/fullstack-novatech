import app from './app.js'
import connectDB from './config/db.js'

// Conectar a la base de datos
connectDB()

// Puerto del servidor
const PORT = process.env.PORT || 3001

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`)
})
