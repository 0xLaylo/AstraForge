import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    { id: '1', name: 'Agent 1', status: 'active' },
    { id: '2', name: 'Agent 2', status: 'idle' },
  ]);
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ id: '3', ...body });
}

