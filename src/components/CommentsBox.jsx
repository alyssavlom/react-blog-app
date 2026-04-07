import { useState } from "react" //handles inputs

function CommentBox() {
  const [comment, setComment] = useState("")

  const handleSubmit = () => {
    alert("Comment submitted: " + comment)
    setComment("")
  }

  return (
    <div className="comment-box">
      <h3>Comments</h3>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Add a comment"
      />
      <br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default CommentBox