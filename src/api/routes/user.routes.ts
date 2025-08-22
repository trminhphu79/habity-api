import { Router } from 'express';
import { User } from '../../models/user.model';

export function usersRouters() {
    const router = Router();

    router.get('/user', async (_req, res, next) => {
        try {
            const users = await User.findAll({ limit: 100, order: [['createdAt', 'DESC']] });
            res.json(users);
        } catch (e) { next(e); }
    });

    return router
}