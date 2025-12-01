import { useState, useCallback, useRef } from 'react';
import { GoogleMap, Marker, useLoadScript, Circle } from '@react-google-maps/api';
import { ZoomIn, ZoomOut } from './Icons';

const libraries: ("places" | "geometry" | "drawing")[] = ['places'];

interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface GoogleMapComponentProps {
  center: Location;
  onLocationChange?: (location: Location) => void;
  zoomLevel?: number;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  darkMode?: boolean;
  accessibilityMode?: boolean;
  showConfidenceCircle?: boolean;
  accuracyRadius?: number;
  showDriverLocation?: boolean;
  driverLocation?: { lat: number; lng: number };
  showRoute?: boolean;
  destinationMarker?: { lat: number; lng: number; address?: string };
  showPin?: boolean;
}

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

export function GoogleMapComponent({
  center,
  onLocationChange,
  zoomLevel = 1,
  onZoomIn,
  onZoomOut,
  darkMode = false,
  accessibilityMode = false,
  showConfidenceCircle = false,
  accuracyRadius = 35,
  showDriverLocation = false,
  driverLocation,
  showRoute = false,
  destinationMarker,
  showPin = true,
}: GoogleMapComponentProps) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: 'YOUR_GOOGLE_MAPS_API_KEY', // Replace with your API key
    libraries,
  });

  const mapRef = useRef<google.maps.Map | null>(null);
  const [markerPosition, setMarkerPosition] = useState({ lat: center.lat, lng: center.lng });
  const [isDragging, setIsDragging] = useState(false);

  // Calculate zoom level based on zoomLevel prop (0.5 to 2 -> 10 to 18)
  const googleZoom = Math.round(10 + (zoomLevel * 4));

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  const onUnmount = useCallback(() => {
    mapRef.current = null;
  }, []);

  // Handle marker drag
  const onMarkerDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const onMarkerDrag = useCallback((e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      setMarkerPosition({
        lat: e.latLng.lat(),
        lng: e.latLng.lng(),
      });
    }
  }, []);

  const onMarkerDragEnd = useCallback((e: google.maps.MapMouseEvent) => {
    setIsDragging(false);
    if (e.latLng && onLocationChange) {
      const lat = e.latLng.lat();
      const lng = e.latLng.lng();
      
      // Reverse geocode to get address
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          onLocationChange({
            lat,
            lng,
            address: results[0].formatted_address,
          });
          setMarkerPosition({ lat, lng });
        } else {
          // Fallback if geocoding fails
          onLocationChange({
            lat,
            lng,
            address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          });
          setMarkerPosition({ lat, lng });
        }
      });
    }
  }, [onLocationChange]);

  // Update marker position when center changes from outside
  useState(() => {
    setMarkerPosition({ lat: center.lat, lng: center.lng });
  });

  if (loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
        <div className="text-center p-6">
          <p className={`${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Error loading Google Maps
          </p>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
            Please check your API key configuration
          </p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#008037] mx-auto mb-4"></div>
          <p className={darkMode ? 'text-white' : 'text-gray-900'}>Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={{ lat: center.lat, lng: center.lng }}
        zoom={googleZoom}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          styles: darkMode
            ? [
                { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
                { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
                { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
                {
                  featureType: 'administrative.locality',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#d59563' }],
                },
                {
                  featureType: 'poi',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#d59563' }],
                },
                {
                  featureType: 'poi.park',
                  elementType: 'geometry',
                  stylers: [{ color: '#263c3f' }],
                },
                {
                  featureType: 'poi.park',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#6b9a76' }],
                },
                {
                  featureType: 'road',
                  elementType: 'geometry',
                  stylers: [{ color: '#38414e' }],
                },
                {
                  featureType: 'road',
                  elementType: 'geometry.stroke',
                  stylers: [{ color: '#212a37' }],
                },
                {
                  featureType: 'road',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#9ca5b3' }],
                },
                {
                  featureType: 'road.highway',
                  elementType: 'geometry',
                  stylers: [{ color: '#746855' }],
                },
                {
                  featureType: 'road.highway',
                  elementType: 'geometry.stroke',
                  stylers: [{ color: '#1f2835' }],
                },
                {
                  featureType: 'road.highway',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#f3d19c' }],
                },
                {
                  featureType: 'transit',
                  elementType: 'geometry',
                  stylers: [{ color: '#2f3948' }],
                },
                {
                  featureType: 'transit.station',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#d59563' }],
                },
                {
                  featureType: 'water',
                  elementType: 'geometry',
                  stylers: [{ color: '#17263c' }],
                },
                {
                  featureType: 'water',
                  elementType: 'labels.text.fill',
                  stylers: [{ color: '#515c6d' }],
                },
                {
                  featureType: 'water',
                  elementType: 'labels.text.stroke',
                  stylers: [{ color: '#17263c' }],
                },
              ]
            : [],
          disableDefaultUI: false,
          zoomControl: false,
          mapTypeControl: false,
          scaleControl: true,
          streetViewControl: false,
          rotateControl: false,
          fullscreenControl: false,
        }}
      >
        {/* Confidence Circle */}
        {showConfidenceCircle && (
          <Circle
            center={showPin && onLocationChange ? markerPosition : { lat: center.lat, lng: center.lng }}
            radius={accuracyRadius}
            options={{
              fillColor: '#008037',
              fillOpacity: 0.1,
              strokeColor: '#008037',
              strokeOpacity: 0.8,
              strokeWeight: 2,
            }}
          />
        )}

        {/* Driver Marker */}
        {showDriverLocation && driverLocation && (
          <Marker
            position={driverLocation}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: '#FFD966',
              fillOpacity: 1,
              strokeColor: '#FFFFFF',
              strokeWeight: 3,
            }}
          />
        )}

        {/* Destination Marker */}
        {destinationMarker && (
          <Marker
            position={{ lat: destinationMarker.lat, lng: destinationMarker.lng }}
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/green-dot.png',
              scaledSize: new google.maps.Size(40, 40),
            }}
            title={destinationMarker.address || 'Destination'}
          />
        )}

        {/* Main Draggable Marker */}
        {showPin && onLocationChange && (
          <Marker
            position={markerPosition}
            draggable={true}
            onDragStart={onMarkerDragStart}
            onDrag={onMarkerDrag}
            onDragEnd={onMarkerDragEnd}
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png',
              scaledSize: isDragging 
                ? new google.maps.Size(48, 48) 
                : new google.maps.Size(40, 40),
            }}
          />
        )}

        {/* Current Location Marker (non-draggable) */}
        {showPin && !onLocationChange && (
          <Marker
            position={{ lat: center.lat, lng: center.lng }}
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
              scaledSize: new google.maps.Size(40, 40),
            }}
          />
        )}
      </GoogleMap>

      {/* Zoom Controls */}
      {onZoomIn && onZoomOut && (
        <div className="absolute bottom-6 right-4 flex flex-col gap-2 z-20">
          <button
            onClick={onZoomIn}
            className={`p-3 rounded-xl shadow-xl border-2 transition-all hover:scale-110 active:scale-95 ${\n              darkMode \n                ? 'bg-gray-800 border-[#00C853] text-[#00C853] hover:bg-gray-700' \n                : 'bg-white border-[#008037] text-[#008037] hover:bg-gray-50'\n            }`}
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Zoom in"
          >
            <ZoomIn className="w-6 h-6" strokeWidth={2.5} />
          </button>
          <button
            onClick={onZoomOut}
            className={`p-3 rounded-xl shadow-xl border-2 transition-all hover:scale-110 active:scale-95 ${\n              darkMode \n                ? 'bg-gray-800 border-[#00C853] text-[#00C853] hover:bg-gray-700' \n                : 'bg-white border-[#008037] text-[#008037] hover:bg-gray-50'\n            }`}
            style={{ minWidth: '48px', minHeight: '48px' }}
            aria-label="Zoom out"
          >
            <ZoomOut className="w-6 h-6" strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}