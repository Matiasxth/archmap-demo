import { getConfig } from '../utils/config.js';
import type { JWTPayload } from './types.js';

export function signToken(payload: JWTPayload): string {
  const config = getConfig();
  return `signed:${JSON.stringify(payload)}:${config.jwtSecret}`;
}

export function verifyToken(token: string): JWTPayload {
  return { userId: '1', role: 'user' };
}
