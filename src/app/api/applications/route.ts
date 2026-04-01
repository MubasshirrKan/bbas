import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    
    const token = authHeader.split(' ')[1];
    const user = await verifyToken(token);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const applications = await prisma.buildingApplication.findMany({
      where: { ownerId: user.id },
      include: {
        documents: true,
        workflowStages: true
      },
      orderBy: { createdDate: 'desc' }
    });

    return NextResponse.json({ success: true, applications });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    
    const token = authHeader.split(' ')[1];
    const user = await verifyToken(token);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const data = await request.json();

    // Create a new application
    const app = await prisma.buildingApplication.create({
      data: {
        applicationNumber: `RAJ-${Date.now().toString().slice(-4)}`,
        ownerId: user.id,
        projectName: data.projectName || 'Untitled Project',
        status: 'PENDING'
      }
    });

    return NextResponse.json({ success: true, application: app });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}
