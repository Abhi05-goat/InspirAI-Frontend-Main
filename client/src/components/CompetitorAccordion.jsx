"use client"

import { useState } from "react"

function CompetitorAccordion({ competitor }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="competitor-accordion">
      <div className="competitor-header" onClick={() => setIsOpen(!isOpen)}>
        <span className="competitor-name">{competitor.name}</span>
        <span className={`competitor-toggle ${isOpen ? "open" : ""}`}>▼</span>
      </div>
      {isOpen && (
        <div className="competitor-content open">
          {competitor.pros && (
            <div className="competitor-section">
              <h4 className="competitor-section-title">Pros</h4>
              <p className="competitor-section-content">{competitor.pros}</p>
            </div>
          )}
          {competitor.cons && (
            <div className="competitor-section">
              <h4 className="competitor-section-title">Cons</h4>
              <p className="competitor-section-content">{competitor.cons}</p>
            </div>
          )}
          {competitor.opportunities && (
            <div className="competitor-section">
              <h4 className="competitor-section-title">Opportunities</h4>
              <p className="competitor-section-content">{competitor.opportunities}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CompetitorAccordion
