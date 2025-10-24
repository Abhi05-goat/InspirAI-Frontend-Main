function IdeaCard({ title, content, isRefined = false }) {
  return (
    <div className="idea-card">
      <h3 className="idea-card-title">{title}</h3>
      {isRefined ? (
        <p className="idea-card-content">
          <em>"{content || "No idea provided"}"</em>
        </p>
      ) : (
        <p className="idea-card-content">{content || "No idea provided"}</p>
      )}
    </div>
  )
}

export default IdeaCard
