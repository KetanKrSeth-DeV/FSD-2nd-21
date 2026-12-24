export function Brand({ compact = false }) {
  return <div className="brand">
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#8e83ff" />
      <path d="M9 15.5 20 9l11 6.5L20 22z" fill="#fff" />
      <path d="m9 20 11 6.5L31 20v4.3L20 31 9 24.3z" fill="#d5d1ff" />
      <path d="m9 17.8 11 6.4 11-6.4" fill="none" stroke="#5b50c6" strokeWidth="1.5" />
    </svg>
    {!compact && <span>StudyLane</span>}
  </div>;
}
