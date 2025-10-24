import "../styles/components/ProblemSolution.css"

function ProblemSolution({ problem, solution }) {
  return (
    <div className="problem-solution">
      <h2>Problem & Solution</h2>
      <div className="ps-grid">
        <div className="ps-card problem-card">
          <h3>Problem Statement</h3>
          <p>{problem}</p>
        </div>
        <div className="ps-card solution-card">
          <h3>Proposed Solution</h3>
          <p>{solution}</p>
        </div>
      </div>
    </div>
  )
}

export default ProblemSolution
