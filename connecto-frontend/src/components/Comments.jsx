import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

const Comments = () => {
  const user = useSelector((store)=>store.user);
  const { postId } = useParams();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [newComment,setNewComment] = useState("");
  const [postAuthorId, setPostAuthorId] = useState("");
  const [deletingCommentId, setDeletingCommentId] = useState(null);

  const fetchComments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5555/get/comments/${postId}`,
        { withCredentials: true }
      );
    setComments(Array.isArray(res.data.comments) ? res.data.comments : []);
    setPostAuthorId(res.data.postAuthorId || "");
    } catch (err) {
      console.log("Error fetching comments:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) fetchComments();
  }, [postId]);

  const handleAddComment = async (e) => {
    e.preventDefault(); //  prevent default reload

    if (!newComment.trim()) return; // prevent empty comment

    try {
      const res = await axios.post(
        `http://localhost:5555/comment/${postId}`,
        { text: newComment },
        { withCredentials: true }
      );
      console.log("✅ Comment posted:", res.data);
      setNewComment("");
      fetchComments();
    } catch (err) {
      console.log(" Error:", err.response?.data || err.message);
    }
  };


const handleDeleteComment = async (commentId) => {
  try {
    setDeletingCommentId(commentId); 
    const res = await axios.post(
      `http://localhost:5555/delete/comment/${postId}/${commentId}`,
      {},
      { withCredentials: true }
    );
    console.log(res.data);
    fetchComments(); 
  } catch (err) {
    console.log(err);
  } finally {
    setDeletingCommentId(null); 
  }
};


  return (
  <div className="min-h-screen bg-white p-4">
  <h2 className="text-2xl font-bold text-gray-700 mb-4 text-center">🗨️ Comments</h2>

  <div className="max-w-2xl mx-auto mb-6">
    <form onSubmit={handleAddComment} className="flex gap-2 items-center">
      <input
        type="text"
        placeholder="Add a comment..."
        value={newComment || ""}
        onChange={(e) => setNewComment(e.target.value)}
        className="flex-1 border border-gray-300 bg-gray-100 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 placeholder:text-gray-500 text-gray-800"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium"
      >
        Post
      </button>
    </form>
  </div>

  {loading ? (
    <p className="text-center text-gray-500">Loading comments...</p>
  ) : comments.length === 0 ? (
    <p className="text-center text-gray-500">No comments yet 🥲</p>
  ) : (
    <div className="space-y-4 max-w-2xl mx-auto">
      {comments.map((comment) => (
        <div
          key={comment._id}
          className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-4 relative"
        >
          <h3 className="font-semibold text-blue-600">
            {comment.firstName} {comment.lastName}
          </h3>
          <p className="text-gray-700 mt-1">{comment.text}</p>

        {(user._id === comment.commentedById || user._id === postAuthorId) && (
          <button
            type="button"
            onClick={() => handleDeleteComment(comment._id)}
            disabled={deletingCommentId === comment._id}
            className={`absolute top-2 right-2 text-sm font-medium ${
              deletingCommentId === comment._id
                ? "text-gray-400 cursor-not-allowed"
                : "text-red-500 hover:underline"
            }`}
          >
            {deletingCommentId === comment._id ? "Deleting..." : "❌ Delete"}
          </button>
        )}

        </div>
      ))}
    </div>
  )}
</div>

);

};

export default Comments;
