import type { Context } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { UserService } from '../services/users.service.js';
import { createUserSchema, userIdSchema } from '../utils/validation.js';
import { AppError } from '../utils/errorHandler.js';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async getAllUsers(c: Context) {
    try {
      const users = await this.userService.getAllUsers();
      
      return c.json({
        users
      });
    } catch (error) {
      if (error instanceof AppError) {
        throw new HTTPException(error.statusCode as any, { message: error.message });
      }
      
      console.error('Get users error:', error);
      throw new HTTPException(500, { message: 'Internal server error' });
    }
  }

  async createUser(c: Context) {
    try {
      const body = await c.req.json();
      
      // Validate request body
      const validationResult = createUserSchema.safeParse(body);
      if (!validationResult.success) {
        throw new HTTPException(400, {
          message: 'Validation failed',
          cause: validationResult.error.issues
        });
      }

      const user = await this.userService.createUser(validationResult.data);
      
      return c.json(user, 201);
    } catch (error) {
      if (error instanceof HTTPException) {
        throw error;
      }
      
      if (error instanceof AppError) {
        throw new HTTPException(error.statusCode as any, { message: error.message });
      }
      
      console.error('Create user error:', error);
      throw new HTTPException(500, { message: 'Internal server error' });
    }
  }

  async deleteUser(c: Context) {
    try {
      const userId = c.req.param('id');
      
      // Validate UUID format
      const validationResult = userIdSchema.safeParse({ id: userId });
      if (!validationResult.success) {
        throw new HTTPException(400, {
          message: 'Invalid user ID format',
          cause: validationResult.error.issues
        });
      }

      await this.userService.deleteUser(userId);
      
      return c.json({
        message: 'User deleted successfully'
      });
    } catch (error) {
      if (error instanceof HTTPException) {
        throw error;
      }
      
      if (error instanceof AppError) {
        throw new HTTPException(error.statusCode as any, { message: error.message });
      }
      
      console.error('Delete user error:', error);
      throw new HTTPException(500, { message: 'Internal server error' });
    }
  }

  async getUserById(c: Context) {
    try {
      const userId = c.req.param('id');
      
      // Validate UUID format
      const validationResult = userIdSchema.safeParse({ id: userId });
      if (!validationResult.success) {
        throw new HTTPException(400, {
          message: 'Invalid user ID format',
          cause: validationResult.error.issues
        });
      }

      const user = await this.userService.getUserById(userId);
      
      if (!user) {
        throw new HTTPException(404, { message: 'User not found' });
      }
      
      return c.json(user);
    } catch (error) {
      if (error instanceof HTTPException) {
        throw error;
      }
      
      if (error instanceof AppError) {
        throw new HTTPException(error.statusCode as any, { message: error.message });
      }
      
      console.error('Get user error:', error);
      throw new HTTPException(500, { message: 'Internal server error' });
    }
  }
}