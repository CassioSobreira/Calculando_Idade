
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Resultado from "./pages/Resultado";
import Evento from "./pages/Evento";
import ResultadoEvento from "./pages/ResultadoEvento";
import Navbar from "./components/Navbar";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/resultado", element: <Resultado /> },
  { path: "/evento", element: <Evento /> },
  { path: "/resultado-evento", element: <ResultadoEvento /> },
]);

function App() {
  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-start font-sans p-4">
      <Navbar />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
