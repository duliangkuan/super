import { motion } from 'framer-motion'

function ArrowConnector() {
  return (
    <div className="hidden h-10 w-14 shrink-0 self-center lg:block" aria-hidden>
      <svg className="h-full w-full text-node/60" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M4 20 H100"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
        />
        <motion.path
          d="M92 12 L108 20 L92 28"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="52"
          cy="20"
          r="3"
          fill="currentColor"
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>
    </div>
  )
}

function ArrowDown() {
  return (
    <div className="flex justify-center py-2 lg:hidden" aria-hidden>
      <svg viewBox="0 0 40 80" className="h-16 w-10 text-node/60">
        <motion.path
          d="M20 4 V68"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.3 }}
        />
        <motion.path
          d="M12 60 L20 72 L28 60"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </svg>
    </div>
  )
}

export default function Flywheel({ flywheel }) {
  const tasks = flywheel.tasks

  return (
    <section className="relative px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-center"
        >
          <h2 className="text-3xl font-bold text-white md:text-4xl">{flywheel.title}</h2>
          <p className="mt-3 text-lg text-node md:text-xl">{flywheel.tagline}</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center text-body md:text-lg"
        >
          {flywheel.core_mission}
        </motion.p>

        <div className="flex flex-col items-stretch lg:flex-row lg:items-center lg:justify-center">
          {tasks.map((task, index) => (
            <div key={task.title} className="contents">
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="glass relative w-full max-w-md flex-1 rounded-3xl p-6 md:max-w-none md:p-8 lg:min-w-0"
              >
                <div className="mb-3 inline-flex rounded-full border border-node/25 bg-node/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-node">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white md:text-2xl">{task.title}</h3>
                <p className="text-body leading-relaxed">{task.desc}</p>
                <motion.div
                  className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 lg:opacity-100"
                  style={{
                    boxShadow: 'inset 0 0 40px rgba(0, 240, 255, 0.06)',
                  }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.article>
              {index < tasks.length - 1 && (
                <>
                  <ArrowConnector />
                  <ArrowDown />
                </>
              )}
            </div>
          ))}
        </div>

        <motion.div
          className="pointer-events-none mx-auto mt-12 h-24 w-24 rounded-full border border-dashed border-node/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        />
        <p className="mt-4 text-center text-sm text-body/80">{flywheel.loop_caption}</p>
      </div>
    </section>
  )
}
