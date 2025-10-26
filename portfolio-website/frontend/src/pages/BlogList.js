import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../services/blogService'; // We will create this service next
import './BlogList.css'; // We will create this file next

function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getAllPosts();
        setPosts(data);
      } catch (err) {
        setError('Failed to fetch blog posts.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return <div className="container">Loading blog posts...</div>;
  }

  if (error) {
    return <div className="container error-message">{error}</div>;
  }

  return (
    <div className="blog-list-container">
      <h1>Blog Posts</h1>
      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p>{post.content.substring(0, 150)}...</p>
            <Link to={`/blog/${post.slug}`} className="read-more">Read More</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogList;