const SummaryStats = ({ summary }) => {
  return (
    <div className="stats stats-vertical sm:stats-horizontal bg-base-100 border-base-300 w-full border shadow-sm">
      <div className="stat">
        <div className="stat-title">Total resep</div>
        <div className="stat-value">{summary.total}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Resep favorit</div>
        <div className="stat-value text-error">{summary.favorites}</div>
      </div>
    </div>
  )
}

export default SummaryStats
