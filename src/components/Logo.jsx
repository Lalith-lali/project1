export default function Logo({ light = true }) {
  return (
    <span className="logo" aria-label="Tayyaba Electronics and Electricals">
      <svg viewBox="0 0 44 26" width="40" height="24" aria-hidden="true">
        {['#E52521', '#F5A623', '#43b649', '#2f6fe0'].map((c, i) => (
          <path key={c} d={`M${2 + i * 4} 24a${20 - i * 4} ${20 - i * 4} 0 0 1 ${40 - i * 8} 0`} fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" />
        ))}
      </svg>
      <span className="logo-text"><b>Tayyaba</b><small>Electronics &amp; Electricals</small></span>
    </span>
  )
}
