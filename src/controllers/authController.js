import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
export async function login(req,res){
  const { email, password } = req.body
  const user = await User.findOne({ email, isActive:true })
  if(!user) return res.status(400).send({error:'Invalid credentials'})
  const ok = await bcrypt.compare(password, user.passwordHash||'')
  if(!ok) return res.status(400).send({error:'Invalid credentials'})
  const token = jwt.sign({ id:user._id, role:user.role, name:user.firstName }, process.env.JWT_SECRET, { expiresIn:'7d' })
  res.send({ token, user:{ id:user._id, role:user.role, name:user.firstName, email:user.email } })
}
export async function bootstrapOwner(req,res){
  const count = await User.countDocuments({ role:'OWNER' })
  if(count>0) return res.status(400).send({error:'Owner already exists'})
  const { firstName,lastName,email,password,phone } = req.body
  const hash = await bcrypt.hash(password, 10)
  const user = await User.create({ firstName,lastName,email,passwordHash:hash,role:'OWNER',phone })
  res.send({ ok:true, id:user._id })
}
