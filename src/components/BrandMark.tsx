import { Link } from 'react-router-dom'

export function BrandMark() {
  return (
    <Link to="/" className="brand" aria-label="Fate.exe home">
      <img src="/logo.svg" alt="" width={40} height={40} />
      <span>
        Fate<span className="brand-exe">.exe</span>
      </span>
    </Link>
  )
}
