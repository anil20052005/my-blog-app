import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/main.css';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dummyPost = {
      id: parseInt(id),
      title: `Blog Yazısı ${id}`,
      date: "19 Ağustos 2025",
      content: `Bu ${id}. yazının uzunca içeriğidir. Burada blog yazısının tüm metni, görselleri ve diğer medya içerikleri yer alacak.`,
      image: "https://picsum.photos/800/400?random=" + id
    };

    setPost(dummyPost);
    setLoading(false);
  }, [id]);

  if (loading) {
    return <main className="container content"><p>Yükleniyor...</p></main>;
  }

  if (!post) {
    return <main className="container content"><p>Yazı bulunamadı!</p></main>;
  }

  return (
    <main className="container content post-detail">
      <img src={post.image} alt={post.title} className="post-detail-image" />
      <h1>{post.title}</h1>
      <p className="post-date">{post.date}</p>
      <div className="post-content-full" dangerouslySetInnerHTML={{ __html: post.content }} />
    </main>
  );
};

export default PostDetail;