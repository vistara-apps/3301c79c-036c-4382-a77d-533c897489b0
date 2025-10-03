'use client';

import { MapPin } from 'lucide-react';

interface MapViewProps {
  lat: number;
  lng: number;
  items?: Array<{ id: string; lat: number; lng: number; title: string }>;
  className?: string;
}

export function MapView({ lat, lng, items, className = '' }: MapViewProps) {
  // Placeholder map component - in production, integrate Mapbox or Google Maps
  return (
    <div className={`relative bg-surface rounded-lg overflow-hidden ${className}`}>
      {/* Map placeholder with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 opacity-50" />
      
      {/* Grid overlay for map feel */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-8 grid-rows-8 h-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="border border-white" />
          ))}
        </div>
      </div>

      {/* Center marker */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <MapPin className="w-8 h-8 text-danger drop-shadow-lg" fill="currentColor" />
      </div>

      {/* Item markers */}
      {items?.map((item, index) => (
        <div
          key={item.id}
          className="absolute"
          style={{
            top: `${30 + (index % 3) * 20}%`,
            left: `${30 + (index % 4) * 15}%`,
          }}
        >
          <MapPin className="w-6 h-6 text-accent drop-shadow-lg" fill="currentColor" />
        </div>
      ))}

      {/* Map controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="bg-surface-glass backdrop-blur-sm p-2 rounded-lg border border-border hover:bg-opacity-80 transition-all duration-200">
          <span className="text-xl">+</span>
        </button>
        <button className="bg-surface-glass backdrop-blur-sm p-2 rounded-lg border border-border hover:bg-opacity-80 transition-all duration-200">
          <span className="text-xl">−</span>
        </button>
      </div>

      {/* Location info */}
      <div className="absolute bottom-4 left-4 right-4 bg-surface-glass backdrop-blur-sm p-3 rounded-lg border border-border">
        <p className="text-sm text-text-secondary">
          Showing items within 2 miles
        </p>
      </div>
    </div>
  );
}
