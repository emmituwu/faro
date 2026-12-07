import { FaGithub } from "react-icons/fa";
import { Logo } from "./Navbar";

const Footer = () => (
  <footer className="w-screen bg-night py-10 text-paper">
    <div className="container mx-auto flex flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-10">
      <div className="flex items-center gap-3">
        <Logo className="size-8" />
        <p className="max-w-md text-sm text-paper/70">
          Faro es un juego imaginario. Este sitio es un proyecto de práctica de{" "}
          <a href="https://github.com/emmituwu" className="text-paper underline underline-offset-4 hover:text-lamp">
            Emma Seo
          </a>
          .
        </p>
      </div>

      <a
        href="https://github.com/emmituwu/awwwards"
        className="inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-lamp"
      >
        <FaGithub aria-hidden="true" /> Ver el código
      </a>
    </div>
  </footer>
);

export default Footer;
