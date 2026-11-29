import aurora from '../aurora.svg'
import GalacticBand from './GalacticBand'

export default function CosmicBackground({ flightRef, showAurora }) {
  return (
    <div className="cosmic-background" aria-hidden="true">
      <div className="cosmic-nebula" />
      <div className="cosmic-dust" />
      {showAurora && (
        <div className="cosmic-aurora">
          <div className="aurora-curtain"><img src={aurora} alt="" decoding="async" /></div>
          <div className="aurora-curtain aurora-curtain-near"><img src={aurora} alt="" decoding="async" /></div>
        </div>
      )}
      <div className="cosmic-stars" />
      {flightRef && <GalacticBand flightRef={flightRef} />}
    </div>
  )
}
