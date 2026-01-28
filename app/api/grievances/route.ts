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

    // Get grievances
    const result = await query(
      `SELECT * FROM grievances WHERE user_id = $1 ORDER BY created_at DESC`,
      [user.id]
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching grievances:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grievances' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { phone, title, description, category } = await request.json();

    // Get user
    const userResult = await query('SELECT * FROM users WHERE phone_number = $1', [phone]);
    if (userResult.rows.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const user = userResult.rows[0];

    // Create grievance
    const result = await query(
      `INSERT INTO grievances (user_id, title, description, category, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [user.id, title, description, category, 'open']
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error creating grievance:', error);
    return NextResponse.json(
      { error: 'Failed to create grievance' },
      { status: 500 }
    );
  }
}
