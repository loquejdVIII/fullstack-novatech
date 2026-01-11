import express from 'express'
import contactController from '../controllers/contact.controller.js'

const router = express.Router()

// POST /api/contact -> delega en contactController.sendContact
router.post('/contact', contactController.sendContact)

export default router
