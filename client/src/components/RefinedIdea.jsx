import "../styles/components/RefinedIdea.css"

function RefinedIdea({ refinedIdea }) {
  return (
    <div className="refined-idea">
      <h2>Refined Idea</h2>
      <div className="refined-card">
        <h3>{refinedIdea.title}</h3>
        <div className="refined-quote">
          <p>
            <em>"{refinedIdea.summary}"</em>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RefinedIdea
