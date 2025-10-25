import { logger } from '../logger.js'
export function errorHandler(err, req, res, next){ logger.error(err.stack||String(err)); res.status(500).send({error:'Server error'}) }
