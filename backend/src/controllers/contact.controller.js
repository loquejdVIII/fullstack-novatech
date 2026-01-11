/**
 * contact.controller.js
 * Controller que valida y persiste contactos en MongoDB.
 */

import Contact from '../models/Contact.js'

const isValidEmail = (email) => {
	return typeof email === 'string' && /^\S+@\S+\.\S+$/.test(email)
}

const sendContact = async (req, res) => {
	try {
		console.log('[contact.controller] Solicitud POST recibida')
		console.log('[contact.controller] req.body:', req.body)
		
		const { email, message } = req.body || {}
		console.log('[contact.controller] Email extraído:', email)
		console.log('[contact.controller] Mensaje extraído:', message)
		
		// Validación básica
		const emailValido = isValidEmail(email)
		const mensajeValido = typeof message === 'string' && message.trim() !== ''
		
		console.log('[contact.controller] Email válido:', emailValido)
		console.log('[contact.controller] Mensaje válido:', mensajeValido)
		
		if (!emailValido || !mensajeValido) {
			console.log('[contact.controller] Validación fallida. Retornando error 400')
			return res.status(400).json({ error: 'email and message are required and must be valid' })
		}

		// Crear nuevo contacto en MongoDB
		const nuevoContacto = new Contact({
			email,
			message,
		})

		await nuevoContacto.save()
		console.log('[contact.controller] Contacto guardado exitosamente en MongoDB')

		return res.status(201).json({
			success: true,
			message: 'Contacto recibido y guardado',
			data: nuevoContacto,
		})
	} catch (error) {
		console.error('[contact.controller] Error al guardar contacto:', error.message)
		return res.status(500).json({
			success: false,
			error: 'Error al procesar el contacto',
			details: error.message,
		})
	}
}

export default { sendContact }
