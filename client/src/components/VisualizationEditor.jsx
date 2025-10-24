"use client"

import { useState, useRef } from "react"
import "../styles/components/VisualizationEditor.css"

function VisualizationEditor({ niches }) {
  const [selectedNiche, setSelectedNiche] = useState(niches[0]?.id || null)
  const [nodes, setNodes] = useState([
    { id: 1, label: "Core Idea", x: 150, y: 100 },
    { id: 2, label: "Feature 1", x: 50, y: 200 },
    { id: 3, label: "Feature 2", x: 250, y: 200 },
  ])
  const [connections, setConnections] = useState([
    { source: 1, target: 2 },
    { source: 1, target: 3 },
  ])
  const [draggingNode, setDraggingNode] = useState(null)
  const [connectMode, setConnectMode] = useState(false)
  const [selectedNodes, setSelectedNodes] = useState([])
  const canvasRef = useRef(null)

  const handleNodeMouseDown = (nodeId) => {
    setDraggingNode(nodeId)
  }

  const handleCanvasMouseMove = (e) => {
    if (draggingNode && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      setNodes(nodes.map((node) => (node.id === draggingNode ? { ...node, x, y } : node)))
    }
  }

  const handleCanvasMouseUp = () => {
    setDraggingNode(null)
  }

  const handleNodeClick = (nodeId) => {
    if (connectMode) {
      if (selectedNodes.includes(nodeId)) {
        setSelectedNodes(selectedNodes.filter((id) => id !== nodeId))
      } else {
        if (selectedNodes.length === 2) {
          setSelectedNodes([nodeId])
        } else {
          setSelectedNodes([...selectedNodes, nodeId])
          if (selectedNodes.length === 1) {
            setConnections([...connections, { source: selectedNodes[0], target: nodeId }])
            setSelectedNodes([])
          }
        }
      }
    }
  }

  const addNode = () => {
    const newId = Math.max(...nodes.map((n) => n.id), 0) + 1
    setNodes([...nodes, { id: newId, label: `Node ${newId}`, x: 100, y: 100 }])
  }

  const deleteNode = (nodeId) => {
    setNodes(nodes.filter((n) => n.id !== nodeId))
    setConnections(connections.filter((c) => c.source !== nodeId && c.target !== nodeId))
  }

  const deleteConnection = (index) => {
    setConnections(connections.filter((_, i) => i !== index))
  }

  const saveVisualization = async () => {
    const state = {
      niche: selectedNiche,
      nodes,
      connections,
      timestamp: new Date().toISOString(),
    }

    try {
      const response = await fetch("http://localhost:5000/api/visualization/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche: selectedNiche, state }),
      })
      const result = await response.json()
      alert("Visualization saved successfully!")
    } catch (error) {
      console.error("Error saving visualization:", error)
    }
  }

  return (
    <div className="visualization-editor">
      <h2>Mind Map Visualization</h2>

      <div className="editor-controls">
        <select
          value={selectedNiche}
          onChange={(e) => setSelectedNiche(Number(e.target.value))}
          className="niche-select"
        >
          {niches.map((niche) => (
            <option key={niche.id} value={niche.id}>
              {niche.name}
            </option>
          ))}
        </select>

        <button onClick={addNode} className="control-btn">
          + Add Node
        </button>
        <button onClick={() => setConnectMode(!connectMode)} className={`control-btn ${connectMode ? "active" : ""}`}>
          {connectMode ? "Cancel Connect" : "Connect Nodes"}
        </button>
        <button onClick={saveVisualization} className="control-btn save-btn">
          Save Visualization
        </button>
      </div>

      <div
        className="canvas"
        ref={canvasRef}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
      >
        <svg className="connections-svg">
          {connections.map((conn, idx) => {
            const source = nodes.find((n) => n.id === conn.source)
            const target = nodes.find((n) => n.id === conn.target)
            if (!source || !target) return null

            return (
              <g key={idx}>
                <line
                  x1={source.x + 40}
                  y1={source.y + 20}
                  x2={target.x + 40}
                  y2={target.y + 20}
                  stroke="#2563eb"
                  strokeWidth="2"
                />
                <polygon
                  points={`${target.x + 40},${target.y + 20} ${target.x + 35},${target.y + 15} ${target.x + 35},${target.y + 25}`}
                  fill="#2563eb"
                />
              </g>
            )
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className={`node ${draggingNode === node.id ? "dragging" : ""} ${selectedNodes.includes(node.id) ? "selected" : ""}`}
            style={{ left: `${node.x}px`, top: `${node.y}px` }}
            onMouseDown={() => handleNodeMouseDown(node.id)}
            onClick={() => handleNodeClick(node.id)}
          >
            <span>{node.label}</span>
            <button
              className="node-delete"
              onClick={(e) => {
                e.stopPropagation()
                deleteNode(node.id)
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="connections-list">
        <h3>Connections</h3>
        {connections.length === 0 ? (
          <p>No connections yet</p>
        ) : (
          <ul>
            {connections.map((conn, idx) => {
              const source = nodes.find((n) => n.id === conn.source)
              const target = nodes.find((n) => n.id === conn.target)
              return (
                <li key={idx}>
                  {source?.label} → {target?.label}
                  <button className="delete-conn" onClick={() => deleteConnection(idx)}>
                    Delete
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

export default VisualizationEditor
