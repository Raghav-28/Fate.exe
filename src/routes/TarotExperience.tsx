import type { CSSProperties } from 'react'
import { AnimatePresence } from 'motion/react'
import { Atmosphere } from '../components/Atmosphere'
import { BrandMark } from '../components/BrandMark'
import { SiteNav } from '../components/SiteNav'
import { DeckStage } from '../components/DeckStage'
import { FarewellScene } from '../components/FarewellScene'
import { ParticleField } from '../components/ParticleField'
import { SpreadScene } from '../components/SpreadScene'
import { SummaryScene } from '../components/SummaryScene'
import { WelcomeScene } from '../components/WelcomeScene'
import { useTarotReading } from '../hooks/useTarotReading'
import type { Palette } from '../types'

const DECK_SCENES = new Set(['awakening', 'selecting', 'revealing', 'meaning'])

function paletteVars(palette: Palette): CSSProperties {
  return {
    ['--card-primary' as string]: palette.primary,
    ['--card-secondary' as string]: palette.secondary,
    ['--card-glow' as string]: palette.glow,
    ['--card-dark' as string]: palette.dark,
  }
}

export default function TarotExperience() {
  const reading = useTarotReading()
  const deckVisible = DECK_SCENES.has(reading.scene)

  return (
    <div className={reading.scene === 'welcome' ? 'world' : 'world is-open'} style={paletteVars(reading.palette)}>
      <Atmosphere palette={reading.palette} />
      <ParticleField tint={reading.palette.glow} />
      <div className="veil" />
      <BrandMark />
      <SiteNav />
      <main className="experience">
        <AnimatePresence>
          {reading.scene === 'welcome' && (
            <WelcomeScene key="welcome" onBegin={reading.begin} history={reading.history} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {deckVisible && (
            <DeckStage
              key="deck"
              scene={reading.scene}
              cards={reading.available}
              current={reading.current}
              pickedCount={reading.pickedCount}
              revealedIds={reading.pickedIds}
              onReady={reading.deckReady}
              onChoose={reading.choose}
              onMeaning={reading.showMeaning}
              onContinue={reading.continueReading}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {reading.scene === 'spread' && (
            <SpreadScene key="spread" cards={reading.selected} onContinue={reading.openSummary} />
          )}
          {reading.scene === 'summary' && (
            <SummaryScene
              key="summary"
              cards={reading.selected}
              story={reading.story}
              onContinue={reading.openFarewell}
            />
          )}
          {reading.scene === 'farewell' && (
            <FarewellScene
              key="farewell"
              cards={reading.selected}
              story={reading.story}
              history={reading.history}
              onRestart={reading.restart}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
