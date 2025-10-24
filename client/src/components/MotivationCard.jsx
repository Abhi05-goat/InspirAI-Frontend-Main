function MotivationCard({ motivation }) {
  return (
    <div className="motivation-card">
      <h3 className="motivation-card-title">Your Motivation</h3>
      <p className="motivation-card-content">{motivation || "No motivation provided"}</p>
    </div>
  )
}

export default MotivationCard
