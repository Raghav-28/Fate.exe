export type SoundName =
  | 'begin'
  | 'click'
  | 'shuffle'
  | 'select'
  | 'flip'
  | 'reveal'
  | 'number'
  | 'place'
  | 'complete'

const SOURCES: Record<SoundName, string> = {
  begin: '/sounds/begin.wav',
  click: '/sounds/click.wav',
  shuffle: '/sounds/shuffle.wav',
  select: '/sounds/select.wav',
  flip: '/sounds/flip.wav',
  reveal: '/sounds/reveal.wav',
  number: '/sounds/number.wav',
  place: '/sounds/place.wav',
  complete: '/sounds/complete.wav',
}

const VOLUMES: Record<SoundName, number> = {
  begin: 0.28,
  click: 0.32,
  shuffle: 0.62,
  select: 0.24,
  flip: 0.48,
  reveal: 0.2,
  number: 0.2,
  place: 0.16,
  complete: 0.22,
}

const cache = new Map<SoundName, HTMLAudioElement>()
let unlocked = false

function getAudio(name: SoundName): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null
  const existing = cache.get(name)
  if (existing) return existing
  const audio = new Audio(SOURCES[name])
  audio.preload = 'auto'
  audio.volume = VOLUMES[name]
  cache.set(name, audio)
  return audio
}

export function preloadSounds(names: SoundName[] = Object.keys(SOURCES) as SoundName[]) {
  for (const name of names) {
    const audio = getAudio(name)
    if (!audio) continue
    try {
      audio.load()
    } catch {
      // ignore preload failures
    }
  }
}

export function primeAudio() {
  if (unlocked || typeof window === 'undefined') return
  unlocked = true
  preloadSounds()
  // Best-effort unlock: browsers allow playback after a user gesture.
  // This silent attempt makes later scheduled sounds more reliable.
  const audio = getAudio('begin')
  if (!audio) return
  try {
    const original = audio.volume
    audio.volume = 0
    const played = audio.play()
    if (played && typeof played.then === 'function') {
      played
        .then(() => {
          audio.pause()
          audio.currentTime = 0
          audio.volume = original
        })
        .catch(() => {
          audio.volume = original
        })
    } else {
      audio.volume = original
    }
  } catch {
    // ignore
  }
}

export function playSound(name: SoundName) {
  const audio = getAudio(name)
  if (!audio) return
  try {
    const node = audio.cloneNode(true) as HTMLAudioElement
    node.volume = VOLUMES[name]
    const played = node.play()
    if (played && typeof played.catch === 'function') played.catch(() => {})
  } catch {
    // Browsers may block playback; fail silently.
  }
}
