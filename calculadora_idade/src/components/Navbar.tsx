
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const active = "text-cyan-400 font-bold border-b-2 border-cyan-400";
  const inactive = "text-slate-300 hover:text-cyan-300 transition";

  return (
    <nav className="flex justify-center gap-8 mb-8 text-lg">
      <Link to="/" className={location.pathname === "/" ? active : inactive}>
        Calcular Idade
      </Link>
      <Link to="/evento" className={location.pathname === "/evento" ? active : inactive}>
        Tempo para Evento
      </Link>
    </nav>
  );
};

export default Navbar;
