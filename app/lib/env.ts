// lib/env.ts
interface EnvironmentVariables {
  DB_USER: string;
  DB_HOST: string;
  DB_NAME: string;
  DB_PASSWORD: string;
  DB_PORT: string;
}

export const getEnv = (): EnvironmentVariables => {
  const required = ['DB_USER', 'DB_HOST', 'DB_NAME', 'DB_PASSWORD'];
  
  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  return {
    DB_USER: process.env.DB_USER!,
    DB_HOST: process.env.DB_HOST!,
    DB_NAME: process.env.DB_NAME!,
    DB_PASSWORD: process.env.DB_PASSWORD!,
    DB_PORT: process.env.DB_PORT || '5432',
  };
};