import { authenticate, requireRole } from '../auth/index.js';
import { UserService } from '../services/user.service.js';

const userService = new UserService();

export const userRoutes = {
  getUser: [authenticate, async (req: any, res: any) => {
    const user = await userService.getUser(req.params.id);
    res.json(user);
  }],
  register: [async (req: any, res: any) => {
    const result = await userService.register(req.body);
    res.json(result);
  }],
  deleteUser: [authenticate, requireRole('admin'), async (req: any, res: any) => {
    res.json({ deleted: true });
  }],
};
