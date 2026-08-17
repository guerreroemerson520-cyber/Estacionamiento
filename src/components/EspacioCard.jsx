import { useNavigate } from "react-router-dom";
import { LETRA_COLUMNA } from "../utils/geometria";

export default function EspacioCard({ espacio, seleccionado, onSeleccionar }) {
  const navigate = useNavigate();
  const estadoClase = espacio.estado || "sin-datos";
  const codigo = `${LETRA_COLUMNA[espacio.columna - 1]}${String(
    espacio.numero
  ).padStart(2, "0")}`;

  return (
    <div
      className={`espacio-card ${estadoClase} ${
        seleccionado ? "seleccionado" : ""
      }`}
      onClick={() => {
        onSeleccionar?.(espacio);
        navigate(`/espacios/${espacio.id}`);
      }}
      title={`${codigo} · ${espacio.estado} · ${espacio.distanciaDetectada} cm`}
    >
      <div className="cod">{codigo}</div>
      <div className="dist">
        {espacio.distanciaDetectada != null
          ? `${espacio.distanciaDetectada} cm`
          : "sin datos"}
      </div>
    </div>
  );
}
