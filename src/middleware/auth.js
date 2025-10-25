import jwt from 'jsonwebtoken'
export function auth(req,res,next){
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ')? header.slice(7): null
  if(!token) return res.status(401).send({error:'Unauthorized'})
  try{ req.user = jwt.verify(token, process.env.JWT_SECRET); next() }catch{ return res.status(401).send({error:'Invalid token'}) }
}
