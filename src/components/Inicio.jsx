import { Element } from "react-scroll";
import { ReactTyped } from "react-typed";

export default function Inicio() {
  return (
    <Element name="inicio">
      <section className="bg-[#2d6a4f] min-h-[calc(100vh-60px)] flex items-center justify-center">
        <div className="text-center text-white pb-[60px]">
          <h1 className="text-5xl">
            Hola, soy <span className="font-bold">Agustín</span>
          </h1>
          <div className="text-xl md:text-2xl mt-4">
            <p>
              Desarrollador{" "}
              <span>
                <ReactTyped
                  strings={["FrontEnd", "BackEnd", "FullStack"]}
                  typeSpeed={60}
                  backSpeed={70}
                  loop
                />
              </span>
            </p>
          </div>
          <div className="flex justify-center space-x-6 mt-8">
            <button className="border border-[#40916c] rounded-lg px-4 py-3 hover:bg-[#40916c] hover:text-white transition">
              Proyectos
            </button>
            <button className="border border-[#40916c] rounded-lg px-4 py-3 hover:bg-[#40916c] hover:text-white transition">
              Sobre Mi
            </button>
          </div>
        </div>
      </section>
    </Element>
  );
}
