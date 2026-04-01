import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { phone, otp_code } = await request.json();

    // Mock check if OTP is correct (123456)
    if (otp_code === '123456') {
      return NextResponse.json({ verified: true });
    } else {
      return NextResponse.json({ verified: false, error: 'Invalid OTP' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}
