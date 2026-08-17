import { useEffect, useRef, useState } from "react";
import { db, ref, set, update, onValue, get, child } from "../services/firebase";
import { generarEspaciosIniciales, simularActualizacion } from "../utils/simulacion";

const INTERVALO_SIMULACION_MS = 8000;

// Hook central: se conecta a Firebase RTDB, siembra los 80 espacios si la
// base está vacía, escucha cambios en tiempo real y dispara la simulación
// periódica que actualiza distancia/estado/fechaHora + historial.
export function useEspacios() {
  const [espacios, setEspacios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const semillaCreada = useRef(false);

  // Sembrado inicial (solo si el nodo "espacios" está vacío)
  useEffect(() => {
    async function sembrarSiNecesario() {
      try {
        const snapshot = await get(child(ref(db), "espacios"));
        if (!snapshot.exists() && !semillaCreada.current) {
          semillaCreada.current = true;
          const iniciales = generarEspaciosIniciales();
          const espaciosObj = {};
          const historialObj = {};
          iniciales.forEach((esp) => {
            espaciosObj[esp.id] = esp;
            historialObj[esp.id] = {
              [esp.fechaHora]: {
                distanciaDetectada: esp.distanciaDetectada,
                estado: esp.estado,
                fechaHora: esp.fechaHora,
              },
            };
          });
          await set(ref(db, "espacios"), espaciosObj);
          await set(ref(db, "historial"), historialObj);
        }
      } catch (err) {
        setError(err);
      }
    }
    sembrarSiNecesario();
  }, []);

  // Suscripción en tiempo real
  useEffect(() => {
    const espaciosRef = ref(db, "espacios");
    const unsubscribe = onValue(
      espaciosRef,
      (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const lista = Object.values(data).sort(
            (a, b) => a.columna - b.columna || a.numero - b.numero
          );
          setEspacios(lista);
        }
        setCargando(false);
      },
      (err) => {
        setError(err);
        setCargando(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Simulación periódica: cada cierto tiempo se actualizan algunos sensores
  useEffect(() => {
    const intervalo = setInterval(async () => {
      setEspacios((actuales) => {
        if (actuales.length === 0) return actuales;
        const cambios = simularActualizacion(actuales, 0.15);
        cambios.forEach(async (esp) => {
          await update(ref(db, `espacios/${esp.id}`), {
            distanciaDetectada: esp.distanciaDetectada,
            estado: esp.estado,
            fechaHora: esp.fechaHora,
          });
          await set(ref(db, `historial/${esp.id}/${esp.fechaHora}`), {
            distanciaDetectada: esp.distanciaDetectada,
            estado: esp.estado,
            fechaHora: esp.fechaHora,
          });
        });
        return actuales;
      });
    }, INTERVALO_SIMULACION_MS);

    return () => clearInterval(intervalo);
  }, []);

  const total = espacios.length;
  const libres = espacios.filter((e) => e.estado === "libre").length;
  const ocupados = espacios.filter((e) => e.estado === "ocupado").length;
  const porcentajeDisponible = total > 0 ? (libres / total) * 100 : 0;

  return {
    espacios,
    cargando,
    error,
    resumen: { total, libres, ocupados, porcentajeDisponible },
  };
}
