import Compteur from "./components/Compteur";

function App() {
  return(
    <div className="container mx-auto">
    <Compteur initial={0}/>
    <Compteur initial={1}/>
    <Compteur initial={2}/>
    <Compteur initial={3}/>
    <Compteur initial={4}/>
    <Compteur initial={5}/>
    </div>
  );
}

export default App
