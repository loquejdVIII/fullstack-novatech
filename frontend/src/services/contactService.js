// Envía el formulario de contacto al backend
export async function sendContact(payload) {
  const apiUrl = import.meta.env.VITE_API_URL
  const url = `${apiUrl}/api/contact`
  
  console.log('[contactService] API URL:', apiUrl)
  console.log('[contactService] URL completa:', url)
  console.log('[contactService] Enviando contacto:', payload)
  
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    
    console.log('[contactService] Status de respuesta:', res.status)
    console.log('[contactService] Headers:', res.headers)
    
    const data = await res.json()
    console.log('[contactService] Datos recibidos:', data)
    
    if (!res.ok) {
      console.error('[contactService] Error en respuesta:', res.statusText, data)
      throw new Error(data.error || res.statusText || 'Error desconocido')
    }
    
    return data
  } catch (error) {
    console.error('[contactService] Error en la solicitud:', error.message)
    throw error
  }
}
