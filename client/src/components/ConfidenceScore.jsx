import "../styles/components/ConfidenceScore.css"

function ConfidenceScore({ score }) {
  const getScoreColor = (level) => {
    switch (level) {
      case "high":
        return "#10b981"
      case "medium":
        return "#f59e0b"
      case "low":
        return "#ef4444"
      default:
        return "#2563eb"
    }
  }

  return (
    <div className="confidence-score">
      <h2>Confidence Score</h2>
      <div className="score-container">
        <div className="score-badge" style={{ borderColor: getScoreColor(score.level) }}>
          <div className="score-value" style={{ color: getScoreColor(score.level) }}>
            {score.score}/10
          </div>
          <div className="score-level" style={{ color: getScoreColor(score.level) }}>
            {score.level.toUpperCase()}
          </div>
        </div>
        <div className="score-reasoning">
          <p>{score.reasoning}</p>
        </div>
      </div>
    </div>
  )
}

export default ConfidenceScore
