import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { phone, email, password } = await request.json();

    if (!phone || !password) {
      return NextResponse.json({ success: false, error: 'Phone and password are required' }, { status: 400 });
    }

    // Check existing
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { phone },
          ...(email ? [{ email }] : [])
        ]
      }
    });

    if (existingUser) {
      return NextResponse.json({ success: false, error: 'User already exists' }, { status: 400 });
    }

    // Hash & Create
    const passwordHash = await hashPassword(password);
    
    // Default to OWNER for public registration
    const user = await prisma.user.create({
      data: {
        phone,
        email: email || null,
        passwordHash,
        userType: 'OWNER'
      }
    });

    return NextResponse.json({ success: true, user_id: user.id });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}
