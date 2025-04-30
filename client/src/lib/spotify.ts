/**
 * Spotify API integration utilities
 * 
 * For now this is a simple utility file but it could be expanded to include
 * more advanced Spotify integration in the future, such as:
 * - Handling authentication with Spotify
 * - Fetching podcast details
 * - Creating custom players with the Spotify Web Playback SDK
 */

/**
 * Extracts the Spotify episode ID from a full Spotify URL
 */
export function getSpotifyEpisodeId(spotifyUrl: string): string {
  // Example URL: https://open.spotify.com/episode/1ezdL2LcfszVeIyHFB1MWZ
  try {
    const url = new URL(spotifyUrl);
    const pathParts = url.pathname.split('/');
    if (pathParts.length >= 3 && pathParts[1] === 'episode') {
      return pathParts[2];
    }
  } catch (error) {
    console.error('Invalid Spotify URL', error);
  }
  
  // Return a default episode ID or the original URL if parsing fails
  return spotifyUrl;
}

/**
 * Creates an embed URL for a Spotify episode
 */
export function createSpotifyEmbedUrl(episodeId: string): string {
  return `https://open.spotify.com/embed/episode/${episodeId}?utm_source=generator`;
}

/**
 * Formats a podcast duration in seconds to a readable format
 */
export function formatPodcastDuration(durationInSeconds: number): string {
  const minutes = Math.floor(durationInSeconds / 60);
  const seconds = durationInSeconds % 60;
  
  return `${minutes} min${seconds > 0 ? ` ${seconds} sec` : ''}`;
}
