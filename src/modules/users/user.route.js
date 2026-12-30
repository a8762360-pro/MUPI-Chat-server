import { Router } from 'express';
import { verifyFirebaseToken } from '../../Middleeare/verifyFirebaseToken.js';
import { userController } from './user.controller.js';

const usersRouter = Router();

// POST /users
usersRouter.post('/', verifyFirebaseToken, userController.createUser);

// GET /users
usersRouter.get('/', verifyFirebaseToken, userController.getUsers);

// GET /users/role/:id
usersRouter.get('/role/:id', verifyFirebaseToken, userController.getUserRoleById);

// GET /users/:email
usersRouter.get('/:email', userController.getUserByEmail);

// GET /users/friend/:idCard
usersRouter.get('/friend/:idCard', verifyFirebaseToken, userController.getUserByIdCard);

export default usersRouter;