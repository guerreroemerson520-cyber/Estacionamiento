import { Link } from "react-router-dom";
import { DIMENSIONES, TOTAL_ESPACIOS } from "../utils/geometria";

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow">Campus UTEQ · La María</div>
        <h1>Estacionamiento inteligente con React y Firebase RTDB</h1>
        <p className="lead">
          Simulación de {TOTAL_ESPACIOS} sensores ultrasónicos organizados en
          cuatro columnas. Cada espacio representa una plaza real del
          parqueadero y se actualiza como si recibiera eventos desde Firebase
          Realtime Database, replicando el comportamiento de un sistema de
          monitoreo vehicular en tiempo real.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Link to="/estacionamiento" className="btn btn-primary">
            Ver parqueadero en vivo
          </Link>
          <a
            href="https://firebase.google.com/docs/database"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            Documentación Firebase RTDB
          </a>
        </div>

        <div className="hero-grid">
          <div className="hero-fact">
            <div className="n">{TOTAL_ESPACIOS}</div>
            <div className="l">Espacios monitoreados</div>
          </div>
          <div className="hero-fact">
            <div className="n">4 × 20</div>
            <div className="l">Columnas × espacios</div>
          </div>
          <div className="hero-fact">
            <div className="n">100 cm</div>
            <div className="l">Umbral de ocupación</div>
          </div>
          <div className="hero-fact">
            <div className="n">{DIMENSIONES.areaAproximadaM2.toFixed(0)} m²</div>
            <div className="l">Área aproximada del lote</div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="info-card">
          <h3>¿Cómo funciona la simulación?</h3>
          <p>
            Cada uno de los {TOTAL_ESPACIOS} espacios está asociado a un
            sensor virtual con ID único, columna, número, coordenadas
            geográficas y bounding box calculados a partir del terreno real
            del parqueadero de la UTEQ. Periódicamente, un proceso en el
            cliente simula lecturas de distancia (en centímetros) y las
            escribe en Firebase Realtime Database, siguiendo la regla:
          </p>
          <p style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
            distancia ≤ 100 cm → ocupado &nbsp;|&nbsp; distancia &gt; 100 cm →
            libre
          </p>
          <p>
            La aplicación escucha esos cambios en tiempo real
            (<code>onValue</code>), calcula estadísticas de disponibilidad y
            guarda cada evento en un nodo de historial para poder revisar la
            evolución de cada plaza en la página de detalle.
          </p>
          <p>
            Terreno: {DIMENSIONES.largoPromedioM} m de largo ×{" "}
            {DIMENSIONES.anchoPromedioM} m de ancho, dividido en 4 columnas de{" "}
            {DIMENSIONES.anchoPorColumnaM} m y 20 filas de{" "}
            {DIMENSIONES.largoPorEspacioM} m ({DIMENSIONES.areaCeldaM2} m² por
            celda).
          </p>
        </div>
      </section>
    </>
  );
}
