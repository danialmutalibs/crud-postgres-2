// src/app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../lib/db';

export async function GET(request: NextRequest) {
  try {
    console.log('🔧 GET /api/users called');
    
    const result = await query('SELECT * FROM users ORDER BY id DESC');
    
    return NextResponse.json(result.rows);
  } catch (error: any) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users', details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, role } = body;
    
    const result = await query(
      'INSERT INTO users (name, email, phone, role) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, phone, role]
    );
    
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error: any) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to create user', details: error.message },
      { status: 500 }
    );
  }
}