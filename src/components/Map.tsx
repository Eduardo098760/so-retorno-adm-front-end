import React from 'react';

type Props = {
  latitude?: number;
  longitude?: number;
  zoom?: number;
};

export default function Map({ latitude = -23.5505, longitude = -46.6333, zoom = 13 }: Props) {
  return (
    <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-600">Mapa</h3>
        <p className="text-sm text-gray-500">
          Lat: {latitude.toFixed(4)}, Lng: {longitude.toFixed(4)}
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Integração com Google Maps ou Leaflet pode ser adicionada aqui
        </p>
      </div>
    </div>
  );
}
