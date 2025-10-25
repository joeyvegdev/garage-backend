import 'dotenv/config'
import { connectDB } from '../db.js'
import User from '../models/User.js'
import bcrypt from 'bcrypt'
const run = async () => {
  await connectDB(process.env.MONGODB_URI)
  const count = await User.countDocuments({ role:'OWNER' })
  if(count>0){ console.log('Owner exists'); process.exit(0) }
  const passwordHash = await bcrypt.hash('123456', 10)
  const u = await User.create({ firstName:'Owner', lastName:'KJK', email:'owner@example.com', role:'OWNER', phone:'908-555-5555', passwordHash })
  console.log('Owner created:', u.email); process.exit(0)
}
run()
