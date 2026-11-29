import aurora from '../aurora.svg'
import GalacticBand from './GalacticBand'

export default function CosmicBackground({ flightRef }) {
  return (
    <div className="cosmic-background" aria-hidden="true">
      <div className="cosmic-nebula" />
      <div className="cosmic-dust" />
      <div className="cosmic-aurora">
        <div className="aurora-curtain aurora-curtain-far"><img src={aurora} alt="" decoding="async" /></div>
        <div className="aurora-curtain aurora-curtain-near"><img src={aurora} alt="" decoding="async" /></div>
      </div>
      <div className="cosmic-stars" />
      {flightRef && <GalacticBand flightRef={flightRef} />}
    </div>
  )
}
