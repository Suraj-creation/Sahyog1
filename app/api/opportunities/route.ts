import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const phone = request.nextUrl.searchParams.get('phone');

    // Get user
    const userResult = await query('SELECT * FROM users WHERE phone_number = $1', [phone]);
    if (userResult.rows.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const user = userResult.rows[0];

    // Get opportunities near user location
    let opportunities = [];
    if (user.latitude && user.longitude) {
      const result = await query(
        `SELECT * FROM work_opportunities 
         WHERE status = 'active'
         ORDER BY created_at DESC LIMIT 10`
      );
      opportunities = result.rows;
    } else {
      const result = await query(
        `SELECT * FROM work_opportunities WHERE status = 'active' ORDER BY created_at DESC LIMIT 10`
      );
      opportunities = result.rows;
    }

    return NextResponse.json(opportunities);
  } catch (error) {
    console.error('Error fetching opportunities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch opportunities' },
      { status: 500 }
    );
  }
}
