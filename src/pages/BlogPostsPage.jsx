import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import BlogPost from "../components/BlogPosts";

function BlogPostsPage() {
  // State to store ALL posts (both personal + API)
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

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

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Error fetching users:", err));
  }, []);

  return (
    <div>
    <h3 className="blogIntro">Blog Posts</h3>
      <div className="blog-container">
        {posts.map(post => {
          // Match post with its author
          const author = users.find(user => user.id === post.userId);

          return (
            <Link
              key={post.id}
              to={`/post/${post.id}`}
              className="no-underline-link"
            >
              <BlogPost
                title={post.title}
                content={post.body?.substring(0, 80) + "..."}
                author={author ? author.name : "Loading author..."}
                date="N/A"
              />
            </Link>
          );
        })}
      </div>
      </div>
  );
}


export default BlogPostsPage;