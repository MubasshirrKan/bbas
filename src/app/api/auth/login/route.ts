import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { comparePassword, signToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { emailPhone, password } = await request.json();

    if (!emailPhone || !password) {
      return NextResponse.json({ success: false, error: 'Email/Phone and password are required' }, { status: 400 });
    }

    // Check existing
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { phone: emailPhone },
          { email: emailPhone }
        ]
      }
    });

    if (!user) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
    }

    const isValid = await comparePassword(password, user.passwordHash);
    
    if (!isValid) {
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
    }

    // Create JWT
    const token = await signToken({
      id: user.id,
      email: user.email,
      phone: user.phone,
      userType: user.userType
    });

    return NextResponse.json({ 
      success: true, 
      token, 
      user: { id: user.id, email: user.email, phone: user.phone, userType: user.userType } 
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}
