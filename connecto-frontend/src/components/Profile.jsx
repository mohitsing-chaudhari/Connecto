import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import axios from "axios";
import { addPost } from "../utils/postSlice";
import { removeFeed } from "../utils/feedSlice";

const Profile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const posts = useSelector((store) => store.post);
  const [loading, setLoading] = useState(true);

  const fetchPost = async () => {
    try {
      const res = await axios.get("http://localhost:5555/get/my/post", {
        withCredentials: true,
      });
      dispatch(addPost(res.data.data));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false); // Set loading false after API call
    }
  };

  const handleCommentClick = (postId) => {
    navigate(`/get/comments/${postId}`);
  };


  const handleDeletePost = async(postId) => {
      try{
        const res = await axios.post(`http://localhost:5555/delete/post/${postId}`,{},{withCredentials:true});
        dispatch(removeFeed(postId));
      }catch(err){
        console.log(err);
      }
  }

  const handleGetOption = async(option) => {
    navigate(`/get/my/${option}`);
  }

  useEffect(() => {
    fetchPost();
  }, []);

  return (
    <div className="min-h-screen bg-white p-4 flex flex-col items-center">
      {/* Profile Card */}
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
        <div className="flex flex-col items-center">
          <img
            src={user.photourl}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-gray-200 shadow-md"
          />
          <h2 className="text-xl font-bold text-gray-600 mt-4">
            {user.firstName + " " + user.lastName}
          </h2>
          <p className="text-gray-600 text-center mt-2">{user.bio}</p>
        </div>

        <div className="flex justify-around mt-6 text-center">
          <div onClick={()=>{handleGetOption('followers')}}>
            <h3 className="text-lg font-semibold text-gray-600">
              {user.followers.length ? user.followers.length : 0}
            </h3>
            <p className="text-sm text-gray-500">Followers</p>
          </div>
          <div onClick={()=>{handleGetOption('following')}}>
            <h3 className="text-lg font-semibold text-gray-600">
              {user.following.length ? user.following.length : 0}
            </h3>
            <p className="text-sm text-gray-500">Following</p>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Link to="/profile/edit">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl shadow">
              Edit Profile
            </button>
          </Link>
        </div>
      </div>

      {/* My Posts Section */}
      {/* <div className="w-full max-w-4xl mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          <p className="text-center text-gray-500 w-full col-span-2">
            Loading posts...
          </p>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-500 w-full col-span-2">
            No posts yet 🥲
          </p>
        ) : (
          posts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-xl shadow-md overflow-hidden p-4"
            >
              <img
                src={post.photourl}
                alt="Post"
                className="w-full h-64 object-cover rounded-lg"
              />
              <p className="mt-2 text-gray-800 font-semibold">{post.caption}</p>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>❤️ {post.likes ? post.likes.length : 0} Likes</span>

              <button
                className="text-sm text-blue-600 mt-2"
                onClick={() => handleCommentClick(post._id)}
              >
                💬 {post.comments ? post.comments.length : 0} Comments
              </button>

              </div>
              <button
                onClick={() => handleDeletePost(post._id)}
                className="text-red-500 hover:text-red-700 text-lg"
                title="Delete post"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div> */}

      <div className="w-full max-w-4xl mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
  {loading ? (
    <p className="text-center text-gray-500 w-full col-span-2">
      Loading posts...
    </p>
  ) : !Array.isArray(posts) ? (
    <p className="text-center text-red-500 w-full col-span-2">
      No Post Found
    </p>
  ) : posts.length === 0 ? (
    <p className="text-center text-gray-500 w-full col-span-2">
      No posts yet 🥲
    </p>
  ) : (
    posts.map((post) => (
      <div
        key={post._id}
        className="bg-white rounded-xl shadow-md overflow-hidden p-4"
      >
        <img
          src={post.photourl}
          alt="Post"
          className="w-full h-64 object-cover rounded-lg"
        />
        <p className="mt-2 text-gray-800 font-semibold">{post.caption}</p>
        <div className="flex justify-between text-sm text-gray-500 mt-1">
          <span>❤️ {post.likes?.length ?? 0} Likes</span>
          <button
            className="text-sm text-blue-600 mt-2"
            onClick={() => handleCommentClick(post._id)}
          >
            💬 {post.comments?.length ?? 0} Comments
          </button>
        </div>
        <button
          onClick={() => handleDeletePost(post._id)}
          className="text-red-500 hover:text-red-700 text-lg"
          title="Delete post"
        >
          🗑️
        </button>
      </div>
    ))
  )}
</div>

    </div>
  );
};

export default Profile;