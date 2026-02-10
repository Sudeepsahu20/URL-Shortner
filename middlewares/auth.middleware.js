import { validateUserToken } from '../utils/token.js';

export async function authenticationMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
    console.log("AUTH HEADER:", req.headers.authorization)
  if (!authHeader) {
    return next();
  }

  if (!authHeader.startsWith('Bearer')) {
    return res
      .status(400)
      .json({ error: 'Authorization must start with Bearer' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = await validateUserToken(token);
    console.log("payload data",payload);
    req.user = payload; 
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
