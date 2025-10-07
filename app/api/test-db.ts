// pages/api/test-db.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const result = await query('SELECT NOW() as current_time');
    res.status(200).json({ 
      success: true, 
      currentTime: result.rows[0].current_time,
      message: 'Database connection successful' 
    });
  } catch (error: any) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
}