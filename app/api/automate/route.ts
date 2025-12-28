import { NextRequest, NextResponse } from 'next/server';
import { VideoGenerator } from '@/lib/videoGenerator';
import { SocialMediaPoster } from '@/lib/socialMediaPoster';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, duration = 30, style = 'educational', platforms } = body;

    if (!topic || !platforms || platforms.length === 0) {
      return NextResponse.json(
        { error: 'Topic and platforms are required' },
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

    const poster = new SocialMediaPoster({
      platforms,
      credentials: {}
    });

    const results = await poster.postToAll(
      video.url,
      video.caption,
      video.hashtags
    );

    return NextResponse.json({
      success: true,
      video,
      videoData,
      postingResults: results
    });
  } catch (error) {
    console.error('Automation error:', error);
    return NextResponse.json(
      { error: 'Failed to automate video generation and posting', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
