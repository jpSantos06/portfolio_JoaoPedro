import { Mail, MessageCircle, Phone } from "lucide-react";
import Card from "../components/Card.jsx";

export default function Contact() {
  return (
    <section className="mx-auto max-w-3xl">
      <p className="text-sm font-semibold tracking-[0.2em] text-copper-600 dark:text-copper-400">CONTATO</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Vamos conversar?</h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
        Se quiser falar sobre projetos, oportunidades ou tecnologia, entre em contato comigo por um dos canais abaixo.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <Card>
          <div className="mb-4 inline-flex rounded-lg bg-copper-500/10 p-3 text-copper-600 dark:text-copper-400">
            <Mail size={22} />
          </div>
          <h2 className="font-semibold">E-mail</h2>
          <a
            href="mailto:j.pedrosantossous@gmail.com"
            className="mt-2 block break-all text-sm text-slate-600 transition hover:text-copper-500 dark:text-slate-400 dark:hover:text-copper-400"
          >
            j.pedrosantossous@gmail.com
          </a>
        </Card>

        <Card>
          <div className="mb-4 inline-flex rounded-lg bg-copper-500/10 p-3 text-copper-600 dark:text-copper-400">
            <Phone size={22} />
          </div>
          <h2 className="font-semibold">Telefone</h2>
          <a
            href="tel:+5598992079506"
            className="mt-2 block text-sm text-slate-600 transition hover:text-copper-500 dark:text-slate-400 dark:hover:text-copper-400"
          >
            (98) 99207-9506
          </a>
          <a
            href="https://wa.me/5598992079506"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-copper-600 transition hover:text-copper-500 dark:text-copper-400"
          >
            <MessageCircle size={17} /> Conversar pelo WhatsApp
          </a>
        </Card>
      </div>
    </section>
  );
}
