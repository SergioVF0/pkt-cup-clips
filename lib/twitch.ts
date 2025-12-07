// lib/twitch.ts

const CLIENT_ID = process.env.TWITCH_CLIENT_ID;
const CLIENT_SECRET = process.env.TWITCH_CLIENT_SECRET;

async function getAccessToken() {
  if (!CLIENT_ID || !CLIENT_SECRET) return null;
  try {
    const params = new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: 'client_credentials'
    });
    const response = await fetch(`https://id.twitch.tv/oauth2/token?${params.toString()}`, { method: 'POST' });
    const data = await response.json();
    return data.access_token;
  } catch (e) {
    return null;
  }
}

export async function getTwitchClipData(clipId: string) {
  try {
    const token = await getAccessToken();
    if (!token) return null;

    const response = await fetch(`https://api.twitch.tv/helix/clips?id=${clipId}`, {
      headers: { 'Client-ID': CLIENT_ID!, 'Authorization': `Bearer ${token}` },
      cache: 'no-store'
    });

    const data = await response.json();
    if (!data.data || data.data.length === 0) return null;

    return data.data[0];
  } catch (error) {
    console.error("Error Twitch API:", error);
    return null;
  }
}