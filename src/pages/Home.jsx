import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import VideoCard from "../components/VideoCard";
import { VIDEOS, STATS, SERVICES, NAME, TELEGRAM_URL } from "../data";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const TICKER = ["Short-Form Editing", "Motion Design", "Premiere Pro", "After Effects", "Reels", "YouTube Shorts", "TikTok"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-32 md:pt-40">
        <div className="glow-blob -left-32 top-20 h-96 w-96 bg-sky/20" />
        <div className="glow-blob -right-24 top-60 h-80 w-80 bg-navy-700/70" />

        <div className="relative mx-auto grid max-w-6xl items-end gap-10 md:grid-cols-2">
          <div className="pb-6 md:pb-24">
            <motion.span
              {...fade(0)}
              className="inline-block rounded-full border border-sky/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sky-soft"
            >
              Video Editor | Motion Designer
            </motion.span>
            <motion.h1
              {...fade(0.1)}
              className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl"
            >
              I'm {NAME.split(" ")[0]}.
              <br />
              <span className="text-sky">I cut videos that perform.</span>
            </motion.h1>
            <motion.p {...fade(0.2)} className="mt-6 max-w-md text-lg leading-relaxed text-sky-soft/90">
              High-quality, result-oriented short-form edits built in Premiere Pro and After Effects,
              made to stop the scroll and grow your audience.
            </motion.p>
            <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/works"
                className="rounded-full bg-sky px-7 py-3.5 font-semibold text-navy-900 transition hover:bg-sky-soft"
              >
                View My Works
              </Link>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-sky/40 px-7 py-3.5 font-semibold text-sky transition hover:bg-sky/10"
              >
                Message on Telegram
              </a>
            </motion.div>
          </div>

          {/* Photo — bottom is cropped by the container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute inset-x-6 bottom-0 top-10 rounded-t-[3rem] bg-gradient-to-b from-sky/30 to-navy-800" />
            <div className="relative h-[480px] overflow-hidden rounded-t-[3rem] border border-b-0 border-sky/30 md:h-[560px]">
              <img
                src="/yared.jpg"
                alt={NAME}
                fetchpriority="high"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-900 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* TICKER */}
      <section className="border-y border-sky/15 bg-navy-950/60 py-5">
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="mx-8 flex items-center gap-8 font-display text-xl text-sky/80">
                {t} <span className="text-sky/40">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl border border-sky/20 bg-navy-800/50 p-8 text-center"
            >
              <div className="font-display text-4xl font-bold text-white">{s.value}</div>
              <div className="mt-2 text-sm text-sky/80">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">What I do best</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl border border-sky/20 bg-gradient-to-b from-navy-800/80 to-navy-900 p-8 transition-colors hover:border-sky/50"
              >
                <div className="mb-5 font-display text-sm text-sky/60">0{i + 1}</div>
                <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-sky-soft/80">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORKS */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold text-white md:text-5xl">Recent edits</h2>
            <Link to="/works" className="text-sm font-semibold text-sky underline-offset-4 hover:underline">
              See all →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {VIDEOS.slice(0, 3).map((v, i) => (
              <VideoCard key={v.id} {...v} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-sky/25 bg-navy-800/60 px-8 py-16 text-center">
          <div className="glow-blob left-1/2 top-0 h-60 w-60 -translate-x-1/2 bg-sky/25" />
          <h2 className="relative font-display text-3xl font-bold text-white md:text-5xl">
            Ready to make your content stand out?
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-sky-soft/90">
            Send me a message and let's turn your footage into results.
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-block rounded-full bg-sky px-8 py-3.5 font-semibold text-navy-900 transition hover:bg-sky-soft"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
