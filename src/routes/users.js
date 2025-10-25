import express from 'express'
import { auth } from '../middleware/auth.js'
import { requireRole, ROLES } from '../middleware/roles.js'
import { listUsers, createUser, deleteUser } from '../controllers/usersController.js'
const router = express.Router()
router.use(auth)
router.get('/', requireRole(ROLES.OWNER), listUsers)
router.post('/', requireRole(ROLES.OWNER), createUser)
router.delete('/:id', requireRole(ROLES.OWNER), deleteUser)
export default router
