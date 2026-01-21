
import { NextResponse } from 'next/server';
export const runtime = 'edge';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const localUrl = searchParams.get('url');

    if (!localUrl) {
        return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    try {
        // Extract Tweet ID
        const tweetIdMatch = localUrl.match(/(?:twitter|x)\.com\/(?:.+)\/status\/(\d+)/);
        const tweetId = tweetIdMatch ? tweetIdMatch[1] : null;

        if (!tweetId) {
            return NextResponse.json({ error: 'Invalid Twitter/X URL' }, { status: 400 });
        }
        const response = await fetch(`https://api.fxtwitter.com/status/${tweetId}`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; XDownloader/1.0; +http://xdownloader.app)'
            }
        });

        if (!response.ok) {
            return NextResponse.json({ error: 'Failed to fetch tweet info' }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching tweet:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
