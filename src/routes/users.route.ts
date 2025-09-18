import { Hono } from 'hono';
import { UserController } from '../controllers/users.controller.js';

const userRoutes = new Hono();
const userController = new UserController();

// GET /users - Get all users
userRoutes.get('/', (c) => userController.getAllUsers(c));

// GET /users/:id - Get user by ID
userRoutes.get('/:id', (c) => userController.getUserById(c));

// POST /users - Create a new user
userRoutes.post('/', (c) => userController.createUser(c));

// DELETE /users/:id - Delete a user
userRoutes.delete('/:id', (c) => userController.deleteUser(c));

export default userRoutes;