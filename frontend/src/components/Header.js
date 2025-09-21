import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCrown } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      className="bg-white shadow-lg border-b border-gray-200 px-6 py-4 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent hover:from-primary-700 hover:to-purple-700 transition-all duration-300">
            🚀 Community Forum
          </Link>
        </motion.div>
        <nav className="flex items-center space-x-6">
          <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
            <Link to="/" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">Feed</Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
            <Link to="/create" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">Create</Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
            <Link to="/leaderboard" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">🏆 Leaderboard</Link>
          </motion.div>
          {user ? (
            <>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2"
              >
                <Link to={`/profile/${user.username}`} className="text-gray-600 hover:text-primary-600 transition-colors font-medium flex items-center space-x-2">
                  <span>Hi, {user.username}</span>
                  {user.username === 'admin' && (
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <FaCrown className="text-yellow-500 text-sm" />
                    </motion.div>
                  )}
                </Link>
              </motion.div>
              <motion.button
                onClick={handleLogout}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(239, 68, 68, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Link to="/login" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">Login</Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/register" className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-all duration-300 font-medium">
                  Register
                </Link>
              </motion.div>
            </>
          )}
        </nav>
      </div>
    </motion.header>
  );
}
