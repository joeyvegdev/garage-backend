import Customer from '../models/Customer.js'
export async function listCustomers(req,res){
  const { q } = req.query
  const filter = q ? { $or:[ {name:new RegExp(q,'i')}, {email:new RegExp(q,'i')}, {phone:new RegExp(q,'i')} ] } : {}
  const customers = await Customer.find(filter).sort({createdAt:-1})
  res.send(customers)
}
export async function createCustomer(req,res){ const c = await Customer.create(req.body); res.status(201).send(c) }
