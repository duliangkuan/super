import { motion } from 'framer-motion'
import { Sparkles, Waves, ShieldAlert } from 'lucide-react'

export default function TalentFilter({ requirements }) {
  const {
    title,
    ideal_persona_title,
    hard_skills_title,
    under_water_title,
    unsuitable_title,
    ideal_persona,
    hard_skills,
    under_water,
    unsuitable,
  } = requirements

  return (
    <section className="px-4 pb-28 pt-8 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-3xl font-bold text-white md:text-4xl"
        >
          {title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong mb-10 p-6 md:p-8"
        >
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-pulse">{ideal_persona_title}</h3>
          <p className="text-lg leading-relaxed text-body md:text-xl">{ideal_persona}</p>
        </motion.div>

        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-6 md:p-8"
          >
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-white">
              <Sparkles className="h-6 w-6 text-node drop-shadow-[0_0_12px_rgba(0,240,255,0.8)]" />
              {hard_skills_title}
            </h3>
            <ul className="space-y-4">
              {hard_skills.map((line, i) => (
                <li key={i} className="flex gap-3 text-body">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-node shadow-[0_0_8px_rgba(0,240,255,0.9)]" />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-6 md:p-8"
          >
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-white">
              <Waves className="h-6 w-6 text-pulse drop-shadow-[0_0_12px_rgba(112,0,255,0.8)]" />
              {under_water_title}
            </h3>
            <ul className="space-y-4">
              {under_water.map((line, i) => (
                <li key={i} className="flex gap-3 text-body">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-pulse shadow-[0_0_8px_rgba(112,0,255,0.9)]" />
                  <span className="leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6 backdrop-blur-[16px] md:p-8"
        >
          <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold text-alert">
            <ShieldAlert className="h-6 w-6 drop-shadow-[0_0_10px_rgba(255,51,102,0.6)]" />
            {unsuitable_title}
          </h3>
          <ul className="space-y-4">
            {unsuitable.map((line, i) => (
              <li
                key={i}
                className="flex gap-3 border-l-2 border-alert/40 pl-4 text-body"
              >
                <span className="leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
