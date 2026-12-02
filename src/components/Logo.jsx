export default function Logo() {
  return (
    <svg className="logo" width="44" height="20" viewBox="0 0 44 20" aria-hidden="true">
      <path d="M6 10H38" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="6" cy="10" r="6" fill="var(--done)" />
      <circle cx="22" cy="10" r="6" fill="var(--done)" />
      <circle cx="38" cy="10" r="6" fill="var(--accent)" />
    </svg>
  )
}
