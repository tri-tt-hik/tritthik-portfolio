import { useId } from 'react'

export default function DomainOrbit() {
  const gradient = `domain-orbit-${useId().replace(/:/g, '')}`
  return (
    <figure className="domain-orbit">
      <svg viewBox="0 0 600 290" role="img" aria-label="AI, computer vision, and web engineering connected in one practice">
        <defs><linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c4a05c" /><stop offset=".6" stopColor="#739ba7" /><stop offset="1" stopColor="#c4a05c" /></linearGradient></defs>
        <g className="domain-orbit-rings" fill="none" stroke={`url(#${gradient})`} strokeWidth="1">
          <ellipse cx="300" cy="145" rx="236" ry="75" transform="rotate(-18 300 145)" />
          <ellipse cx="300" cy="145" rx="204" ry="76" transform="rotate(24 300 145)" opacity=".55" />
          <ellipse cx="300" cy="145" rx="104" ry="103" opacity=".27" strokeDasharray="3 8" />
        </g>
        <circle className="orbit-core" cx="300" cy="145" r="45" />
        <circle cx="300" cy="145" r="56" fill="none" stroke="currentColor" strokeOpacity=".18" />
        <path d="M285 145h30m-15-15v30" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <g className="orbit-label"><rect x="59" y="140" width="76" height="42" rx="21" /><text x="97" y="167" textAnchor="middle">AI</text></g>
        <g className="orbit-label"><rect x="371" y="47" width="104" height="42" rx="21" /><text x="423" y="74" textAnchor="middle">Vision</text></g>
        <g className="orbit-label"><rect x="445" y="191" width="88" height="42" rx="21" /><text x="489" y="218" textAnchor="middle">Web</text></g>
      </svg>
      <figcaption>Models, perception, and the interfaces around them.</figcaption>
    </figure>
  )
}
