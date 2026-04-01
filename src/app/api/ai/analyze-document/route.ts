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

    // For file handling, we assume the client passed file data via Form or base64 
    // to be relayed to the AI Vision model. Right now we mock the blob passing.
    const { documentName, documentType } = await request.json();

    if (!documentType) {
      return NextResponse.json({ success: false, error: 'Missing document type' }, { status: 400 });
    }

    const payload = await AiAnalysisService.analyzeDocument(documentName, documentType);

    return NextResponse.json({ success: true, result: payload });
  } catch (error) {
    console.error("Analysis API error:", error);
    return NextResponse.json({ success: false, error: 'Server Error processing Document via AI' }, { status: 500 });
  }
}
