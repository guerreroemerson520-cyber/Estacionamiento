const ESTADOS = ["Todos", "Libres", "Ocupados"];
const COLUMNAS = ["Todas", "A", "B", "C", "D"];

export default function FiltrosEspacios({
  filtroEstado,
  setFiltroEstado,
  filtroColumna,
  setFiltroColumna,
}) {
  return (
    <div className="filtros">
      <div className="filtro-grupo">
        {ESTADOS.map((e) => (
          <button
            key={e}
            className={filtroEstado === e ? "activo" : ""}
            onClick={() => setFiltroEstado(e)}
          >
            {e}
          </button>
        ))}
      </div>
      <div className="filtro-grupo">
        {COLUMNAS.map((c) => (
          <button
            key={c}
            className={filtroColumna === c ? "activo" : ""}
            onClick={() => setFiltroColumna(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
