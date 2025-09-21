import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowUp, FaArrowDown, FaComments, FaUser } from 'react-icons/fa';
import API from '../lib/api';
import Header from '../components/Header';

export default function Home() {
  const [posts, setPosts] = useState([]);

  const load = async () => {
    try {
      const res = await API.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, []);

  const vote = async (id, val) => {
    try {
      await API.post(`/posts/${id}/vote`, { value: val });
      await load();
    } catch (err) {
      alert('You must be logged in to vote.');
    }
  };

  const getAvatarUrl = (username) => {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-4">
            🌟 Community Feed
          </h2>
          <p className="text-gray-600 text-lg">Discover amazing discussions and share your thoughts</p>
        </motion.div>
        
        <div className="space-y-8">
          {posts.map((p, index) => (
            <motion.article
              key={p._id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02, 
                rotateY: 2,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-200">
                    <img 
                      src={getAvatarUrl(p.userId.username)} 
                      alt={p.userId.username}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
                <div className="flex-1">
                  <Link to={`/post/${p._id}`} className="block group">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                      {p.title}
                    </h3>
                  </Link>
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>by </span>
                    <Link to={`/profile/${p.userId.username}`} className="text-primary-600 hover:text-primary-700 font-medium ml-1 flex items-center space-x-1">
                      <FaUser className="text-xs" />
                      <span>{p.userId.username}</span>
                    </Link>
                    <span className="mx-2">•</span>
                    <span>{new Date(p.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">
                {p.content.length > 300 ? p.content.slice(0, 300) + '…' : p.content}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.button 
                    onClick={() => vote(p._id, 1)}
                    whileHover={{ scale: 1.1, boxShadow: "0 5px 15px rgba(34, 197, 94, 0.3)" }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2"
                  >
                    <FaArrowUp />
                    <span>Upvote</span>
                  </motion.button>
                  <motion.button 
                    onClick={() => vote(p._id, -1)}
                    whileHover={{ scale: 1.1, boxShadow: "0 5px 15px rgba(239, 68, 68, 0.3)" }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-2"
                  >
                    <FaArrowDown />
                    <span>Downvote</span>
                  </motion.button>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="flex items-center space-x-2 text-gray-600 font-medium"
                  >
                    <span>Votes: {p.votes.reduce((s,v)=>s+v.value,0)}</span>
                  </motion.div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.tags?.map((t, tagIndex) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + tagIndex * 0.1 + 0.5 }}
                      whileHover={{ scale: 1.1 }}
                      className="bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 px-3 py-1 rounded-full text-xs font-medium border border-primary-200"
                    >
                      #{t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </main>
    </div>
  );
}
