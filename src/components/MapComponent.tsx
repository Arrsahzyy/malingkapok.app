import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Koordinat Institut Teknologi Sumatera
const ITERA_COORDS: [number, number] = [-5.3586, 105.3142];

// Custom motorcycle icon
const motorcycleIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="5.5" cy="17.5" r="3.5"/>
      <circle cx="18.5" cy="17.5" r="3.5"/>
      <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
      <path d="M12 17.5V14l-3-3 4-3 2 3h2"/>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

// Component to set map view
function SetViewOnClick({ coords }: { coords: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(coords, 16);
  }, [map, coords]);
  return null;
}

interface MapComponentProps {
  motorStatus: "active" | "immobilized";
}

const MapComponent = ({ motorStatus }: MapComponentProps) => {
  return (
    <div className="w-full h-full rounded-lg overflow-hidden">
      <MapContainer
        center={ITERA_COORDS}
        zoom={16}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        {/* Satellite/Imagery Tile Layer from Esri */}
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        
        {/* Labels overlay for better readability */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          opacity={0.3}
        />
        
        <SetViewOnClick coords={ITERA_COORDS} />
        
        <Marker position={ITERA_COORDS} icon={motorcycleIcon}>
          <Popup>
            <div className="text-sm">
              <p className="font-semibold mb-1">🏍️ Motor Anda</p>
              <p className="text-xs text-gray-600">Institut Teknologi Sumatera</p>
              <p className="text-xs text-gray-600 mt-1">
                Status: <span className={motorStatus === "active" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                  {motorStatus === "active" ? "Aktif" : "Immobilized"}
                </span>
              </p>
              <p className="text-xs text-gray-500 mt-1">Lat: {ITERA_COORDS[0]}, Lng: {ITERA_COORDS[1]}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default MapComponent;
