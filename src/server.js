import 'dotenv/config'
import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import helmet from 'helmet'
import { connectDB } from './db.js'
import { errorHandler } from './middleware/errorHandler.js'
import { logger } from './logger.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import customerRoutes from './routes/customers.js'
import jobRoutes from './routes/jobs.js'
import exportRoutes from './routes/export.js'

const app = express()
app.use(helmet())
app.use(express.json({ limit: '10mb' }))
app.use(morgan('dev'))
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }))

app.get('/api/health', (req,res)=> res.send({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/export', exportRoutes)

app.use(errorHandler)

const port = process.env.PORT || 4000
connectDB(process.env.MONGODB_URI).then(()=>{
  app.listen(port, ()=> logger.info(`Backend listening on :${port}`))
}).catch(err=>{ logger.error(`Mongo error ${err.message}`); process.exit(1) })
