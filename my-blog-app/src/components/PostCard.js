import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/main.css';

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      <img src={post.image} alt={post.title} className="post-image" />
      <div className="post-content">
        <h3>
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
        <p className="post-date">{post.date}</p>
        <p className="post-summary">{post.summary}</p>
      </div>
    </div>
  );
};

export default PostCard;