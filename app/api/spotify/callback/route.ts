import { NextResponse } from 'next/server';
import { SPOTIFY_REDIRECT_URI } from '../auth';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    // Spotify redirects back with ?error=... when the user cancels or the app config is wrong
    const spotifyError = searchParams.get('error');
    return NextResponse.json(
      {
        error: spotifyError
          ? `Spotify returned an error: ${spotifyError}`
          : 'No code provided. Start from /spotify-auth instead of opening this URL directly.',
      },
      { status: 400 }
    );
  }

  const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(
        `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
      ).toString('base64')}`,
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: SPOTIFY_REDIRECT_URI,
    }),
  });

  const data = await tokenResponse.json();
  if (!tokenResponse.ok || !data.refresh_token) {
    return NextResponse.json(
      { error: 'Spotify did not return a refresh token', details: data },
      { status: 400 }
    );
  }

  // Display the refresh token on the page
  return new Response(
    `
    <html>
      <body>
        <h1>Your Refresh Token:</h1>
        <p>${data.refresh_token}</p>
        <p>Add it as SPOTIFY_REFRESH_TOKEN in .env.local and in your Vercel project settings.</p>
      </body>
    </html>
  `,
    {
      headers: {
        'Content-Type': 'text/html',
      },
    }
  );
}
