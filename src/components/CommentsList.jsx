function CommentsList({ comments }) { // Receives comments array as prop
  if (comments.length === 0) {
    return <p>No comments yet. Be the first to comment!</p>; // Conditional rendering
  }

  return (
    <div className="comments-list">
      <h3>Comments</h3>
      <ul>
        {comments.map((c, index) => ( // Loop through comments with map()
          <li key={index}> {/* Key is required for list rendering */}
            <strong>{c.name}:</strong> {c.comment}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CommentsList;