export class AppError extends Error {
  statusCode: number;
  
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export const handleDatabaseError = (error: any) => {
  if (error.code === '23505') { // Unique violation
    if (error.constraint?.includes('email')) {
      return new AppError('Email already exists', 409);
    }
    return new AppError('Resource already exists', 409);
  }
  
  if (error.code === '23503') { // Foreign key violation
    return new AppError('Referenced resource does not exist', 400);
  }
  
  if (error.code === '23502') { // Not null violation
    return new AppError('Required field is missing', 400);
  }
  
  return new AppError('Database error occurred', 500);
};