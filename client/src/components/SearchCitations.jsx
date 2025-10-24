"use client"

import { useState } from "react"
import "../styles/components/SearchCitations.css"

function SearchCitations({ citations }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="search-citations">
      <button className="citations-toggle" onClick={() => setIsOpen(!isOpen)}>
        📚 Research Sources ({citations.length})
      </button>

      {isOpen && (
        <div className="citations-list">
          <h3>Research Citations</h3>
          <ul>
            {citations.map((citation, index) => (
              <li key={index}>
                <a href={citation} target="_blank" rel="noopener noreferrer">
                  {citation}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default SearchCitations
