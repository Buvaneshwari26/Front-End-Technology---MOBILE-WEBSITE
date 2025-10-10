import React, { useState } from 'react';

const Blog = () => {
  const [expandedPost, setExpandedPost] = useState(null);

  const blogPosts = [
    { 
      id: 1, 
      title: 'Top 5 Mobile Phones of 2024', 
      excerpt: 'Discover the best smartphones available in the market this year...',
      fullContent: `2024 has been an exciting year for smartphone enthusiasts. The top 5 mobile phones that have dominated the market are:

1. iPhone 15 Pro - With its titanium build and advanced camera system
2. Samsung Galaxy S24 - AI-powered features and stunning display
3. Google Pixel 8 - Pure Android experience with exceptional photography
4. OnePlus 12 - Flagship performance at competitive pricing
5. Xiaomi 14 - Premium features with Leica camera technology

Each of these devices brings unique innovations to the table, catering to different user preferences and budgets.`,
      date: 'March 15, 2024',
      author: 'Tech Expert',
      readTime: '5 min read'
    },
    { 
      id: 2, 
      title: 'How to Extend Your Battery Life', 
      excerpt: 'Learn simple tips and tricks to make your phone battery last longer...',
      fullContent: `Extending your phone's battery life is crucial for daily productivity. Here are proven tips:

• Enable battery saver mode when not in heavy use
• Reduce screen brightness and timeout duration
• Close unused background applications
• Disable unnecessary location services
• Update to the latest software version
• Use dark mode where available
• Limit push notifications
• Avoid extreme temperatures

Implementing these practices can significantly improve your battery performance.`,
      date: 'March 10, 2024',
      author: 'Battery Specialist',
      readTime: '4 min read'
    },
  ];

  const toggleReadMore = (postId) => {
    setExpandedPost(expandedPost === postId ? null : postId);
  };

  return (
    <div 
      style={{
        display: 'flex',
        justifyContent: 'center',
        backgroundColor: '#f7f9fc',
        minHeight: '100vh',
        padding: '40px 0'
      }}
    >
      <div style={{ width: '100%', maxWidth: '800px' }}>
        <h1 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: '700', marginBottom: '40px' }}>
          Blog
        </h1>

        {blogPosts.map(post => (
          <div 
            key={post.id} 
            style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '25px 30px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              marginBottom: '30px',
              textAlign: 'center',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '10px', color: '#111827' }}>
              {post.title}
            </h3>

            <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '15px' }}>
              <span>{post.date}</span> &nbsp; | &nbsp;
              <span>By {post.author}</span> &nbsp; | &nbsp;
              <span>{post.readTime}</span>
            </div>

            {expandedPost === post.id ? (
              <div style={{ textAlign: 'left', margin: '15px 0', color: '#374151' }}>
                {post.fullContent.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p style={{ color: '#4b5563', marginBottom: '20px' }}>{post.excerpt}</p>
            )}

            <button 
              onClick={() => toggleReadMore(post.id)}
              style={{
                backgroundColor: '#7c3aed',
                color: '#fff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              {expandedPost === post.id ? 'Read Less' : 'Read More'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
