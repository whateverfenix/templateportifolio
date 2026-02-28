import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import Navbar from "./components/Navbar";
import Header from "./components/Header";

function App() {
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  return (
    <>
      <Particles
      className="particles"
        id="tsparticles"
        init={particlesInit}
        options={{
          particles: {
            number: {
              value: 30,
              density: {
                enable: true,
                area: 900
              }
            },
            move: {
              enable: true,
              speed: 1
            },
            size: {
              value: 3
            }
          },
        }}
      />
      <Navbar />
      <Header />
    </>
  );
}

export default App;
