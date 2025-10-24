import "../styles/components/OriginalIdea.css"

function OriginalIdea({ idea }) {
  return (
    <div className="original-idea">
      <h2>Original Idea</h2>
      <div className="idea-card">
        <p>{idea}</p>
      </div>
    </div>
  )
}

export default OriginalIdea
