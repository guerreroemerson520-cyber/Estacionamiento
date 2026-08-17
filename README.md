<img width="1366" height="687" alt="image" src="https://github.com/user-attachments/assets/1bc977e8-ea96-4377-9bfa-64bc9e4f6f1a" />

# Parqueadero Inteligente UTEQ

Aplicación web que simula el funcionamiento de un estacionamiento inteligente
de 80 espacios (4 columnas x 20) ubicado en el Campus UTEQ - La María, usando
**React (Vite)** y **Firebase Realtime Database**.

Cada espacio está asociado a un sensor simulado que reporta una distancia (cm)
y determina su estado según la regla:

```js
const estado = distanciaDetectada <= 100 ? 'ocupado' : 'libre';
```

## Características

- Cuadrícula de 80 espacios (4 columnas x 20) con colores por estado (libre /
  ocupado / sin datos).
- Tarjetas de resumen: total, libres, ocupados y porcentaje de disponibilidad.
- Filtros por columna (A-D) y por estado.
- Página de detalle por espacio (`/espacios/:id`) con historial de cambios y
  botón para simular manualmente un nuevo evento.
- Mapa satelital con el polígono del terreno y el espacio seleccionado.
- Simulación automática: cada 8 segundos se actualiza aleatoriamente ~15% de
  los sensores (distancia, estado, fecha/hora e historial) en Firebase RTDB.
- Coordenadas y bounding box de cada espacio calculados por interpolación
  bilineal sobre los 4 puntos reales del terreno (ver `src/utils/geometria.js`).

## Estructura del proyecto

```
src/
├── components/
│   ├── ResumenEstacionamiento.jsx
│   ├── CuadriculaEstacionamiento.jsx
│   ├── EspacioCard.jsx
│   ├── FiltrosEspacios.jsx
│   ├── HistorialEspacio.jsx
│   └── MapaEstacionamiento.jsx
├── hooks/
│   ├── useEspacios.jsx
│   └── useHistorialEspacio.jsx
├── pages/
│   ├── Inicio.jsx
│   ├── Estacionamiento.jsx
│   └── DetalleEspacio.jsx
├── services/
│   └── firebase.js
├── utils/
│   ├── geometria.js
│   └── simulacion.js
├── App.jsx
└── main.jsx
```

## Requisitos previos

- Node.js 18 o superior
- Una cuenta de Firebase con un proyecto que tenga **Realtime Database**
  habilitada

## 1. Crear el proyecto de Firebase

1. Ve a [https://console.firebase.google.com/](https://console.firebase.google.com/)
   y crea un nuevo proyecto.
2. En el menú lateral entra a **Build > Realtime Database** y haz clic en
   **Crear base de datos**. Elige una ubicación y comienza en **modo de
   prueba** (o configura tus propias reglas de seguridad).
3. En **Configuración del proyecto > General**, agrega una app web (ícono
   `</>`) y copia el objeto `firebaseConfig` que se genera.

### Reglas sugeridas para desarrollo/pruebas

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

> Para producción, restringe estas reglas según tus necesidades de seguridad.

## 2. Instalación

```bash
git clone <URL_DEL_REPOSITORIO>
cd parqueadero-uteq
npm install
```

## 3. Configurar variables de entorno

Copia el archivo de ejemplo y reemplaza los valores con los de tu proyecto de
Firebase:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=https://tu_proyecto-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). Al cargar por primera
vez, la app detecta que el nodo `espacios` está vacío en Firebase y siembra
automáticamente los 80 espacios iniciales (con su historial correspondiente).

## 5. Compilar para producción

```bash
npm run build
npm run preview
```

## Estructura de datos en Firebase RTDB

```json
{
  "espacios": {
    "ESP-C01-01": {
      "id": "ESP-C01-01",
      "columna": 1,
      "numero": 1,
      "distanciaDetectada": 135.4,
      "estado": "libre",
      "fechaHora": 1786676400000,
      "ubicacion": {
        "nombre": "Parqueadero UTEQ - Campus La María",
        "latitud": -1.01227,
        "longitud": -79.46828,
        "boundingBox": {
          "norte": -1.012261,
          "sur": -1.012302,
          "oeste": -79.468299,
          "este": -79.46824
        }
      }
    }
  },
  "historial": {
    "ESP-C01-01": {
      "1786676100000": {
        "distanciaDetectada": 38.5,
        "estado": "ocupado",
        "fechaHora": 1786676100000
      }
    }
  }
}
```

## Cálculo de distribución de los 80 espacios

- Terreno delimitado por 4 puntos GPS (P1-P4), largo promedio ≈ 91.37 m,
  ancho promedio ≈ 26.34 m, área ≈ 2405.74 m².
- División en 4 columnas x 20 espacios: cada celda mide aproximadamente
  6.58 m de ancho x 4.57 m de largo (≈ 30.08 m²).
- Las coordenadas de cada celda (bounding box y centro) se calculan por
  interpolación bilineal entre los 4 puntos del terreno en
  `src/utils/geometria.js`, evitando asumir un rectángulo perfecto.

## Autor

Emerson Guerrero Olaya — Telemática, UTEQ.
