import EspacioCard from "./EspacioCard";
import { LETRA_COLUMNA } from "../utils/geometria";

export default function CuadriculaEstacionamiento({
  espacios,
  seleccionadoId,
  onSeleccionar,
}) {
  const columnas = [1, 2, 3, 4].map((col) =>
    espacios.filter((e) => e.columna === col)
  );

  return (
    <div>
      <div className="entrada-marca">ENTRADA · · · · · · · · · · · · · · · · SALIDA</div>
      <div className="cuadricula">
        {columnas.map((lista, idx) => (
          <div key={idx}>
            <div className="columna-header">Columna {LETRA_COLUMNA[idx]}</div>
            <div className="columna-espacios">
              {lista.map((espacio) => (
                <EspacioCard
                  key={espacio.id}
                  espacio={espacio}
                  seleccionado={espacio.id === seleccionadoId}
                  onSeleccionar={onSeleccionar}
                />
              ))}
              {lista.length === 0 && (
                <div className="empty-state">Sin coincidencias</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
