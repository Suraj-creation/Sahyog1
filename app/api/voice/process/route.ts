import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { command, phone } = await request.json();

    // Get user
    const userResult = await query('SELECT * FROM users WHERE phone_number = $1', [phone]);
    if (userResult.rows.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const user = userResult.rows[0];
    let response = '';

    // Process voice commands
    if (command.toLowerCase().includes('नौकरी') || command.toLowerCase().includes('job')) {
      response = 'आपके पास 5 नई नौकरियां उपलब्ध हैं। क्या आप आवेदन करना चाहते हैं?';
    } else if (command.toLowerCase().includes('शिकायत') || command.toLowerCase().includes('grievance')) {
      response = 'आप अपनी शिकायत दर्ज कर सकते हैं। कृपया समस्या का विवरण दें।';
    } else if (command.toLowerCase().includes('कौशल') || command.toLowerCase().includes('skill')) {
      response = 'आपके लिए 3 कौशल प्रशिक्षण मॉड्यूल उपलब्ध हैं। कौन सा सीखना चाहते हैं?';
    } else if (command.toLowerCase().includes('स्थिति') || command.toLowerCase().includes('status')) {
      response = 'आपने 2 काम पूरे किए हैं और ₹1000 कमाए हैं।';
    } else {
      response = 'मुझे समझ नहीं आया। कृपया दोबारा कहें।';
    }

    // Save conversation
    await query(
      `INSERT INTO conversations (user_id, message_type, user_message, ai_response, language, confidence_score)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [user.id, 'voice', command, response, user.language, 0.85]
    );

    return NextResponse.json({
      response,
      language: user.language,
      confidence: 0.85,
    });
  } catch (error) {
    console.error('Voice processing error:', error);
    return NextResponse.json(
      { error: 'Voice processing failed' },
      { status: 500 }
    );
  }
}
