import "../styles/components/MotivationCallout.css"

function MotivationCallout({ motivation }) {
  return (
    <div className="motivation-callout">
      <div className="motivation-icon">💡</div>
      <div className="motivation-content">
        <h2>Your Motivation</h2>
        <p>{motivation}</p>
      </div>
    </div>
  )
}

export default MotivationCallout
