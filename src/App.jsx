import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Estacionamiento from "./pages/Estacionamiento";
import DetalleEspacio from "./pages/DetalleEspacio";

function Topbar() {
  return (
    <header className="topbar">
      <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="brand">
          <div className="brand-mark">U</div>
          <div className="brand-text">
            <div className="t1">UTEQ Smart Parking</div>
            <div className="t2">Monitoreo telemático del parqueadero</div>
          </div>
        </div>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/estacionamiento">Parqueadero</NavLink>
      </nav>

      <span className="live-pill">
        <span className="live-dot" /> RTDB en vivo
      </span>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Topbar />
        <main>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/estacionamiento" element={<Estacionamiento />} />
            <Route path="/espacios/:id" element={<DetalleEspacio />} />
          </Routes>
        </main>
        <footer className="footer-note">
          Proyecto académico UTEQ · Aplicaciones Telemáticas Basadas en la Web · React + Firebase RTDB
        </footer>
      </div>
    </BrowserRouter>
  );
}
