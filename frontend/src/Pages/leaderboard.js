import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Add this import
import { motion } from 'framer-motion';
import { FaCrown, FaTrophy, FaMedal, FaStar, FaThumbsUp } from 'react-icons/fa';
import API from '../lib/api';
import Header from '../components/Header';

export default function Leaderboard() {
  const [topPosts, setTopPosts] = useState([]);
  const navigate = useNavigate();  // Add this

  useEffect(() => {
    API.get('/leaderboard')  // Adjusted to avoid duplicate /api prefix
      .then(response => {
        setTopPosts(response.data);
      })
      .catch(error => {
        console.error('Error fetching leaderboard:', error);
      });
  }, []);

  const calculateTotalVotes = (votes) => {
    return votes.reduce((sum, vote) => sum + vote.value, 0);
  };

  const getRankIcon = (index) => {
    switch(index) {
      case 0: return <FaCrown className="text-yellow-500 text-2xl" />;
      case 1: return <FaTrophy className="text-gray-400 text-xl" />;
      case 2: return <FaMedal className="text-amber-600 text-xl" />;
      default: return <FaStar className="text-blue-500 text-lg" />;
    }
  };

  const getRankColor = (index) => {
    switch(index) {
      case 0: return 'from-yellow-400 to-yellow-600';
      case 1: return 'from-gray-300 to-gray-500';
      case 2: return 'from-amber-400 to-amber-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const handlePostClick = (postId) => {
    navigate(`/post/${postId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            🏆 Top Posts
          </h1>
          <p className="text-xl text-blue-200">Most Voted Posts</p>
        </motion.div>

        <div className="grid gap-6">
          {topPosts.map((post, index) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative cursor-pointer transform hover:scale-102 transition-transform"
              onClick={() => handlePostClick(post._id)}
            >
              <div className={`bg-gradient-to-r ${getRankColor(index)} p-1 rounded-2xl shadow-2xl`}>
                <div className="bg-white rounded-xl p-6 flex items-center space-x-6">
                  {/* Rank */}
                  <div className="flex flex-col items-center min-w-[80px]">
                    <div className="text-3xl font-bold text-gray-800 mb-1">
                      #{index + 1}
                    </div>
                    {getRankIcon(index)}
                  </div>

                  {/* Post Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2">{post.content}</p>
                    <div className="mt-2 text-sm text-gray-500">
                      Posted by {post.userId?.username || 'Anonymous'}
                    </div>
                  </div>

                  {/* Votes */}
                  <div className="text-right flex items-center space-x-2">
                    <FaThumbsUp className="text-blue-500" />
                    <span className="text-3xl font-bold text-gray-800">
                      {calculateTotalVotes(post.votes)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
