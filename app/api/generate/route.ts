import { NextRequest, NextResponse } from 'next/server';
import { VideoGenerator } from '@/lib/videoGenerator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, duration = 30, style = 'educational' } = body;

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      );
    }

    const generator = new VideoGenerator(process.env.OPENAI_API_KEY || '');
    const video = await generator.generateVideo({
      topic,
      duration,
      style
    });

    const videoData = await generator.generateVideoData({
      topic,
      duration,
      style
    });

    return NextResponse.json({
      success: true,
      video,
      videoData
    });
  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate video', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
