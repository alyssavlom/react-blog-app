import { useState } from "react";
import { useUsername } from "./auth/AuthContext";

function CommentForm({ addComment }) {
  const username = useUsername();
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();


    if (!username) {
      alert("Sorry, comments are diabled to guests. Please log in to share your thoughts!");
      return;
    }

    if (!comment) return;

    addComment({
      name: username,
      comment
    });

    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      {username ? (<p>Commenting as: {username}</p>) : (<p>Login to leave a comment!</p>)}


      <textarea
        placeholder="Your comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default CommentForm;