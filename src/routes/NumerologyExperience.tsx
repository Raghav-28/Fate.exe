import { AnimatePresence, useReducedMotion } from 'motion/react'
import { Atmosphere } from '../components/Atmosphere'
import { BrandMark } from '../components/BrandMark'
import { SiteNav } from '../components/SiteNav'
import { BirthDateInput } from '../components/numerology/BirthDateInput'
import { DetailedReading } from '../components/numerology/DetailedReading'
import { GridOverview } from '../components/numerology/GridOverview'
import { GridAnimation } from '../components/numerology/GridAnimation'
import { NumberReveal } from '../components/numerology/NumberReveal'
import { NumerologyFarewell } from '../components/numerology/NumerologyFarewell'
import { NumerologyInsights } from '../components/numerology/NumerologyInsights'
import { NumerologyIntro } from '../components/numerology/NumerologyIntro'
import { NumerologyShare } from '../components/numerology/NumerologyShare'
import { ParticleField } from '../components/ParticleField'
import { useNumerologyReading } from '../features/numerology/hooks/useNumerologyReading'
import { FALLBACK_PALETTE } from '../lib/palette'

export default function NumerologyExperience() {
  const n = useNumerologyReading()
  useReducedMotion()

  return (
    <div className="world is-open is-page">
      <Atmosphere palette={FALLBACK_PALETTE} />
      <ParticleField tint={FALLBACK_PALETTE.glow} />
      <div className="veil" />
      <BrandMark />
      <SiteNav />
      <main className="experience numerology-experience">
        <AnimatePresence mode="wait">
          {n.scene === 'intro' && <NumerologyIntro key="intro" onStart={n.start} />}
          {n.scene === 'dob' && (
            <BirthDateInput key="dob" value={n.dobInput} error={n.dobError} onChange={n.setDobInput} onSubmit={n.submitDob} onBack={n.backToIntro} />
          )}
          {n.scene === 'reveal' && n.parts && n.mulank && n.bhagyank && (
            <NumberReveal key="reveal" parts={n.parts} mulank={n.mulank} bhagyank={n.bhagyank} onContinue={n.toGrid} onBack={() => n.start()} />
          )}
          {n.scene === 'grid' && n.grid && n.reading && n.parts && (
            <GridAnimation key={`grid-${n.convention}`} parts={n.parts} grid={n.grid} label={n.reading.conventionLabel} onContinue={n.toOverview} />
          )}
          {n.scene === 'overview' && n.grid && n.reading && n.mulank && n.bhagyank && (
            <GridOverview key="overview" grid={n.grid} reading={n.reading} mulank={n.mulank} bhagyank={n.bhagyank} convention={n.convention} onConventionChange={n.setConvention} onContinue={n.toInsights} onBack={n.toGrid} />
          )}
          {n.scene === 'insights' && n.reading && (
            <NumerologyInsights key="insights" reading={n.reading} onContinue={n.toDetailed} onBack={n.toOverview} />
          )}
          {n.scene === 'detailed' && n.reading && n.grid && (
            <DetailedReading key="detailed" reading={n.reading} grid={n.grid} onContinue={n.toShare} onBack={n.toInsights} />
          )}
          {n.scene === 'share' && n.reading && n.grid && (
            <NumerologyShare key="share" grid={n.grid} reading={n.reading} onContinue={n.toFarewell} onBack={n.toDetailed} />
          )}
          {n.scene === 'farewell' && <NumerologyFarewell key="farewell" onRestart={n.restart} />}
        </AnimatePresence>
      </main>
    </div>
  )
}
