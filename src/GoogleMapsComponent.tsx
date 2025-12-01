import { useEffect, useRef, useState } from 'react';
import { GOOGLE_MAPS_CONFIG } from '../config';
import { Navigation } from './Icons';

interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface GoogleMapsComponentProps {
  center: Location;
  zoom: number;
  onLocationChange?: (location: Location) => void;
  showRoute?: boolean;
  driverLocation?: { lat: number; lng: number };
  showStaticPin?: boolean;
  showAccuracyCircle?: boolean;
}

let googleMapsPromise: Promise<void> | null = null;
let googleMapsLoaded = false;

function loadGoogleMapsScript(apiKey: string): Promise<void> {
  if (googleMapsLoaded) {
    return Promise.resolve();
  }

  if (googleMapsPromise) {
    return googleMapsPromise;
  }

  googleMapsPromise = new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window is not defined'));
      return;
    }

    // Check if already loaded
    if (window.google && window.google.maps) {
      googleMapsLoaded = true;
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry&callback=initMap`;
    script.async = true;
    script.defer = true;

    (window as any).initMap = () => {
      googleMapsLoaded = true;
      resolve();
    };

    script.onerror = () => {
      reject(new Error('Failed to load Google Maps script'));
    };

    document.head.appendChild(script);
  });

  return googleMapsPromise;
}

export function GoogleMapsComponent({
  center,
  zoom,
  onLocationChange,
  showRoute = false,
  driverLocation,
  showStaticPin = true,
  showAccuracyCircle = true,
}: GoogleMapsComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const circleRef = useRef<google.maps.Circle | null>(null);
  const driverMarkerRef = useRef<google.maps.Marker | null>(null);
  const polylineRef = useRef<google.maps.Polyline | null>(null);
  const geocoderRef = useRef<google.maps.Geocoder | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [useDemoMode, setUseDemoMode] = useState(GOOGLE_MAPS_CONFIG.useDemoMode);

  // Load Google Maps API
  useEffect(() => {
    const loadGoogleMaps = async () => {
      // If demo mode is enabled, skip loading Google Maps
      if (GOOGLE_MAPS_CONFIG.useDemoMode) {
        setUseDemoMode(true);
        setIsMapReady(true);
        return;
      }

      try {
        await loadGoogleMapsScript(GOOGLE_MAPS_CONFIG.apiKey);
        setUseDemoMode(false);
        setIsMapReady(true);
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        setUseDemoMode(true);
        setIsMapReady(true);
        setLoadError(true);
      }
    };

    loadGoogleMaps();
  }, []);

  // Initialize map
  useEffect(() => {
    if (!isMapReady || !mapRef.current || mapInstanceRef.current || useDemoMode) return;

    const map = new google.maps.Map(mapRef.current, {
      center: { lat: center.lat, lng: center.lng },
      zoom: zoom,
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      gestureHandling: 'greedy',
    });

    mapInstanceRef.current = map;
    geocoderRef.current = new google.maps.Geocoder();

    // Listen to map drag events for reverse geocoding
    if (onLocationChange) {
      let dragTimeout: NodeJS.Timeout;
      
      map.addListener('dragend', () => {
        clearTimeout(dragTimeout);
        dragTimeout = setTimeout(() => {
          const mapCenter = map.getCenter();
          if (mapCenter && geocoderRef.current) {
            geocoderRef.current.geocode(
              { location: { lat: mapCenter.lat(), lng: mapCenter.lng() } },
              (results, status) => {
                if (status === 'OK' && results && results[0]) {
                  onLocationChange({
                    lat: mapCenter.lat(),
                    lng: mapCenter.lng(),
                    address: results[0].formatted_address,
                  });
                }
              }
            );
          }
        }, 500);
      });
    }

    // Add accuracy circle if enabled
    if (showAccuracyCircle) {
      const circle = new google.maps.Circle({
        strokeColor: '#008037',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#008037',
        fillOpacity: 0.15,
        map: map,
        center: { lat: center.lat, lng: center.lng },
        radius: 35, // 35 meters accuracy
      });
      circleRef.current = circle;
    }
  }, [isMapReady, showAccuracyCircle, useDemoMode]);

  // Update map center and circle when location changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const newCenter = { lat: center.lat, lng: center.lng };
    mapInstanceRef.current.panTo(newCenter);

    if (circleRef.current) {
      circleRef.current.setCenter(newCenter);
    }
  }, [center.lat, center.lng]);

  // Update zoom level
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.setZoom(zoom);
  }, [zoom]);

  // Handle driver location and route
  useEffect(() => {
    if (!mapInstanceRef.current || !showRoute || !driverLocation) return;

    // Create or update driver marker
    if (!driverMarkerRef.current) {
      driverMarkerRef.current = new google.maps.Marker({
        position: { lat: driverLocation.lat, lng: driverLocation.lng },
        map: mapInstanceRef.current,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#FFD966',
          fillOpacity: 1,
          strokeColor: '#FFF',
          strokeWeight: 3,
        },
      });
    } else {
      driverMarkerRef.current.setPosition({ lat: driverLocation.lat, lng: driverLocation.lng });
    }

    // Create or update route polyline
    const routePath = [
      { lat: driverLocation.lat, lng: driverLocation.lng },
      { lat: center.lat, lng: center.lng },
    ];

    if (!polylineRef.current) {
      polylineRef.current = new google.maps.Polyline({
        path: routePath,
        geodesic: true,
        strokeColor: '#FFD966',
        strokeOpacity: 1.0,
        strokeWeight: 4,
        map: mapInstanceRef.current,
      });
    } else {
      polylineRef.current.setPath(routePath);
    }
  }, [driverLocation, showRoute, center.lat, center.lng]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (markerRef.current) {
        markerRef.current.setMap(null);
      }
      if (circleRef.current) {
        circleRef.current.setMap(null);
      }
      if (driverMarkerRef.current) {
        driverMarkerRef.current.setMap(null);
      }
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Demo Mode Placeholder Map */}
      {useDemoMode ? (
        <div className="w-full h-full bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800">
          {/* Grid pattern to simulate map */}
          <div className="w-full h-full opacity-20" style={{
            backgroundImage: 'linear-gradient(rgba(0,128,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,128,55,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}>
            {/* Streets/roads overlay */}
            <svg className="w-full h-full" viewBox="0 0 400 600">
              <line x1="0" y1="200" x2="400" y2="200" stroke="#CBD5E0" strokeWidth="3" opacity="0.4" />
              <line x1="0" y1="400" x2="400" y2="400" stroke="#CBD5E0" strokeWidth="3" opacity="0.4" />
              <line x1="150" y1="0" x2="150" y2="600" stroke="#CBD5E0" strokeWidth="2" opacity="0.3" />
              <line x1="250" y1="0" x2="250" y2="600" stroke="#CBD5E0" strokeWidth="2" opacity="0.3" />
              
              {/* Some building blocks */}
              <rect x="50" y="100" width="80" height="80" fill="#E2E8F0" opacity="0.3" />
              <rect x="280" y="250" width="90" height="100" fill="#E2E8F0" opacity="0.3" />
              <rect x="40" y="420" width="100" height="70" fill="#E2E8F0" opacity="0.3" />
              <rect x="270" y="80" width="60" height="90" fill="#E2E8F0" opacity="0.3" />
            </svg>
          </div>

          {/* Accuracy circle */}
          {showAccuracyCircle && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-[#008037] dark:border-[#00D454] bg-[#008037] dark:bg-[#00D454] opacity-15 pointer-events-none" />
          )}

          {/* Driver marker (if showing route) */}
          {showRoute && driverLocation && (
            <div className="absolute" style={{
              top: '35%',
              left: '30%',
              transform: 'translate(-50%, -50%)'
            }}>
              <div className="w-8 h-8 rounded-full bg-[#FFD966] border-4 border-white shadow-lg flex items-center justify-center">
                <Navigation className="w-4 h-4 text-gray-700" />
              </div>
            </div>
          )}

          {/* Demo mode badge */}
          <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg shadow-md border border-gray-200 dark:border-gray-600">
            <p className="text-xs text-gray-600 dark:text-gray-300">
              📍 Demo Mode - Add API key in config.ts for real maps
            </p>
          </div>
        </div>
      ) : (
        <div ref={mapRef} className="w-full h-full" />
      )}
      
      {/* Static center pin overlay */}
      {showStaticPin && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none z-10">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="#E53935"
            className="drop-shadow-lg"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </div>
      )}

      {!isMapReady && !useDemoMode && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#008037] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )}

      {loadError && !useDemoMode && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <p className="text-red-500">Failed to load map. Please try again later.</p>
          </div>
        </div>
      )}
    </div>
  );
}