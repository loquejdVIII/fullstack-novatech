import { useState } from 'react'
import { sendContact } from '../../services/contactService'

function Contact() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('[Contact] Iniciando envío del formulario')
    console.log('[Contact] Email:', email)
    console.log('[Contact] Mensaje:', message)
    
    setLoading(true)
    setSuccess(null)
    setError(null)

    try {
      console.log('[Contact] Llamando a sendContact...')
      const res = await sendContact({ email, message })
      console.log('[Contact] Respuesta recibida:', res)
      setSuccess(res.message || 'Mensaje enviado correctamente')
      // Limpiar formulario en éxito
      setEmail('')
      setMessage('')
    } catch (err) {
      console.error('[Contact] Error capturado:', err)
      console.error('[Contact] Mensaje de error:', err.message)
      setError(err.message || 'Error enviando el mensaje')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contacto">
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Tu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          placeholder="Mensaje"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <button type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
      </form>

      {success && <p style={{ color: 'green', fontWeight: 'bold' }}>✓ {success}</p>}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>✗ {error}</p>}
    </section>
  )
}

export default Contact
