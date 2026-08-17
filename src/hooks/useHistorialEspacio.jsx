import { useEffect, useState } from "react";
import { db, ref, onValue } from "../services/firebase";

// Escucha en tiempo real el historial de cambios de un espacio específico
export function useHistorialEspacio(espacioId) {
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!espacioId) return;
    setCargando(true);
    const historialRef = ref(db, `historial/${espacioId}`);
    const unsubscribe = onValue(historialRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista = Object.values(data).sort(
          (a, b) => b.fechaHora - a.fechaHora
        );
        setHistorial(lista);
      } else {
        setHistorial([]);
      }
      setCargando(false);
    });
    return () => unsubscribe();
  }, [espacioId]);

  return { historial, cargando };
}
