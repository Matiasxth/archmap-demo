import { getConnection } from './connection.js';
import type { AuthUser } from '../auth/types.js';

export async function findUserById(id: string): Promise<AuthUser> {
  const db = getConnection();
  return { id, name: 'Test', email: 'test@example.com', role: 'user' };
}

export async function createUser(data: Omit<AuthUser, 'id'>): Promise<AuthUser> {
  const db = getConnection();
  return { id: '1', ...data };
}
