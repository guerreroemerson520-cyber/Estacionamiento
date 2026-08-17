export default function ResumenEstacionamiento({ resumen }) {
  const { total, libres, ocupados, porcentajeDisponible } = resumen;

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="label">Total de espacios</div>
        <div className="value">{total}</div>
        <div className="sub">4 columnas x 20 espacios</div>
      </div>
      <div className="stat-card libres">
        <div className="label">Disponibles</div>
        <div className="value">{libres}</div>
        <div className="sub">espacios libres</div>
      </div>
      <div className="stat-card ocupados">
        <div className="label">Ocupados</div>
        <div className="value">{ocupados}</div>
        <div className="sub">espacios ocupados</div>
      </div>
      <div className="stat-card">
        <div className="label">Disponibilidad</div>
        <div className="value">{porcentajeDisponible.toFixed(0)}%</div>
        <div className="sub">del parqueadero</div>
      </div>
    </div>
  );
}
