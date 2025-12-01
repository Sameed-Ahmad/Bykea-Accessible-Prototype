# How to Add Your Google Maps API Key

## The Simple Way

1. **Open** `/config.ts`
2. **Find** line 11 (it says `apiKey: "YOUR_API_KEY_HERE",`)
3. **Replace** `YOUR_API_KEY_HERE` with your actual API key
4. **Save** the file

That's it! The app will automatically detect your key and switch from demo mode to real Google Maps.

## Example

**Before:**
```typescript
apiKey: "YOUR_API_KEY_HERE",
```

**After:**
```typescript
apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
```

## Don't Have an API Key Yet?

Get one for free:

1. Go to https://console.cloud.google.com/google/maps-apis
2. Create a new project
3. Enable these 3 APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials → API Key
5. Copy the key and paste it in `/config.ts`

## Using Demo Mode?

No problem! The app works perfectly without an API key. It shows visual placeholder maps with all features working.

---

**That's all you need to know!**
