"use client"

import { useState } from "react"

function NicheCard({ niche }) {
  const [showVisualization, setShowVisualization] = useState(false)

  return (
    <div className="niche-card">
      <h3 className="niche-title">{niche.name}</h3>
      <p className="niche-description">{niche.description}</p>
      <button className="niche-button" onClick={() => setShowVisualization(!showVisualization)}>
        {showVisualization ? "Hide Visualization" : "View/Edit Visualization"}
      </button>
      {showVisualization && (
        <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "#f0f9ff", borderRadius: "6px" }}>
          <p style={{ fontSize: "13px", color: "#666" }}>Visualization editor for: {niche.name}</p>
          <p style={{ fontSize: "12px", color: "#999", marginTop: "8px" }}>
            (Drag-drop mind map will be rendered here)
          </p>
        </div>
      )}
    </div>
  )
}

export default NicheCard
