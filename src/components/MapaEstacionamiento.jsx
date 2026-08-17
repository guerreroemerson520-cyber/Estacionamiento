import { MapContainer, TileLayer, Polygon, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { PUNTOS, BOUNDING_BOX_GENERAL } from "../utils/geometria";
import "leaflet/dist/leaflet.css";

// Fix del ícono por defecto de Leaflet, que se rompe con bundlers como Vite
const iconoMarcador = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const poligono = [
  [PUNTOS.P1.lat, PUNTOS.P1.lng],
  [PUNTOS.P4.lat, PUNTOS.P4.lng],
  [PUNTOS.P3.lat, PUNTOS.P3.lng],
  [PUNTOS.P2.lat, PUNTOS.P2.lng],
];

const centro = [
  (BOUNDING_BOX_GENERAL.norte + BOUNDING_BOX_GENERAL.sur) / 2,
  (BOUNDING_BOX_GENERAL.oeste + BOUNDING_BOX_GENERAL.este) / 2,
];

export default function MapaEstacionamiento({ espacioSeleccionado }) {
  return (
    <div className="mapa-contenedor">
      <MapContainer
        center={centro}
        zoom={19}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a> World Imagery'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        <Polygon
          positions={poligono}
          pathOptions={{ color: "#2fbf71", weight: 2, fillOpacity: 0.15 }}
        />
        {espacioSeleccionado && (
          <Marker
            position={[
              espacioSeleccionado.ubicacion.latitud,
              espacioSeleccionado.ubicacion.longitud,
            ]}
            icon={iconoMarcador}
          >
            <Popup>
              {espacioSeleccionado.id} · {espacioSeleccionado.estado}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
