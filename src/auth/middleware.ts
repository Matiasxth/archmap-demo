import { verifyToken } from './jwt.js';
import { findUserById } from '../db/users.js';
import type { AuthUser } from './types.js';

export async function authenticate(req: any, res: any, next: any) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Missing token' });

  const payload = verifyToken(token);
  const user = await findUserById(payload.userId);
  req.user = user;
  next();
}

export function requireRole(role: string) {
  return (req: any, res: any, next: any) => {
    if (req.user?.role !== role) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}
