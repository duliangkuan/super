import { motion } from 'framer-motion'
import { Cpu, Globe, FlaskConical, Rocket } from 'lucide-react'
import { cn } from '../lib/utils'

const iconMap = {
  Cpu,
  Globe,
  FlaskConical,
  Rocket,
}

export default function CultureBento({ culture }) {
  const items = culture.items

  const layouts = [
    'lg:col-span-2 lg:row-span-2 min-h-[220px]',
    'lg:col-span-2 min-h-[180px]',
    'lg:col-span-2 min-h-[180px]',
    'lg:col-span-4 min-h-[160px]',
  ]

  return (
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-3xl font-bold text-white md:text-4xl"
        >
          {culture.title}
        </motion.h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Cpu
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={cn(
                  'group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur-[16px] transition-shadow duration-300',
                  layouts[i] ?? '',
                )}
              >
                <motion.span
                  className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      'linear-gradient(110deg, transparent 30%, rgba(0,240,255,0.5) 50%, transparent 70%)',
                    backgroundSize: '220% 100%',
                  }}
                  animate={{
                    backgroundPosition: ['0% 50%', '200% 50%'],
                  }}
                  transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.6 }}
                />
                <div className="pointer-events-none absolute inset-[1px] rounded-[22px] bg-cosmos/80 backdrop-blur-[16px]" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-node/25 bg-node/10 text-node shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-body md:text-base">{item.desc}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
