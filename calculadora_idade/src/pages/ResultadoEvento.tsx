
import { useLocation, useNavigate } from "react-router-dom";
import { calcularTempoParaEvento } from "../logic/calcular_evento";

function ResultadoEvento() {
  const navigate = useNavigate();
  const location = useLocation();
  const { day, month, year } = location.state || {};

  const timeLeft = calcularTempoParaEvento(day, month, year);

  if (!timeLeft) {
    return (
      <div className="text-center text-red-500 mt-20">
        <p>Data inválida ou no passado. <button onClick={() => navigate("/evento")}>Tentar novamente</button></p>
      </div>
    );
  }

  return (
    <section className="text-center text-5xl md:text-7xl font-extrabold italic mt-20">
      <p><span className="text-cyan-400">{timeLeft.years}</span> anos</p>
      <p><span className="text-cyan-400">{timeLeft.months}</span> meses</p>
      <p><span className="text-cyan-400">{timeLeft.days}</span> dias</p>
      <p className="text-slate-300 text-xl mt-4">faltam para o evento</p>
      <button
        onClick={() => navigate("/evento")}
        className="mt-10 bg-cyan-400 px-6 py-3 rounded-lg shadow-lg hover:bg-cyan-300 transition"
      >
        Calcular outra data
      </button>
    </section>
  );
}

export default ResultadoEvento;
