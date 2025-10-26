import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPostBySlug } from '../services/blogService'; // We will create this service next
import './BlogPost.css'; // We will create this file next

function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getPostBySlug(slug);
        setPost(data);
      } catch (err) {
        setError('Failed to fetch blog post.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  if (loading) {
    return <div className="container">Loading blog post...</div>;
  }

  if (error) {
    return <div className="container error-message">{error}</div>;
  }

  if (!post) {
    return <div className="container">Blog post not found.</div>;
  }

  return (
    <div className="blog-post-container">
      <h1>{post.title}</h1>
      <p className="post-meta">By {post.author || 'Admin'} on {new Date(post.createdAt).toLocaleDateString()}</p>
      <div className="post-content">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export default BlogPost;