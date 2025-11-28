import Header from "./components/Header";
import Inicio from "./components/Inicio";
import About from "./components/About";
import Projects from "./components/Projects";

function App() {
  return (
    <>
      <div className="font-mono">
        <Header></Header>
        <Inicio></Inicio>
        <About></About>
        <Projects></Projects>
      </div>
    </>
  );
}

export default App;
