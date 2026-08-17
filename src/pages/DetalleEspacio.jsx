import { useParams, Link } from "react-router-dom";
import { useEspacios } from "../hooks/useEspacios";
import { useHistorialEspacio } from "../hooks/useHistorialEspacio";
import HistorialEspacio from "../components/HistorialEspacio";
import MapaEstacionamiento from "../components/MapaEstacionamiento";
import { db, ref, update, set } from "../services/firebase";
import { calcularEstado, UMBRAL_OCUPADO_CM } from "../utils/simulacion";
import { LETRA_COLUMNA } from "../utils/geometria";

function formatoFecha(ts) {
  if (!ts) return "—";
  return new Date(ts).toLocaleString("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function DetalleEspacio() {
  const { id } = useParams();
  const { espacios } = useEspacios();
  const espacio = espacios.find((e) => e.id === id);
  const { historial, cargando } = useHistorialEspacio(id);

  async function simularCambio() {
    if (!espacio) return;
    const nuevaDistancia =
      espacio.estado === "libre"
        ? Math.round((15 + Math.random() * 80) * 10) / 10
        : Math.round((105 + Math.random() * 195) * 10) / 10;
    const nuevoEstado = calcularEstado(nuevaDistancia);
    const ahora = Date.now();

    await update(ref(db, `espacios/${espacio.id}`), {
      distanciaDetectada: nuevaDistancia,
      estado: nuevoEstado,
      fechaHora: ahora,
    });
    await set(ref(db, `historial/${espacio.id}/${ahora}`), {
      distanciaDetectada: nuevaDistancia,
      estado: nuevoEstado,
      fechaHora: ahora,
    });
  }

  if (!espacio) {
    return (
      <div className="section-block">
        <p className="empty-state">
          Buscando el espacio {id}... si el problema persiste, vuelve a la{" "}
          <Link to="/estacionamiento">vista del parqueadero</Link>.
        </p>
      </div>
    );
  }

  const codigo = `${LETRA_COLUMNA[espacio.columna - 1]}${String(
    espacio.numero
  ).padStart(2, "0")}`;
  const porcentajeBarra = Math.min(
    100,
    (espacio.distanciaDetectada / (UMBRAL_OCUPADO_CM * 3)) * 100
  );

  return (
    <>
      <div className="breadcrumb">
        <Link to="/estacionamiento">← Volver al parqueadero</Link>
      </div>

      <div className="detalle-grid">
        <div className="panel sensor-detalle">
          <span className={`estado-badge ${espacio.estado}`}>
            {espacio.estado === "libre" ? "Libre" : "Ocupado"}
          </span>
          <h2 style={{ margin: "0 0 4px" }}>{codigo}</h2>
          <div className="dist-grande">{espacio.distanciaDetectada} cm</div>
          <div className="dist-label">
            Distancia detectada · umbral {UMBRAL_OCUPADO_CM} cm
          </div>
          <div className="barra-umbral">
            <div className="fill" style={{ width: `${porcentajeBarra}%` }} />
          </div>

          <div className="kv">
            <span>ID RTDB</span>
            <b>{espacio.id}</b>
          </div>
          <div className="kv">
            <span>Columna / número</span>
            <b>
              {espacio.columna} / {espacio.numero}
            </b>
          </div>
          <div className="kv">
            <span>Centro geográfico</span>
            <b>
              {espacio.ubicacion.latitud.toFixed(6)},{" "}
              {espacio.ubicacion.longitud.toFixed(6)}
            </b>
          </div>
          <div className="kv">
            <span>Última actualización</span>
            <b>{formatoFecha(espacio.fechaHora)}</b>
          </div>

          <div className="kv-label">Bounding box del espacio</div>
          <div className="kv">
            <span>Norte / Sur</span>
            <b>
              {espacio.ubicacion.boundingBox.norte.toFixed(6)} /{" "}
              {espacio.ubicacion.boundingBox.sur.toFixed(6)}
            </b>
          </div>
          <div className="kv">
            <span>Oeste / Este</span>
            <b>
              {espacio.ubicacion.boundingBox.oeste.toFixed(6)} /{" "}
              {espacio.ubicacion.boundingBox.este.toFixed(6)}
            </b>
          </div>

          <button
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", marginTop: 18 }}
            onClick={simularCambio}
          >
            Simular cambio de estado
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="panel">
            <div className="panel-title">
              <h3>Historial reciente</h3>
              <span style={{ fontSize: 11, color: "var(--text-faint)" }}>
                {historial.length} eventos
              </span>
            </div>
            <HistorialEspacio historial={historial} cargando={cargando} />
          </div>

          <div className="panel">
            <div className="panel-title">
              <h3>Ubicación del espacio</h3>
            </div>
            <MapaEstacionamiento espacioSeleccionado={espacio} />
          </div>
        </div>
      </div>
    </>
  );
}
