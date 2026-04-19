import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

const nodePositions = [
  { left: '8%', top: '18%', delay: 0 },
  { left: '78%', top: '12%', delay: 0.4 },
  { left: '22%', top: '62%', delay: 0.8 },
  { left: '88%', top: '48%', delay: 1.2 },
  { left: '45%', top: '28%', delay: 1.6 },
  { left: '12%', top: '82%', delay: 2 },
]

function parseFormula(formula) {
  const key = '10*10=100'
  const i = formula.indexOf(key)
  if (i === -1) {
    return { before: formula, highlight: null, after: '' }
  }
  return {
    before: formula.slice(0, i),
    highlight: key,
    after: formula.slice(i + key.length),
  }
}

export default function Hero({ site, hero }) {
  const { before, highlight, after } = parseFormula(hero.formula)

  const headlineChars = hero.headline.split('')

  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-16 md:pb-32 md:pt-24">
      {/* 缓动网格 + 节点 */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 240, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 40%, rgba(112, 0, 255, 0.15) 0%, transparent 45%), radial-gradient(circle at 70% 60%, rgba(0, 240, 255, 0.1) 0%, transparent 40%)',
          backgroundSize: '200% 200%',
        }}
      />

      {nodePositions.map((n, idx) => (
        <motion.span
          key={idx}
          className="pointer-events-none absolute h-2 w-2 rounded-full bg-node shadow-[0_0_12px_2px_rgba(0,240,255,0.6)]"
          style={{ left: n.left, top: n.top }}
          animate={{ opacity: [0.35, 1, 0.35], scale: [1, 1.2, 1] }}
          transition={{
            duration: 4 + idx * 0.3,
            repeat: Infinity,
            delay: n.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-4"
        >
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-sm text-body backdrop-blur-md">
            {site.name}
          </span>
          <span className="text-sm text-body/90">{site.version}</span>
        </motion.div>

        <h1 className="mb-8 text-center text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
          <span className="inline-flex flex-wrap justify-center gap-x-1 overflow-hidden">
            {headlineChars.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.04 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ display: ch === ' ' ? 'inline' : 'inline-block' }}
              >
                {ch === ' ' ? '\u00a0' : ch}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mb-10 max-w-3xl text-center text-lg text-body md:text-xl"
        >
          {hero.sub_headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto mb-10 flex flex-wrap items-center justify-center gap-3 text-center"
        >
          <span className="text-body md:text-lg">{before}</span>
          {highlight && (
            <motion.span
              className={cn(
                'relative rounded-2xl border border-node/40 bg-gradient-to-r from-node/20 to-pulse/25 px-5 py-2.5 font-mono text-lg font-bold text-node shadow-[0_0_24px_rgba(0,240,255,0.35)] md:text-2xl',
              )}
              animate={{ boxShadow: ['0 0 20px rgba(0,240,255,0.25)', '0 0 36px rgba(112,0,255,0.35)', '0 0 20px rgba(0,240,255,0.25)'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {highlight}
            </motion.span>
          )}
          {after && <span className="text-body md:text-lg">{after}</span>}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mx-auto max-w-3xl text-center text-base leading-relaxed text-body md:text-lg"
        >
          {hero.description}
        </motion.p>
      </div>
    </section>
  )
}
