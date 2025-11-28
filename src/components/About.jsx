import { Element } from "react-scroll";

export default function About() {
  const skills = [
    {
      name: "C#",
      src: new URL("../images/skills/Csharp_Logo.png", import.meta.url).href,
    },
    {
      name: ".NET",
      src: new URL("../images/skills/Microsoft_.NET_logo.png", import.meta.url)
        .href,
    },
    {
      name: "CSS",
      src: new URL("../images/skills/CSS3_logo.png", import.meta.url).href,
    },
    {
      name: "HTML",
      src: new URL("../images/skills/HTML5_logo.png", import.meta.url).href,
    },

    {
      name: "JavaScript",
      src: new URL("../images/skills/JavaScript-logo.png", import.meta.url)
        .href,
    },
    {
      name: "Node.js",
      src: new URL("../images/skills/nodejs.png", import.meta.url).href,
    },
    {
      name: "Python",
      src: new URL("../images/skills/Python-logo-notext.png", import.meta.url)
        .href,
    },
    {
      name: "React",
      src: new URL("../images/skills/React-icon.png", import.meta.url).href,
    },
    {
      name: "SQL",
      src: new URL("../images/skills/sql.png", import.meta.url).href,
    },
    {
      name: "Git",
      src: new URL("../images/skills/git.png", import.meta.url).href,
    },
  ];

  return (
    <Element name="about">
      <section className="bg-[#40916c] min-h-[calc(100vh-60px)] flex justify-center flex-col">
        <div className="flex justify-center p-5 text-white">
          <h1 className="text-5xl underline underline-offset-4">About Me</h1>
        </div>
        <div>
          <div className="flex justify-around max-w-4xl mx-auto text-white text-lg p-4">
            <div className="w-[400px] text-2xl">
              <p>
                Soy un desarrollador en busca de desafios. Me gusta buscar la
                solucion mas efectiva a problemas. Recientemente he terminado el
                cursado de la Tecnicatura en Programacion en UTN FRSN. Me siento
                bien trabajando en equipo y adaptandome a nuevos conocimientos.
              </p>
            </div>
            <div>
              <img
                src="src\images\foto.jpg"
                alt="yo"
                width={320}
                height={320}
              />
            </div>
          </div>
          <div className="flex flex-col justify-center max-w-4xl mx-auto text-white text-lg p-4">
            <div className="flex justify-center p-4">
              <h1 className="text-5xl underline underline-offset-4">Skills</h1>
            </div>
            <div className="flex content-center gap-2">
              {skills.map(({ name, src }) => (
                <figure key={name} className="flex items-center ">
                  <img
                    src={src}
                    alt={name}
                    className="h-[100px] w-[100px] object-contain"
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
}
