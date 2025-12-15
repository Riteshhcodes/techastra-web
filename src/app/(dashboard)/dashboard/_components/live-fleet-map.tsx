'use client';

import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';
import React, { useState, useEffect } from 'react';
import type { Vehicle } from '@/lib/data';

const containerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '0 0 0.5rem 0.5rem',
};

const indiaCenter = {
  lat: 20.5937,
  lng: 78.9629,
};

// A simple function to generate random coordinates around a center point
const getRandomCoordinates = (center: { lat: number; lng: number }) => {
  return {
    lat: center.lat + (Math.random() - 0.5) * 10,
    lng: center.lng + (Math.random() - 0.5) * 20,
  };
};

export default function LiveFleetMap() {
  const [vehicles, setVehicles] = useState<(Vehicle & { position: { lat: number; lng: number } })[]>([]);

  useEffect(() => {
    fetch('/api/vehicles')
      .then((res) => res.json())
      .then((data: Vehicle[]) => {
        const vehiclesWithPositions = data.map((vehicle) => ({
          ...vehicle,
          position: getRandomCoordinates(indiaCenter),
        }));
        setVehicles(vehiclesWithPositions);
      });
  }, []);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full items-center justify-center bg-muted">
        <p className="text-destructive-foreground">Google Maps API Key is missing.</p>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap mapContainerStyle={containerStyle} center={indiaCenter} zoom={5}>
        {vehicles.map((vehicle) => (
          <MarkerF
            key={vehicle.id}
            position={vehicle.position}
            title={`Driver: ${vehicle.driver}\nStatus: ${vehicle.status}`}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
}
