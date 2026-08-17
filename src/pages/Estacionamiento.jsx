import { useMemo, useState } from "react";
import { useEspacios } from "../hooks/useEspacios";
import ResumenEstacionamiento from "../components/ResumenEstacionamiento";
import FiltrosEspacios from "../components/FiltrosEspacios";
import CuadriculaEstacionamiento from "../components/CuadriculaEstacionamiento";
import MapaEstacionamiento from "../components/MapaEstacionamiento";
import { LETRA_COLUMNA } from "../utils/geometria";

export default function Estacionamiento() {
  const { espacios, cargando, resumen } = useEspacios();
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [filtroColumna, setFiltroColumna] = useState("Todas");
  const [seleccionado, setSeleccionado] = useState(null);

  const espaciosFiltrados = useMemo(() => {
    return espacios.filter((e) => {
      const pasaEstado =
        filtroEstado === "Todos" ||
        (filtroEstado === "Libres" && e.estado === "libre") ||
        (filtroEstado === "Ocupados" && e.estado === "ocupado");
      const pasaColumna =
        filtroColumna === "Todas" ||
        LETRA_COLUMNA[e.columna - 1] === filtroColumna;
      return pasaEstado && pasaColumna;
    });
  }, [espacios, filtroEstado, filtroColumna]);

  return (
    <>
      <div className="page-header">
        <h2>Vista operativa del parqueadero</h2>
        <p>Disponibilidad de los 80 espacios, actualizada en tiempo real desde Firebase RTDB.</p>
      </div>

      <ResumenEstacionamiento resumen={resumen} />

      <div className="workspace">
        <div className="panel">
          <div className="panel-title">
            <h3>Disponibilidad por espacio</h3>
            <div className="legend">
              <span><span className="dot dot-libre" />Libre</span>
              <span><span className="dot dot-ocupado" />Ocupado</span>
              <span><span className="dot dot-sin" />Sin datos</span>
            </div>
          </div>

          <FiltrosEspacios
            filtroEstado={filtroEstado}
            setFiltroEstado={setFiltroEstado}
            filtroColumna={filtroColumna}
            setFiltroColumna={setFiltroColumna}
          />

          {cargando ? (
            <p className="empty-state">Conectando con Firebase RTDB...</p>
          ) : espacios.length === 0 ? (
            <p className="empty-state">
              No hay datos en la base aún. Verifica tu configuración de
              Firebase en el archivo .env.
            </p>
          ) : (
            <CuadriculaEstacionamiento
              espacios={espaciosFiltrados}
              seleccionadoId={seleccionado?.id}
              onSeleccionar={setSeleccionado}
            />
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="panel">
            <div className="panel-title">
              <h3>Ubicación</h3>
            </div>
            <MapaEstacionamiento espacioSeleccionado={seleccionado} />
          </div>
        </div>
      </div>
    </>
  );
}
