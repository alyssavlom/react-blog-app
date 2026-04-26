import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CommentForm from "../components/CommentForm";
import CommentsList from "../components/CommentsList";

const myPosts = [
  { id: "101", title: "My First Blog Post", content: "Hello everyone!", author: "Alyssa Lom", date: "2026-03-16" },
  { id: "102", title: "Second Post", content: "Another day, another post.", author: "Alyssa Lom", date: "2026-03-17" },
  { id: "103", title: "Come Shopping With Me", content: "Come spend a day with me!", author: "Alyssa Lom", date: "2026-03-18" }
];

function IndividualPostPage() {
  // Get post ID from URL (e.g., /post/1)
  const { id } = useParams();

  // State variables
  const [post, setPost] = useState(null);     // stores the current post
  const [user, setUser] = useState(null);     // stores author info
  const [comments, setComments] = useState([]); // stores comments
  const [loading, setLoading] = useState(true); // loading state

  useEffect(() => {
    // Check if this post is one of YOUR posts
    const localPost = myPosts.find(p => p.id === id);

    if (localPost) {
      // If it's your post → use local data
      setPost(localPost);

      // Create fake user info for your post
      setUser({ 
        name: localPost.author, 
        email: "alom@charlotte.edu" 
      });

      setComments([]); // no API comments for local posts
      setLoading(false); // stop loading
    } else {
      // Otherwise → fetch post from API
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res => res.json())
        .then(data => {
          // Save post and add default date (API doesn't provide one)
          setPost({ ...data, date: "N/A" });

          // Fetch the author using userId from post
          return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
        })
        .then(res => res.json())
        .then(userData => setUser(userData)) // store user info
        .catch(err => console.error("Error fetching post/user:", err))
        .finally(() => setLoading(false)); // stop loading no matter what

      // Fetch comments for the post
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
        .then(res => res.json())
        .then(data => 
          // Convert API format to match your CommentsList component
          setComments(data.map(c => ({ name: c.name, comment: c.body })))
        )
        .catch(err => console.error("Error fetching comments:", err));
    }
  }, [id]); // re-run when URL id changes

  // Function to add a new comment (from CommentForm)
  const addComment = (c) => setComments(prev => [...prev, c]);

  // Show loading message while fetching data
  if (loading) return <p>Loading post...</p>;

  // If no post found
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="foot" style={{ flex: 1 }}>
      <h3>{post.title}</h3>

      {/* Show full content (handles both API and local posts) */}
      <p>{post.body || post.content}</p>

      {/* Show date (fallback if missing) */}
      <p><strong>Date:</strong> {post.date || "N/A"}</p>

      {/* Show author info */}
      {user && (
        <>
          <p><strong>Author:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </>
      )}

      {/* Comment form */}
      {user ? (
    <CommentForm addComment={addComment} />
  ) : (
    <p>Please log in to leave a comment.</p>
  )}

      {/* Display comments */}
      <CommentsList comments={comments} />
    </div>
  );
}

export default IndividualPostPage;