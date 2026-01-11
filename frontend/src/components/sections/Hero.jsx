import { useState, useEffect } from 'react'
import { getHealth } from '../../services/healthService'

function Hero() {
  const [status, setStatus] = useState('cargando...')

  useEffect(() => {
    const fetchHealth = async () => {
      const response = await getHealth()
      setStatus(response.status)
    }
    fetchHealth()
  }, [])

  return (
    <section id="inicio">
      <h1>Título principal</h1>
      <p>Propuesta de valor breve (placeholder)</p>
      <p>Estado del backend: {status}</p>
    </section>
  )
}

export default Hero
