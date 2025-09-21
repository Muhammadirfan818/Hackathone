import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaCalendarAlt, FaTrophy, FaEdit, FaArrowLeft } from 'react-icons/fa';
import API from '../../lib/api';
import Header from '../../components/Header';

export default function ProfilePage() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;

    const loadProfile = async () => {
      try {
        setLoading(true);
        const postsRes = await API.get('/posts');
        const allPosts = postsRes.data;
        const profilePosts = allPosts.filter(p => p.userId?.username === username);

        setPosts(profilePosts);

        // Get user meta from first post or create mock data
        if (profilePosts.length > 0) {
          setUser({
            ...profilePosts[0].userId,
            bio: profilePosts[0].userId.bio || "Community member passionate about sharing knowledge and connecting with others.",
            joinDate: profilePosts[0].userId.createdAt || new Date().toISOString(),
            totalPosts: profilePosts.length,
            totalVotes: profilePosts.reduce((sum, p) => sum + p.votes.reduce((s, v) => s + v.value, 0), 0)
          });
        } else {
          // Mock user data if no posts found
          setUser({
            username: username,
            bio: "Community member passionate about sharing knowledge and connecting with others.",
            joinDate: new Date().toISOString(),
            totalPosts: 0,
            totalVotes: 0,
            score: 0
          });
        }
      } catch (err) {
        console.error('Error loading profile:', err);
        // Set mock data on error
        setUser({
          username: username,
          bio: "Community member passionate about sharing knowledge and connecting with others.",
          joinDate: new Date().toISOString(),
          totalPosts: 0,
          totalVotes: 0,
          score: 0
        });
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [username]);

  const getAvatarUrl = (username) => {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors font-medium"
          >
            <FaArrowLeft className="text-sm" />
            <span>Back to Feed</span>
          </Link>
        </motion.div>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gradient-to-r from-primary-400 to-purple-400 shadow-lg">
                <img
                  src={getAvatarUrl(user?.username || username)}
                  alt={user?.username || username}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {user?.username || username}
                </h1>
                {user?.role === 'admin' && (
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <FaTrophy className="text-yellow-500 text-xl" />
                  </motion.div>
                )}
              </div>

              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                {user?.bio || "Community member passionate about sharing knowledge and connecting with others."}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <FaCalendarAlt className="text-primary-500" />
                  <span>Joined {new Date(user?.joinDate || Date.now()).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaEdit className="text-green-500" />
                  <span>{user?.totalPosts || 0} posts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaTrophy className="text-purple-500" />
                  <span>{user?.totalVotes || 0} total votes</span>
                </div>
              </div>
            </div>

            {/* Score Card */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-primary-500 to-purple-600 text-white p-6 rounded-xl shadow-lg"
            >
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">{user?.score || 0}</div>
                <div className="text-sm opacity-90">Community Score</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Posts Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {user?.totalPosts || 0} Posts by {user?.username || username}
          </h2>

          {posts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center"
            >
              <FaEdit className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No posts yet</h3>
              <p className="text-gray-500">
                {user?.username || username} hasn't created any posts yet.
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
                >
                  <Link to={`/post/${post._id}`} className="block group">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.content.length > 150 ? post.content.slice(0, 150) + '…' : post.content}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center space-x-1">
                        <span className="text-green-600 font-medium">
                          {post.votes.reduce((s, v) => s + v.value, 0)}
                        </span>
                        <span>votes</span>
                      </span>
                      {post.tags && post.tags.length > 0 && (
                        <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                          #{post.tags[0]}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
