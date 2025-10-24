function ConfidenceBadge({ score }) {
  let badgeClass = "confidence-low"
  let label = "Low"

  if (score >= 75) {
    badgeClass = "confidence-high"
    label = "High"
  } else if (score >= 50) {
    badgeClass = "confidence-medium"
    label = "Medium"
  }

  return (
    <div>
      <h3 className="card-title">Confidence Score</h3>
      <span className={`confidence-badge ${badgeClass}`}>
        {label} ({score}%)
      </span>
    </div>
  )
}

export default ConfidenceBadge
