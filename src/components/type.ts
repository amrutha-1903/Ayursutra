// src/types.ts
export type UserRole = 'admin' | 'doctor' | 'patient';
export type Language = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ml' | 'bn' | 'gu' | 'mr' | 'or';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  language?: Language;
}
