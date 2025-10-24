"use client"

import { useState, useEffect } from "react"
import Header from "./components/Header"
import MotivationCard from "./components/MotivationCard"
import IdeaCard from "./components/IdeaCard"
import ConfidenceBadge from "./components/ConfidenceBadge"
import ProblemSolutionCard from "./components/ProblemSolutionCard"
import TrendsSection from "./components/TrendsSection"
import CompetitorAccordion from "./components/CompetitorAccordion"
import NicheCard from "./components/NicheCard"
import ChatbotPanel from "./components/ChatbotPanel"

const API_URL = "http://localhost:5000/api"

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`${API_URL}/dashboard`)
      if (!response.ok) throw new Error("Failed to fetch dashboard data")
      const dashboardData = await response.json()
      setData(dashboardData)
      setLoading(false)
    } catch (err) {
      console.error("Error fetching dashboard data:", err)
      setError(err.message)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading InspirAI Dashboard...</div>
  }

  if (error) {
    return <div className="error">Error: {error}</div>
  }

  if (!data) {
    return <div className="error">Failed to load dashboard data</div>
  }

  return (
    <div className="app">
      <Header />
      <main className="dashboard-container">
        <MotivationCard motivation={data.motivation} />
        <IdeaCard title="Original Idea" content={data.rawIdea} />
        <IdeaCard title="Refined Idea" content={data.refinedIdea} isRefined={true} />
        <ConfidenceBadge score={data.confidenceScore} />
        <ProblemSolutionCard problem={data.problemStatement} solution={data.proposedSolution} />
        <TrendsSection trends={data.trends} />
        <div>
          <h2 className="section-title">Competitor Analysis</h2>
          {data.competitors &&
            data.competitors.map((competitor, index) => <CompetitorAccordion key={index} competitor={competitor} />)}
        </div>
        <div>
          <h2 className="section-title">Business Niches</h2>
          <div className="niches-grid">
            {data.niches && data.niches.map((niche, index) => <NicheCard key={index} niche={niche} />)}
          </div>
        </div>
      </main>
      <ChatbotPanel />
    </div>
  )
}

export default App
