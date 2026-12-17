import aurora from '../aurora.svg'
import GalacticBand from './GalacticBand'

export default function CosmicBackground({ flightRef, showAurora, orbitActive }) {
  return (
    <div className={`cosmic-background${orbitActive ? ' is-covered' : ''}`} aria-hidden="true">
      <div className="cosmic-nebula" />
      <div className="cosmic-dust" />
      {showAurora && (
        <div className="cosmic-aurora">
          <div className="aurora-curtain"><img src={aurora} alt="" decoding="async" /></div>
          <div className="aurora-curtain aurora-curtain-near"><img src={aurora} alt="" decoding="async" /></div>
        </div>
      )}
      <div className="cosmic-stars" />
      {flightRef && !orbitActive && <GalacticBand flightRef={flightRef} />}
    </div>
  )
}
