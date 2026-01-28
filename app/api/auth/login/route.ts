import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { phone_number, name, language } = await request.json();

    // Check if user exists
    let user = await query('SELECT * FROM users WHERE phone_number = $1', [phone_number]);

    if (user.rows.length === 0) {
      // Create new user
      const result = await query(
        `INSERT INTO users (phone_number, name, language, picture_mode)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [phone_number, name, language, false]
      );
      user = result;
    }

    return NextResponse.json({
      success: true,
      user: user.rows[0],
      message: 'Login successful',
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
