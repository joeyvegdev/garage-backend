import express from 'express'
import { auth } from '../middleware/auth.js'
import { requireRole, ROLES } from '../middleware/roles.js'
import { listCustomers, createCustomer } from '../controllers/customersController.js'
const router = express.Router()
router.use(auth)
router.get('/', listCustomers)
router.post('/', requireRole(ROLES.OWNER, ROLES.ADMIN), createCustomer)
export default router
