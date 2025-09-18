import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name must be less than 255 characters'),
  email: z.string().email('Invalid email format').max(255, 'Email must be less than 255 characters'),
});

export const userIdSchema = z.object({
  id: z.string().uuid('Invalid UUID format'),
});