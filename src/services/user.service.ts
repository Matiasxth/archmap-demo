import { findUserById, createUser } from '../db/index.js';
import { signToken } from '../auth/index.js';
import type { AuthUser } from '../auth/types.js';

export class UserService {
  async getUser(id: string): Promise<AuthUser> {
    return findUserById(id);
  }

  async register(data: Omit<AuthUser, 'id'>): Promise<{ user: AuthUser; token: string }> {
    const user = await createUser(data);
    const token = signToken({ userId: user.id, role: user.role });
    return { user, token };
  }
}
