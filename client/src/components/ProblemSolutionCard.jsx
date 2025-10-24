function ProblemSolutionCard({ problem, solution }) {
  return (
    <div className="problem-solution-container">
      <div className="problem-card">
        <h3 className="problem-card-title">Problem Statement</h3>
        <p className="problem-card-content">{problem || "No problem statement provided"}</p>
      </div>
      <div className="solution-card">
        <h3 className="solution-card-title">Proposed Solution</h3>
        <p className="solution-card-content">{solution || "No solution provided"}</p>
      </div>
    </div>
  )
}

export default ProblemSolutionCard
