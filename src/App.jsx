import { Outlet } from "react-router-dom";
import Compteur from "./components/Compteur";
import Home from "./pages/home/Home";
import Entete from "./entete/Entete";

function App() {
  return(
    <main className="container mx-auto">
      <Entete/>
      <Outlet />
    </main>
  );
}

export default App
