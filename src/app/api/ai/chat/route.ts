import { NextResponse } from 'next/server';
import { AiAnalysisService } from '@/services/aiAnalysisService';
import { verifyToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    
    // In production we'd verify token tightly
    const token = authHeader.split(' ')[1];
    const user = await verifyToken(token);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { applicationId, messages, newMessage } = await request.json();

    if (!applicationId || !newMessage) {
      return NextResponse.json({ success: false, error: 'Missing parameters' }, { status: 400 });
    }

    // Pass to service which leverages context from DB and makes LLM API requests
    const replyText = await AiAnalysisService.chatWithContext(
      applicationId, 
      messages || [], 
      newMessage
    );

    return NextResponse.json({ success: true, reply: replyText });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ success: false, error: 'Server Error processing AI' }, { status: 500 });
  }
}
