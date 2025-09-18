export interface User {
  id?: number;
  uuid: string;
  name: string;
  email: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface CreateUserRequest {
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}

export interface UsersResponse {
  users: User[];
}