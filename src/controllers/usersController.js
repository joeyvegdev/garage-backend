import User from '../models/User.js'
import bcrypt from 'bcrypt'
export async function listUsers(req,res){ const users = await User.find().select('-passwordHash'); res.send(users) }
export async function createUser(req,res){
  const { firstName,lastName,email,role,phone,password } = req.body
  const passwordHash = await bcrypt.hash(password, 10)
  const u = await User.create({ firstName,lastName,email,role,phone,passwordHash })
  res.status(201).send({ id:u._id })
}
export async function deleteUser(req,res){ await User.findByIdAndDelete(req.params.id); res.send({ok:true}) }
