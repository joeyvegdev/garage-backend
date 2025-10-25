import { stringify } from 'csv-stringify'
import Job from '../models/Job.js'
import User from '../models/User.js'
import Customer from '../models/Customer.js'
export async function exportJSON(req,res){
  const [jobs, users, customers] = await Promise.all([ Job.find().lean(), User.find().lean(), Customer.find().lean() ])
  res.setHeader('Content-Type','application/json'); res.send({ jobs, users, customers })
}
export async function exportCSV(req,res){
  const jobs = await Job.find().populate('customer').populate('assigned','email').lean()
  const rows = jobs.map(j=>({ id:j._id, type:j.jobType, status:j.status, customer:j.customer?.name||'', start:j.startTime, end:j.endTime, assigned:(j.assigned||[]).map(a=>a.email).join(','), cost:j.estimatedCost||'' }))
  res.setHeader('Content-Type','text/csv'); res.setHeader('Content-Disposition','attachment; filename="jobs.csv"')
  stringify(rows, { header:true }).pipe(res)
}
