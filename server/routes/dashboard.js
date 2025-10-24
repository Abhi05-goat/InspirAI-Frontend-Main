import express from "express"
import { sampleData } from "../data/sample-data.js"

const router = express.Router()

// Main dashboard data
router.get("/dashboard", (req, res) => {
  res.json(sampleData)
})

// Individual endpoints
router.get("/competitors", (req, res) => {
  res.json(sampleData.competitors)
})

router.get("/trends", (req, res) => {
  res.json(sampleData.trends)
})

router.get("/niches", (req, res) => {
  res.json(sampleData.niches)
})

router.get("/sota-tools", (req, res) => {
  res.json(sampleData.sotaTools)
})

router.get("/citations", (req, res) => {
  res.json(sampleData.searchCitations)
})

// Visualization state management
const visualizationState = {}

router.post("/visualization/save", (req, res) => {
  const { niche, state } = req.body
  visualizationState[niche] = {
    ...state,
    timestamp: new Date().toISOString(),
  }
  res.json({ success: true, data: visualizationState[niche] })
})

router.get("/visualization/:niche", (req, res) => {
  const { niche } = req.params
  res.json(visualizationState[niche] || null)
})

// Chatbot endpoint
router.post("/chatbot/message", (req, res) => {
  const { message, context } = req.body
  // TODO: Integrate with Groq API
  res.json({
    response: `Echo: ${message}`,
    timestamp: new Date().toISOString(),
  })
})

export default router
