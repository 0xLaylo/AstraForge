import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    { id: '1', name: 'Tool 1', description: 'Description' },
  ]);
}

