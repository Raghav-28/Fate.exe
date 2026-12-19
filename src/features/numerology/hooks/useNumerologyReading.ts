import { useCallback, useMemo, useState } from 'react'
import { calculateBhagyank } from '../utils/calculateBhagyank'
import { calculateMulank } from '../utils/calculateMulank'
import { buildLoShuGrid } from '../utils/buildLoShuGrid'
import { generateNumerologyReading } from '../utils/generateNumerologyReading'
import { parseBirthDate } from '../utils/validateBirthDate'
import { playSound, primeAudio } from '../../../lib/sound'
import type { BirthDateParts, LoShuGridResult, NumerologyConvention } from '../utils/types'

export type NumerologyScene =
  | 'intro'
  | 'dob'
  | 'reveal'
  | 'grid'
  | 'overview'
  | 'insights'
  | 'detailed'
  | 'share'
  | 'farewell'

export function useNumerologyReading() {
  const [scene, setScene] = useState<NumerologyScene>('intro')
  const [dobInput, setDobInput] = useState('')
  const [parts, setParts] = useState<BirthDateParts | null>(null)
  const [dobError, setDobError] = useState<string | undefined>()
  const [convention, setConvention] = useState<NumerologyConvention>('dob-only')

  const mulank = useMemo(() => (parts ? calculateMulank(parts) : null), [parts])
  const bhagyank = useMemo(() => (parts ? calculateBhagyank(parts) : null), [parts])
  const grid: LoShuGridResult | null = useMemo(
    () => (parts ? buildLoShuGrid(parts, convention) : null),
    [parts, convention],
  )
  const reading = useMemo(
    () => (grid && mulank && bhagyank ? generateNumerologyReading(grid, mulank.value, bhagyank.value) : null),
    [grid, mulank, bhagyank],
  )

  const start = useCallback(() => {
    primeAudio()
    playSound('click')
    setScene('dob')
  }, [])
  const backToIntro = useCallback(() => {
    setDobError(undefined)
    setScene('intro')
  }, [])

  const submitDob = useCallback(() => {
    const result = parseBirthDate(dobInput)
    if (!result.valid || !result.parts) {
      setDobError(result.error)
      return
    }
    primeAudio()
    playSound('number')
    setDobError(undefined)
    setParts(result.parts)
    setScene('reveal')
  }, [dobInput])

  const toGrid = useCallback(() => {
    playSound('shuffle')
    setScene('grid')
  }, [])
  const toOverview = useCallback(() => {
    playSound('reveal')
    setScene('overview')
  }, [])
  const toInsights = useCallback(() => {
    playSound('reveal')
    setScene('insights')
  }, [])
  const toDetailed = useCallback(() => {
    playSound('flip')
    setScene('detailed')
  }, [])
  const toShare = useCallback(() => {
    playSound('flip')
    setScene('share')
  }, [])
  const toFarewell = useCallback(() => {
    playSound('complete')
    setScene('farewell')
  }, [])

  const restart = useCallback(() => {
    setScene('intro')
    setDobInput('')
    setParts(null)
    setDobError(undefined)
    setConvention('dob-only')
  }, [])

  return {
    scene,
    dobInput,
    setDobInput,
    dobError,
    parts,
    convention,
    setConvention,
    mulank,
    bhagyank,
    grid,
    reading,
    start,
    backToIntro,
    submitDob,
    toGrid,
    toOverview,
    toInsights,
    toDetailed,
    toShare,
    toFarewell,
    restart,
  }
}
