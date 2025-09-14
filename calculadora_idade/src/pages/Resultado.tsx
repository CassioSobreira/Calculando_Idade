
import { useLocation, useNavigate } from "react-router-dom";
import { calcularIdade } from "../logic/calcular_idade";

function Resultado() {
  const navigate = useNavigate();
  const location = useLocation();
  const { day, month, year } = location.state || {};

  const idade = calcularIdade(day, month, year);

  if (!idade) {
    return (
      <div className="text-center text-red-500 mt-20">
        <p>Data inválida. <button onClick={() => navigate("/")}>Tentar novamente</button></p>
      </div>
    );
  }

  return (
    <section className="text-center text-5xl md:text-7xl font-extrabold italic mt-20">
      <p><span className="text-cyan-400">{idade.years}</span> anos</p>
      <p><span className="text-cyan-400">{idade.months}</span> meses</p>
      <p><span className="text-cyan-400">{idade.days}</span> dias</p>
    </section>
  );
}

export default Resultado;
