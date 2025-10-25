import mongoose from 'mongoose'
import { logger } from './logger.js'
export async function connectDB(uri){
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 })
  logger.info('MongoDB connected')
}
