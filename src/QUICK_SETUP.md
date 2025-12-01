# Quick Setup Guide

## Immediate Use (Demo Mode)

✅ **The app works right now!** No setup required.

The app runs in demo mode with visual placeholder maps. All features and UI work perfectly.

## Enable Real Google Maps (Optional)

### Step 1: Get API Key

1. Visit [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Create a new project (or select existing)
3. Enable these APIs:
   - **Maps JavaScript API**
   - **Places API** 
   - **Geocoding API**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy your API key

### Step 2: Add API Key

1. Open `/config.ts` in your code editor
2. Find line 9:
   ```typescript
   apiKey: "YOUR_API_KEY_HERE",
   ```
3. Replace `YOUR_API_KEY_HERE` with your actual API key:
   ```typescript
   apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
   ```
4. Save the file

### Step 3: Verify

Reload the app. You should now see:
- ✅ Real Google Maps
- ✅ Places Autocomplete working
- ✅ Current location detection
- ✅ Interactive map controls

## That's It!

No environment variables, no build configuration, no deployment needed. Just paste your key and go.

## Troubleshooting

### Maps not loading?
- Check that your API key is correct
- Verify all 3 APIs are enabled in Google Cloud Console
- Make sure there are no extra spaces in the API key

### API Key Restrictions (Optional)
For production use, you can restrict your API key:
- **Application restrictions**: HTTP referrers
- **API restrictions**: Only enable the 3 APIs listed above

---

Need help? Check `/config.ts` for the configuration file.
