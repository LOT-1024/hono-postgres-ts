import { v4 as uuidv4 } from 'uuid';
import pool from '../config/database.js';
import type { User, CreateUserRequest } from '../types/index.js';
import { AppError, handleDatabaseError } from '../utils/errorHandler.js';

export class UserService {
  async getAllUsers(): Promise<User[]> {
    try {
      const query = `
        SELECT uuid as id, name, email, created_at as "createdAt"
        FROM users 
        ORDER BY created_at DESC
      `;
      
      const result = await pool.query(query);
      return result.rows;
    } catch (error) {
      throw handleDatabaseError(error);
    }
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      
      const uuid = uuidv4();
      const query = `
        INSERT INTO users (uuid, name, email, created_at, updated_at)
        VALUES ($1, $2, $3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        RETURNING uuid as id, name, email, created_at as "createdAt"
      `;
      
      const values = [uuid, userData.name, userData.email];
      const result = await client.query(query, values);
      
      await client.query('COMMIT');
      
      if (result.rows.length === 0) {
        throw new AppError('Failed to create user', 500);
      }
      
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw handleDatabaseError(error);
    } finally {
      client.release();
    }
  }

  async deleteUser(userId: string): Promise<void> {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      
      const query = 'DELETE FROM users WHERE uuid = $1';
      const result = await client.query(query, [userId]);
      
      if (result.rowCount === 0) {
        throw new AppError('User not found', 404);
      }
      
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      if (error instanceof AppError) {
        throw error;
      }
      throw handleDatabaseError(error);
    } finally {
      client.release();
    }
  }

  async getUserById(userId: string): Promise<User | null> {
    try {
      const query = `
        SELECT uuid as id, name, email, created_at as "createdAt"
        FROM users 
        WHERE uuid = $1
      `;
      
      const result = await pool.query(query, [userId]);
      return result.rows[0] || null;
    } catch (error) {
      throw handleDatabaseError(error);
    }
  }
}