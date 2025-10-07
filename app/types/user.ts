// types/user.ts
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: 'user' | 'admin' | 'moderator';
  created_at?: string;
}

export interface UserFormData {
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin' | 'moderator';
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}