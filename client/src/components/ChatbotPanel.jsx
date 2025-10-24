"use client"

import { useState } from "react"

function ChatbotPanel({ pageContext }) {
  const [messages, setMessages] = useState([
    { id: 1, type: "bot", text: "Hello! I'm your InspirAI assistant. How can I help you today?" },
  ])
  const [input, setInput] = useState("")
  const [isOpen, setIsOpen] = useState(true)
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { id: Date.now(), type: "user", text: input }
    setMessages([...messages, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("http://localhost:5000/api/chatbot/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          context: pageContext,
        }),
      })
      const data = await response.json()
      const botMessage = { id: Date.now() + 1, type: "bot", text: data.response }
      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error("Error sending message:", error)
      const errorMessage = { id: Date.now() + 1, type: "bot", text: "Sorry, I encountered an error." }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chatbot-panel">
      <div className="chatbot-header">
        <span>InspirAI Assistant</span>
        <button className="chatbot-close" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "−" : "+"}
        </button>
      </div>

      {isOpen && (
        <>
          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chatbot-message ${msg.type}`}>
                <div className={`message-bubble ${msg.type}`}>{msg.text}</div>
              </div>
            ))}
            {loading && (
              <div className="chatbot-message bot">
                <div className="message-bubble bot">Thinking...</div>
              </div>
            )}
          </div>

          <div className="chatbot-input-area">
            <input
              type="text"
              className="chatbot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask me anything..."
              disabled={loading}
            />
            <button className="chatbot-send" onClick={sendMessage} disabled={loading}>
              Send
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default ChatbotPanel
