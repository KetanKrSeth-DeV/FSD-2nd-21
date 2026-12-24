export function MetricCard({ icon: Icon, tone, label, value, caption }) {
  return <div className="metric-card">
    <span className={`metric-icon tone-${tone}`}><Icon size={22} strokeWidth={1.8}/></span>
    <div><span className="metric-label">{label}</span><div className="metric-value">{value} <small>{caption}</small></div></div>
  </div>;
}
