// src/app/api/test-db/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/db';

export async function GET(request: NextRequest) {
  console.log('🔧 Testing database connection...');
  
  try {
    const result = await query('SELECT NOW() as current_time, version() as postgres_version');
    
    console.log('✅ Database connection successful');
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connection successful',
      data: {
        currentTime: result.rows[0].current_time,
        postgresVersion: result.rows[0].postgres_version
      }
    });
    
  } catch (error: any) {
    console.error('❌ Database connection failed:', error);
    
    return NextResponse.json({ 
      success: false, 
      error: 'Database connection failed',
      details: error.message,
      envVars: {
        dbUser: process.env.DB_USER ? 'Set' : 'Not set',
        dbHost: process.env.DB_HOST ? 'Set' : 'Not set',
        dbName: process.env.DB_NAME ? 'Set' : 'Not set',
        dbPort: process.env.DB_PORT ? 'Set' : 'Not set',
        hasDbPassword: !!process.env.DB_PASSWORD
      }
    }, { status: 500 });
  }
}