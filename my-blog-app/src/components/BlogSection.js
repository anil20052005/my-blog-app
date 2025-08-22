import React from 'react';
import '../styles/main.css';

const BlogSection = () => {
  const dummyPosts = [
    { id: 1, title: "Blog Yazısı 1", summary: "Bu ilk yazının kısa bir özeti.", date: "19 Ağustos 2025", image: "https://picsum.photos/400/200?random=1" },
    { id: 2, title: "Blog Yazısı 2", summary: "İkinci yazının özeti.", date: "18 Ağustos 2025", image: "https://picsum.photos/400/200?random=2" },
  ];

  return (
    <section id="blog" className="section blog-section">
      <div className="container">
        <h2>Blog</h2>
        <div className="post-list">
          {dummyPosts.map(post => (
            <div key={post.id} className="post-card">
              <img src={post.image} alt={post.title} className="post-image" />
              <div className="post-content">
                <h3>{post.title}</h3>
                <p className="post-date">{post.date}</p>
                <p className="post-summary">{post.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;