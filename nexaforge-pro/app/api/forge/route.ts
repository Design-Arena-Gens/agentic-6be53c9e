import { NextRequest, NextResponse } from 'next/server';
import { forgeEngine } from '@/lib/agents/forge-engine';

export async function POST(request: NextRequest) {
  try {
    const { userInput } = await request.json();

    if (!userInput || typeof userInput !== 'string') {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    const result = await forgeEngine(userInput);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Forge API error:', error);
    return NextResponse.json(
      { error: 'Failed to build website' },
      { status: 500 }
    );
  }
}
