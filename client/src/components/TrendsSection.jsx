function TrendsSection({ trends }) {
  return (
    <div>
      <h2 className="section-title">Market Trends</h2>
      <div className="trends-container">
        {trends &&
          trends.map((trend, index) => (
            <div key={trend.id || index} className="trend-card">
              <div className="trend-number">{index + 1}</div>
              <h3 className="trend-title">{trend.title}</h3>
              <p className="trend-description">{trend.description}</p>
            </div>
          ))}
      </div>
    </div>
  )
}

export default TrendsSection
