import { useState } from "react"; // React Hook for managing component state
import { useUsername } from "./auth/AuthContext";

function CommentForm({ addComment }) { // addComment is a function passed via props
  const [name, setName] = useState(""); // State for name input
  const [comment, setComment] = useState(""); // State for comment textarea
  const username = useUsername();

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission

    if (username) {
      if (!name || !comment) return; // Simple validation
      addComment({ name, comment }); // Pass comment object to parent function
      setName(""); // Reset input
      setComment(""); // Reset textarea
    } else {
      alert("Sorry, comments are disabled for guests. Login to comment!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <p>Please feel free to leave a comment below!</p>
      <input
        type="text"
        placeholder="Your name"
        value={name} // Controlled input
        onChange={(e) => setName(e.target.value)} // Update state on input
      />
      <textarea
        placeholder="Your comment"
        value={comment} // Controlled textarea
        onChange={(e) => setComment(e.target.value)} // Update state
      />
      <button type="submit">Submit</button> {/* Trigger handleSubmit */}
    </form>
  );
}

export default CommentForm