import express from 'express'
import { auth } from '../middleware/auth.js'
import { requireRole, ROLES } from '../middleware/roles.js'
import { exportJSON, exportCSV } from '../controllers/exportController.js'
const router = express.Router()
router.use(auth)
router.get('/json', requireRole(ROLES.OWNER), exportJSON)
router.get('/csv', requireRole(ROLES.OWNER), exportCSV)
export default router
