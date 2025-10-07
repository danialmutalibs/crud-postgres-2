// src/app/api/debug/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  console.log('🔧 Debug API called');
  
  return NextResponse.json({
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