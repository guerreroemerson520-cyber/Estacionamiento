function formatoFecha(ts) {
  return new Date(ts).toLocaleString("es-EC", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function HistorialEspacio({ historial, cargando }) {
  if (cargando) {
    return <p className="empty-state">Cargando historial...</p>;
  }

  if (!historial || historial.length === 0) {
    return <p className="empty-state">Aún no hay eventos registrados.</p>;
  }

  return (
    <ul className="historial-lista">
      {historial.map((evento) => (
        <li key={evento.fechaHora}>
          <span
            className={`dot dot-${
              evento.estado === "libre" ? "libre" : "ocupado"
            }`}
          />
          <span className={`estado-txt ${evento.estado}`}>
            {evento.estado === "libre" ? "Libre" : "Ocupado"}
          </span>
          <span>{evento.distanciaDetectada} cm</span>
          <span className="fecha">{formatoFecha(evento.fechaHora)}</span>
        </li>
      ))}
    </ul>
  );
}
