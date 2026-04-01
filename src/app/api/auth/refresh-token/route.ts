import { NextResponse } from 'next/server';
import { verifyToken, signToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { old_token } = await request.json();

    if (!old_token) {
      return NextResponse.json({ success: false, error: 'No token provided' }, { status: 400 });
    }

    const payload = await verifyToken(old_token);
    
    if (!payload) {
      return NextResponse.json({ success: false, error: 'Invalid or expired token' }, { status: 401 });
    }

    // Give a new token
    const newToken = await signToken({
      id: payload.id,
      email: payload.email,
      phone: payload.phone,
      userType: payload.userType
    });

    return NextResponse.json({ token: newToken });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}
