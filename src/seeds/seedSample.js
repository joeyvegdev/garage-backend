import 'dotenv/config'
import { connectDB } from '../db.js'
import Customer from '../models/Customer.js'
import User from '../models/User.js'
import Job from '../models/Job.js'
import bcrypt from 'bcrypt'
const run = async () => {
  await connectDB(process.env.MONGODB_URI)
  const tech = await User.findOneAndUpdate({ email:'tech@example.com' }, { firstName:'Taylor', lastName:'Tech', role:'TECH', isActive:true, passwordHash: await bcrypt.hash('123456',10) }, { upsert:true, new:true })
  await User.findOneAndUpdate({ email:'admin@example.com' }, { firstName:'Ava', lastName:'Admin', role:'ADMIN', isActive:true, passwordHash: await bcrypt.hash('123456',10) }, { upsert:true, new:true })
  const cust = await Customer.create({ name:'Smith Family', email:'smith@example.com', phone:'555-1212', address:{ line1:'12 Main St', city:'Branchburg', state:'NJ', zip:'08876' } })
  await Job.create({ customer:cust._id, jobType:'REPAIR', description:'Door off track', location:'12 Main St, Branchburg, NJ', startTime:new Date(Date.now()+3600e3), endTime:new Date(Date.now()+7200e3), assigned:[tech._id], status:'SCHEDULED', estimatedCost:180 })
  console.log('Sample data seeded.'); process.exit(0)
}
run()
