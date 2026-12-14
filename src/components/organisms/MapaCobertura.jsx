import { useEffect, useState } from 'react';
import { Alert, Form, Spinner } from 'react-bootstrap';
import { MapContainer, TileLayer, Marker, Circle, useMapEvents } from 'react-leaflet';
import { obtenerCobertura, verificarCobertura } from '../../services/coberturaService';

function SelectorMapa(props) {
  useMapEvents({ click: (evento) => props.alSeleccionar(evento.latlng.lat, evento.latlng.lng) });
  return null;
}

function MapaCobertura(props) {
  const [cobertura, setCobertura] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [direccion, setDireccion] = useState(props.direccion || '');

  useEffect(() => {
    obtenerCobertura().then(setCobertura).finally(() => setCargando(false));
  }, []);

  const seleccionar = async (latitud, longitud) => {
    props.alSeleccionar?.({ latitud, longitud });
    try {
      setResultado(await verificarCobertura(latitud, longitud));
    } catch {
      setResultado(null);
    }
  };

  if (cargando) return <Spinner size="sm" animation="border" />;
  if (!cobertura) return <Alert variant="warning">No fue posible cargar la cobertura.</Alert>;
  const centro = [Number(cobertura.latitud), Number(cobertura.longitud)];
  return (
    <div>
      <Form.Group className="mb-3">
        <Form.Label>Dirección de entrega</Form.Label>
        <Form.Control value={direccion} onChange={(evento) => {
          setDireccion(evento.target.value);
          props.alCambiarDireccion?.(evento.target.value);
        }} required />
      </Form.Group>
      <MapContainer center={centro} zoom={13} style={{ height: '360px', width: '100%' }}>
        <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={centro} />
        <Circle center={centro} radius={Number(cobertura.radioKm) * 1000} pathOptions={{ color: 'orange' }} />
        {props.latitud != null && props.longitud != null && <Marker position={[Number(props.latitud), Number(props.longitud)]} />}
        <SelectorMapa alSeleccionar={seleccionar} />
      </MapContainer>
      {resultado && (
        <Alert variant={resultado.cubierta ? 'success' : 'danger'} className="mt-2" aria-live="polite">
          {resultado.cubierta ? `Dentro de la zona de despacho (${Number(resultado.distanciaKm).toFixed(1)} km)` : `Fuera de la zona (${Number(resultado.distanciaKm).toFixed(1)} km)`}
        </Alert>
      )}
    </div>
  );
}

export default MapaCobertura;
