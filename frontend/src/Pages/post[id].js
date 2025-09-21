import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../lib/api';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [comment, setComment] = useState('');

  // Fix the initial post fetch
  useEffect(() => {
    if (!id) return;
    API.get(`/posts/${id}`).then(r => setData(r.data)).catch(console.error);
  }, [id]);

  const submitComment = async () => {
    try {
      await API.post('/comments', { postId: id, content: comment });
      const r = await API.get(`/posts/${id}`);
      setData(r.data);
      setComment('');
    } catch (e) {
      alert('You must be logged in to comment');
    }
  };

  const votePost = async (value) => {
    try {
      await API.post(`/posts/${id}/vote`, { value });
      const r = await API.get(`/posts/${id}`);
      setData(r.data);
    } catch (e) {
      alert('You must be logged in to vote');
    }
  };

  const handleCommentClick = () => {
    const commentSection = document.getElementById('comment-section');
    if (commentSection) {
      commentSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editTags, setEditTags] = useState('');

  const deletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await API.delete(`/posts/${id}`);
      alert('Post deleted');
      navigate('/');
    } catch (e) {
      alert('Failed to delete post');
    }
  };

  const startEdit = () => {
    setEditTitle(data.post.title);
    setEditContent(data.post.content);
    setEditTags(data.post.tags.join(', '));
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
  };

  // Fix the saveEdit function
  const saveEdit = async () => {
    try {
      const response = await API.put(`/posts/${id}`, {
        title: editTitle,
        content: editContent,
        tags: editTags.split(',').map(tag => tag.trim()).filter(tag => tag)
      });

      if (response.data.success) {
        setData({ ...data, post: response.data.post });
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Update post error:', error);
      alert(error.response?.data?.message || 'Failed to update post');
    }
  };

  if (!data) return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </main>
    </div>
  );

  const isOwner = user && data.post.userId.username === user.username;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Post Content */}
        <article className="bg-white rounded-lg shadow-md p-8 mb-6">
          {!isEditing ? (
            <>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{data.post.title}</h1>
              <div className="flex items-center text-sm text-gray-500 mb-6">
                <span>by </span>
                <Link
                  to={`/profile/${data.post.userId.username}`}
                  className="text-primary-600 hover:text-primary-700 font-medium ml-1"
                >
                  {data.post.userId.username}
                </Link>
                <span className="mx-2">•</span>
                <span>{new Date(data.post.createdAt).toLocaleString()}</span>
              </div>
              <div className="prose max-w-none mb-6">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {data.post.content}
                </p>
              </div>
            </>
          ) : (
            <div className="mb-6">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Title"
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={6}
                className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Content"
              />
              <input
                type="text"
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Tags (comma separated)"
              />
              <div className="flex space-x-3">
                <button
                  onClick={saveEdit}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Post buttons */}
          <div className="flex items-center space-x-3 mb-6">
            <button
              onClick={() => votePost(1)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              ↑ Upvote
            </button>
            <button
              onClick={() => votePost(-1)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              ↓ Downvote
            </button>
            <button
              onClick={handleCommentClick}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition-colors flex items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                  clipRule="evenodd"
                />
              </svg>
              Comment
            </button>
            {isOwner && !isEditing && (
              <>
                <button
                  onClick={startEdit}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={deletePost}
                  className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-md font-medium transition-colors"
                >
                  Delete
                </button>
              </>
            )}
            <span className="text-gray-600 font-medium">
              Votes: {data.post.votes.reduce((s, v) => s + v.value, 0)}
            </span>
          </div>
        </article>

        {/* Comment Section */}
        <section id="comment-section" className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Comments ({data.comments.length})
          </h3>

          {/* Existing comments */}
          <div className="space-y-6 mb-8">
            {data.comments.map((c) => (
              <div key={c._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <span className="font-medium text-gray-900">{c.userId.username}</span>
                  <span className="mx-2">•</span>
                  <span>{new Date(c.createdAt).toLocaleString()}</span>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-3">
                  {c.content}
                </p>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={async () => {
                      try {
                        await API.post(`/comments/${c._id}/vote`, { value: 1 });
                        const r = await API.get(`/posts/${id}`);
                        setData(r.data);
                      } catch (e) {
                        alert('Login required');
                      }
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                  >
                    ↑
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        await API.post(`/comments/${c._id}/vote`, { value: -1 });
                        const r = await API.get(`/posts/${id}`);
                        setData(r.data);
                      } catch (e) {
                        alert('Login required');
                      }
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                  >
                    ↓
                  </button>
                  <span className="text-gray-600 text-sm">
                    Votes: {c.votes.reduce((s, v) => s + v.value, 0)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Add comment form */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Add a Comment</h4>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-4"
              placeholder="Share your thoughts..."
            />
            <button
              onClick={submitComment}
              className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
            >
              Post Comment
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
