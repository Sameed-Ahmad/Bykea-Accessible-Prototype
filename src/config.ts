// Google Maps API Configuration
//
// TO ENABLE REAL GOOGLE MAPS:
// 1. Get your API key from: https://console.cloud.google.com/google/maps-apis
// 2. Enable these APIs: Maps JavaScript API, Places API, Geocoding API
// 3. Replace 'YOUR_API_KEY_HERE' below with your actual API key
// 4. Save this file

export const GOOGLE_MAPS_CONFIG = {
  // 🔑 ADD YOUR GOOGLE MAPS API KEY HERE:
  apiKey: "AIzaSyBtJYi8yqwPi1J_BiZ-Aa_xTeFmNSGiKl0",

  // Default map settings (Karachi, Pakistan)
  defaultCenter: {
    lat: 24.8607,
    lng: 67.0011,
  },
  defaultZoom: 15,

  // Required libraries
  libraries: ["places", "geometry"] as const,

  // Demo mode (automatic - shows placeholder maps when no API key)
  get useDemoMode() {
    return (
      this.apiKey === "YOUR_API_KEY_HERE" ||
      this.apiKey.length === 0
    );
  },
};

// Helper function
export function isGoogleMapsConfigured(): boolean {
  return (
    GOOGLE_MAPS_CONFIG.apiKey !== "YOUR_API_KEY_HERE" &&
    GOOGLE_MAPS_CONFIG.apiKey.length > 0
  );
}