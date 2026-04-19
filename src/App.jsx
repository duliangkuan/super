import Hero from './components/Hero'
import Flywheel from './components/Flywheel'
import CultureBento from './components/CultureBento'
import TalentFilter from './components/TalentFilter'
import content from './data/content.json'

export default function App() {
  const { site, hero, flywheel_model, culture_benefits_bento, requirements } = content

  return (
    <div className="min-h-screen bg-cosmos">
      <Hero site={site} hero={hero} />
      <Flywheel flywheel={flywheel_model} />
      <CultureBento culture={culture_benefits_bento} />
      <TalentFilter requirements={requirements} />
      <footer className="border-t border-white/[0.06] px-4 py-10 text-center text-sm text-body">
        <p>
          {site.name} · {site.version}
        </p>
      </footer>
    </div>
  )
}
