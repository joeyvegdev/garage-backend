import Job from '../models/Job.js'
import Customer from '../models/Customer.js'
import User from '../models/User.js'
import { sendMail } from '../utils/mailer.js'
export async function listJobs(req,res){
  const { from,to,tech,type,status } = req.query
  const q = {}
  if(from||to) q.startTime = {}
  if(from) q.startTime.$gte = new Date(from)
  if(to) q.startTime.$lte = new Date(to)
  if(type) q.jobType = type
  if(status) q.status = status
  if(tech) q.assigned = tech
  const jobs = await Job.find(q).populate('customer').populate('assigned','firstName lastName email role')
  res.send(jobs)
}
export async function getJob(req,res){
  const job = await Job.findById(req.params.id).populate('customer').populate('assigned','firstName lastName email role')
  if(!job) return res.status(404).send({error:'Not found'})
  res.send(job)
}
export async function createJob(req,res){
  const { customerId, customer, jobType, description, startTime, endTime, assigned=[], notes, estimatedCost, location } = req.body
  let custId = customerId
  if(!custId && customer){ const c = await Customer.create(customer); custId = c._id }
  const job = await Job.create({ customer:custId, jobType, description, startTime, endTime, assigned, notes, estimatedCost, location, createdBy:req.user.id })
  const techs = await User.find({ _id:{ $in: assigned } })
  await Promise.all(techs.map(t=> sendMail(t.email, 'New Job Assigned', `You have a ${jobType} on ${new Date(startTime).toLocaleString()}`)))
  res.status(201).send(job)
}
export async function updateJob(req,res){
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new:true })
  if(!job) return res.status(404).send({error:'Not found'})
  res.send(job)
}
export async function deleteJob(req,res){ await Job.findByIdAndDelete(req.params.id); res.send({ok:true}) }
export async function technicianUpdate(req,res){
  const allowed = {}; if('status' in req.body) allowed.status = req.body.status; if('notes' in req.body) allowed.notes = req.body.notes
  const job = await Job.findOneAndUpdate({ _id:req.params.id, assigned:req.user.id }, allowed, { new:true })
  if(!job) return res.status(404).send({error:'Not found or not assigned to you'})
  res.send(job)
}
