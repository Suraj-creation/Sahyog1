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

    // Get stats
    const completedJobsResult = await query(
      `SELECT COUNT(*) as count FROM job_allocations WHERE user_id = $1 AND status = 'completed'`,
      [user.id]
    );

    const activeJobsResult = await query(
      `SELECT COUNT(*) as count FROM job_allocations WHERE user_id = $1 AND status = 'allocated'`,
      [user.id]
    );

    const grievancesResult = await query(
      `SELECT COUNT(*) as count FROM grievances WHERE user_id = $1 AND status = 'open'`,
      [user.id]
    );

    const earningsResult = await query(
      `SELECT COALESCE(SUM(wo.wage_per_day * wo.duration_days), 0) as total
       FROM job_allocations ja
       JOIN work_opportunities wo ON ja.opportunity_id = wo.id
       WHERE ja.user_id = $1 AND ja.status = 'completed'`,
      [user.id]
    );

    return NextResponse.json({
      user,
      stats: {
        completedJobs: parseInt(completedJobsResult.rows[0].count),
        activeJobs: parseInt(activeJobsResult.rows[0].count),
        openGrievances: parseInt(grievancesResult.rows[0].count),
        totalEarnings: parseInt(earningsResult.rows[0].total),
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard' },
      { status: 500 }
    );
  }
}
