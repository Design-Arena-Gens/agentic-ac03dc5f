import { NextRequest, NextResponse } from 'next/server';
import { SocialMediaPoster } from '@/lib/socialMediaPoster';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoUrl, caption, hashtags, platforms } = body;

    if (!videoUrl || !caption || !platforms || platforms.length === 0) {
      return NextResponse.json(
        { error: 'Video URL, caption, and platforms are required' },
        { status: 400 }
      );
    }

    const poster = new SocialMediaPoster({
      platforms,
      credentials: {}
    });

    const results = await poster.postToAll(videoUrl, caption, hashtags || []);

    return NextResponse.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Social media posting error:', error);
    return NextResponse.json(
      { error: 'Failed to post to social media', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
