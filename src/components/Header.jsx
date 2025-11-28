import { Link } from "react-scroll";

export default function Header() {
  const headerHeigh = -60;
  return (
    <header className="bg-[#1b4332] text-[#b7e4c7] p-4 flex justify-center align-center space-x-8 text-lg sticky top-0 z-50">
      <Link to="inicio" smooth duration={400} offset={headerHeigh}>
        Inicio
      </Link>
      <Link to="about" smooth duration={400} offset={headerHeigh}>
        About Me
      </Link>
      <Link to="projects" smooth duration={400} offset={headerHeigh}>
        Projects
      </Link>
      <Link to="contact" smooth duration={400} offset={headerHeigh}>
        Contact
      </Link>
    </header>
  );
}
