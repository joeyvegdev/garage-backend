import express from 'express'
import { auth } from '../middleware/auth.js'
import { requireRole, ROLES } from '../middleware/roles.js'
import { listJobs, getJob, createJob, updateJob, deleteJob, technicianUpdate } from '../controllers/jobsController.js'
const router = express.Router()
router.use(auth)
router.get('/', listJobs)
router.get('/:id', getJob)
router.post('/', requireRole(ROLES.OWNER, ROLES.ADMIN), createJob)
router.put('/:id', requireRole(ROLES.OWNER, ROLES.ADMIN), updateJob)
router.delete('/:id', requireRole(ROLES.OWNER, ROLES.ADMIN), deleteJob)
router.patch('/:id/tech', requireRole(ROLES.TECH), technicianUpdate)
export default router
