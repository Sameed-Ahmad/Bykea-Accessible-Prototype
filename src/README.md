# Bykea Accessible App - Ride Hailing & Parcel Delivery for Pakistan

A high-fidelity mobile prototype of the Bykea app redesigned with comprehensive accessibility features for individuals with disabilities in Pakistan.

## 🚀 Quick Start

### Running the App

The app works immediately in **Demo Mode** with visual placeholder maps. To enable real Google Maps:

1. Open `/config.ts`
2. Replace `YOUR_API_KEY_HERE` with your Google Maps API key
3. Save the file

### Getting a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Create a new project or select an existing one
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Copy the API key to `/config.ts`

## ✨ Features

### Accessibility Features
- **Multimodal Feedback**: Visual + Haptic + Audio feedback on all interactions
- **Dual Language Support**: Full English and Urdu (اردو) support
- **Voice Assistant**: Text-to-speech for all screens and interactions
- **High Contrast Mode**: Enhanced visibility for users with visual impairments
- **Reduced Motion**: Option to reduce animations
- **Large Touch Targets**: All buttons and interactive elements are accessibility-sized
- **Emergency SOS**: Quick access to emergency services with location sharing

### Core Features
- **Ride Hailing**: Book motorbike, rickshaw, or car rides
- **Parcel Delivery**: Send packages with insurance options
- **Fare Negotiation**: Set custom fares and choose from driver bids (InDrive-style)
- **Real-time Tracking**: Live location tracking during rides/deliveries
- **Emergency Features**: Share ride with contacts, emergency SOS button

### Google Maps Integration (with API Key)
- Real Google Maps with interactive controls
- Google Places Autocomplete for location search
- Current location detection
- Reverse geocoding
- Zoom controls
- Map dragging and exploration

### Demo Mode (without API Key)
- Visual placeholder maps
- All UI and interactions work perfectly
- No external API required
- Instant setup

## 📱 App Screens

1. **Home Screen**: Choose ride or parcel delivery
2. **Pickup Location**: Select pickup with map and search
3. **Destination**: Choose destination with autocomplete
4. **Vehicle Selection**: Pick vehicle type (motorbike, rickshaw, mini, standard, luxury)
5. **Fare & Driver Selection**: Set custom fare, view driver bids
6. **Driver Search**: Finding nearby drivers
7. **Active Ride**: Track ride in real-time with driver info
8. **Ride Completed**: Summary and rating
9. **Parcel Details**: Enter sender/recipient information
10. **Parcel Pickup**: Select pickup location
11. **Parcel Dropoff**: Select delivery location
12. **Parcel Tracking**: Track delivery in real-time
13. **SOS Screen**: Emergency assistance with location sharing

## 🎯 Accessibility Controls

- **Language Toggle**: Switch between English and Urdu
- **Voice Assistant**: Enable/disable text-to-speech
- **High Contrast**: Toggle high contrast mode
- **Dark Mode**: Switch between light and dark themes
- **Reduced Motion**: Disable animations

## 🛠️ Technology Stack

- **React** with TypeScript
- **Tailwind CSS** for styling
- **Google Maps JavaScript API** (optional)
- **Lucide React** for icons
- **Shadcn/ui** components

## 📝 Configuration

The main configuration file is `/config.ts`:

```typescript
export const GOOGLE_MAPS_CONFIG = {
  apiKey: "YOUR_API_KEY_HERE", // Add your key here
  defaultCenter: {
    lat: 24.8607,  // Karachi, Pakistan
    lng: 67.0011,
  },
  defaultZoom: 15,
  libraries: ["places", "geometry"] as const,
};
```

## 🌍 Localization

All text supports both English and Urdu with proper RTL layout for Urdu text.

## 📞 Emergency Features

- **SOS Button**: Always accessible from any screen
- **Emergency Contacts**: Quick dial to saved contacts
- **Location Sharing**: Share live location in emergencies
- **Police/Ambulance**: Direct access to emergency services

## 🎨 Design Philosophy

This app follows strict accessibility guidelines:
- WCAG 2.1 Level AA compliance
- Minimum touch target size: 44x44px
- Color contrast ratio: 4.5:1 (text), 3:1 (UI components)
- Keyboard navigation support
- Screen reader compatibility

## 📄 License

This is a prototype designed for accessibility research and educational purposes.

---

**Made with ❤️ for accessible transportation in Pakistan**
