export const ROLES = { OWNER:'OWNER', ADMIN:'ADMIN', TECH:'TECH' }
export function requireRole(...allowed){ return (req,res,next)=>{
  if(!req.user?.role || !allowed.includes(req.user.role)) return res.status(403).send({error:'Forbidden'})
  next()
}}