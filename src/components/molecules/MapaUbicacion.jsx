import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

function MapaUbicacion(props) {
  const cobertura = props.cobertura;
  if (!cobertura) return null;
  const posicion = [Number(cobertura.latitud), Number(cobertura.longitud)];
  return (
    <div>
      <MapContainer center={posicion} zoom={14} style={{ height: props.alto || 320, width: '100%' }}>
        <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={posicion}>
          <Popup><strong>{cobertura.nombre}</strong><br />{cobertura.direccion}</Popup>
        </Marker>
      </MapContainer>
      <a className="d-inline-block mt-2" href={`https://www.google.com/maps/dir/?api=1&destination=${cobertura.latitud},${cobertura.longitud}`} target="_blank" rel="noreferrer">
        Cómo llegar
      </a>
    </div>
  );
}

export default MapaUbicacion;
