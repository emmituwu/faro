import { useState } from "react";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import Scene from "./Scene";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

const Contact = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | error | done

  // Faro es un juego imaginario: el formulario valida y confirma, pero no manda nada a ningún lado.
  const submit = (e) => {
    e.preventDefault();
    setState(emailOk(email.trim()) ? "done" : "error");
  };

  return (
    <section id="espera" className="w-screen bg-paper px-5 py-24 md:px-10">
      <div className="relative overflow-hidden rounded-3xl bg-deep px-5 py-24 text-paper">
        <div className="window-clip absolute left-10 top-12 hidden h-72 w-48 overflow-hidden opacity-80 xl:block">
          <Scene island={0} quality={0.45} />
        </div>
        <div className="window-clip absolute bottom-12 right-10 hidden h-64 w-44 overflow-hidden opacity-80 xl:block">
          <Scene island={2} quality={0.45} />
        </div>

        <div className="relative flex flex-col items-center text-center">
          <p className="eyebrow mb-8 text-lamp">Lista de espera</p>

          <AnimatedTitle title="Te avisamos <br /> cuando <i>zarpe</i>" containerClass="text-paper" />

          <p className="mt-8 max-w-md text-paper/75">
            Un solo mail, el día que salga. Nada más.
          </p>

          {state === "done" ? (
            <p role="status" className="display mt-10 text-2xl text-lamp">
              Listo. Guardamos un lugar en el bote para vos.
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="email" className="sr-only">
                Tu mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="tu@mail.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state === "error") setState("idle");
                }}
                aria-invalid={state === "error"}
                aria-describedby={state === "error" ? "email-error" : undefined}
                className="min-w-0 flex-1 rounded-full border border-paper/25 bg-night/40 px-5 py-3 text-paper placeholder:text-paper/40 focus:border-lamp focus:outline-none"
              />
              <Button type="submit" title="Avisame" containerClass="justify-center bg-lamp text-night hover:bg-paper" />
            </form>
          )}
          {state === "error" && (
            <p id="email-error" className="mt-3 text-sm text-ember">
              Ese mail no parece completo. Revisalo y probá de nuevo.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
