import "../styles/components/BusinessNiches.css"

function BusinessNiches({ niches }) {
  return (
    <div className="business-niches">
      <h2>Business Niches</h2>
      <div className="niches-grid">
        {niches.map((niche) => (
          <div key={niche.id} className="niche-card">
            <h3>{niche.name}</h3>
            <p>{niche.description}</p>
            <button className="niche-button">View/Edit Visualization</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BusinessNiches
