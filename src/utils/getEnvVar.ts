// Simple utility to get Google Maps API key from config file
import { GOOGLE_MAPS_CONFIG } from '../config';

export async function getGoogleMapsApiKey(): Promise<string> {
  return GOOGLE_MAPS_CONFIG.apiKey;
}
