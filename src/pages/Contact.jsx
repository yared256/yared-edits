import { motion } from "framer-motion";
import { TELEGRAM, TELEGRAM_URL, PHONE_DISPLAY, PHONE_TEL } from "../data";

const Card = ({ href, label, value, cta, external, icon }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel="noreferrer"
    className="group flex items-center justify-between gap-2 rounded-2xl border border-sky/25 bg-navy-800/60 p-4 transition hover:border-sky/70 hover:bg-navy-800 sm:gap-4 sm:rounded-3xl sm:p-6"
  >
    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky text-navy-900 sm:h-12 sm:w-12">{icon}</span>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.2em] text-sky/60">{label}</div>
        <div className="break-words font-display text-base font-semibold text-white sm:text-xl">{value}</div>
      </div>
    </div>
    <span className="hidden text-sm font-semibold text-sky transition group-hover:translate-x-1 sm:block">{cta} →</span>
  </a>
);

export default function Contact() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-36">
      <div className="glow-blob left-1/2 top-24 h-96 w-96 -translate-x-1/2 bg-sky/15" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-2xl text-center"
      >
        <span className="rounded-full border border-sky/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sky-soft">
          Contact
        </span>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Let's create something
          <span className="text-sky"> great.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-sky-soft/90 sm:text-lg">
          Tell me about your project. I focus on high-quality work and results you can see in your numbers.
        </p>

        <div className="mt-9 flex flex-col gap-3 text-left sm:mt-12 sm:gap-4">
          <Card
            href={TELEGRAM_URL}
            external
            label="Telegram"
            value={`@${TELEGRAM}`}
            cta="Message me"
            icon={
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
              </svg>
            }
          />
          <Card
            href={PHONE_TEL}
            label="Phone"
            value={PHONE_DISPLAY}
            cta="Call now"
            icon={
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
              </svg>
            }
          />
        </div>
      </motion.div>
    </section>
  );
}
