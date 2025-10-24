"use client"

import { useState } from "react"
import "../styles/components/CompetitorAnalysis.css"

function CompetitorAnalysis({ competitors }) {
  const [expandedId, setExpandedId] = useState(null)

  const toggleExpand = (index) => {
    setExpandedId(expandedId === index ? null : index)
  }

  return (
    <div className="competitor-analysis">
      <h2>Competitor Analysis</h2>
      <div className="competitors-list">
        {competitors.map((competitor, index) => (
          <div key={index} className="competitor-card">
            <div className="competitor-header" onClick={() => toggleExpand(index)}>
              <h3>{competitor.name}</h3>
              <span className="expand-icon">{expandedId === index ? "−" : "+"}</span>
            </div>
            {expandedId === index && (
              <div className="competitor-details">
                <div className="detail-section">
                  <h4>Pros</h4>
                  <ul>
                    {competitor.pros.map((pro, i) => (
                      <li key={i}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="detail-section">
                  <h4>Cons</h4>
                  <ul>
                    {competitor.cons.map((con, i) => (
                      <li key={i}>{con}</li>
                    ))}
                  </ul>
                </div>
                <div className="detail-section">
                  <h4>Opportunities</h4>
                  <ul>
                    {competitor.opportunities.map((opp, i) => (
                      <li key={i}>{opp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CompetitorAnalysis
