function BlogPost({ title, content, author, date }) {
  return (
    <div className="post">
      <h2>{title}</h2>
      <p>{content}</p>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Date:</strong> {date}</p>
    </div>
  )
}

export default BlogPost