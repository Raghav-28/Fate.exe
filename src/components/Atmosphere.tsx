import type { Palette } from '../types'

export function Atmosphere({ palette }: { palette: Palette }) {
  return (
    <div className="atmosphere" aria-hidden="true">
      <div className="fog fog-a" style={{ ['--wash' as string]: palette.primary }} />
      <div className="fog fog-b" style={{ ['--wash' as string]: palette.secondary }} />
      <div className="vignette" />
      <div className="grain" />
    </div>
  )
}
