import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import BlogPost from "../components/BlogPosts";

const myPosts = [
  { id: "101", title: "My First Blog Post", content: "Hello everyone!", author: "Alyssa Lom", date: "2026-03-16" },
  { id: "102", title: "Second Post", content: "Another day, another post.", author: "Alyssa Lom", date: "2026-03-17" },
  { id: "103", title: "Come Shopping With Me", content: "Come spend a day with me!", author: "Alyssa Lom", date: "2026-03-18" }
];

function BlogPostsPage() {
  // State to store ALL posts (both personal + API)
  const [posts, setPosts] = useState(myPosts);

  // Runs once when component loads
  useEffect(() => {
    // Fetch posts from API
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json()) // convert response to JSON
      .then(data =>  {
        setPosts(prev => [...prev, ...data]);
      })
      .catch(err => console.error("Error fetching posts:", err)); // error handling
  }, []);

  return (
    <div className="foot" style={{ flex: 1 }}>
      <h3>All Blog Posts</h3>

      {/* Loop through all posts and display them */}
      {posts.map(post => (
        <Link
          key={post.id} // unique key for React
          to={`/post/${post.id}`} // dynamic route for each post
          className="no-underline-link"
        >
          <BlogPost
            title={post.title} // post title
            // Handles BOTH API posts (body) and your posts (content)
            content={(post.body || post.content)?.substring(0, 80) + "..."}
            // API posts don’t have author → fallback to your name
            author={post.author || "Alyssa Lom"}
            // API posts don’t have date → fallback to "N/A"
            date={post.date || "N/A"}
          />
        </Link>
      ))}
    </div>
  );
}

export default BlogPostsPage;