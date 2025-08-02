import React, { useEffect, useState } from 'react';

const RedditPosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://www.reddit.com/r/reactjs.json')
      .then((res) => res.json())
      .then((data) => {
        const children = data.data.children;
        setPosts(children);
      })
      .catch((err) => console.error('Error fetching data:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-purple-800">ReactJS Reddit Posts</h1>
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {posts.map((post) => {
          const { title, selftext, url, score } = post.data;
          return (
            <div
              key={post.data.id}
              className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-lg transition-all p-4 sm:p-5 border border-gray-200"
            >
              <h2 className="text-lg sm:text-xl font-semibold text-blue-700 mb-2 sm:mb-3 line-clamp-2">{title}</h2>

              {selftext ? (
                <div
                  className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4 prose max-h-32 overflow-y-auto"
                  dangerouslySetInnerHTML={{ __html: selftext }}
                />
              ) : (
                <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 italic">No content available</p>
              )}

              <div className="flex justify-between items-center text-xs sm:text-sm">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline truncate max-w-[60%]"
                >
                  View Post 🔗
                </a>
                <span className="text-gray-600 font-medium">Score: {score}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RedditPosts;