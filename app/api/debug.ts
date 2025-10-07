// pages/api/debug.ts
import { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log('🔧 Debug API called');
  
  res.status(200).json({
    message: 'API is working!',
    timestamp: new Date().toISOString(),
    environment: {
      nodeEnv: process.env.NODE_ENV,
      dbUser: process.env.DB_USER ? 'Set' : 'Not set',
      dbHost: process.env.DB_HOST ? 'Set' : 'Not set',
      dbName: process.env.DB_NAME ? 'Set' : 'Not set',
      dbPort: process.env.DB_PORT ? 'Set' : 'Not set',
      hasDbPassword: !!process.env.DB_PASSWORD
    }
  });
}