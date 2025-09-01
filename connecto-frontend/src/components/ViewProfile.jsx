import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router'
import { useNavigate } from "react-router";
import { addUser } from '../utils/userSlice';

const ViewProfile = () => {
    const {userId} = useParams();
    const [posts,setPosts] = useState([]);
    const [userr,setUser] = useState();
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = useSelector((store)=>store.user);
    const dispatch = useDispatch();

    const fetchProfile = async()=>{
      try{
        const res = await axios.get(`http://localhost:5555/get/${userId}`,{withCredentials:true});
        setPosts(res.data.posts);
        setUser(res.data.user);
      }catch(err){
        console.log(err);
      } finally {
      setLoading(false); 
    }
    }

  const handleCommentClick = (postId) => {
    navigate(`/get/comments/${postId}`);
  };

  const handleFollowClick = async()=>{
    try{
      const res = await axios.post(`http://localhost:5555/follow/${userId}`,{},{withCredentials:true});
      if(res.data === "followed"){
            setUser((prev) => ({
            ...prev,
            followers: [...prev.followers, user._id],
          }));
          const updatedUser = {
          ...user,
          following: [...user.following, userId], 
        };

        dispatch(addUser(updatedUser));
      }
    }catch(err){
      console.log(err);
    }
  }

  const handleUnfollowClick = async () => {
  try {
    await axios.post(`http://localhost:5555/unfollow/${userId}`, {}, { withCredentials: true });

    setUser((prev) => ({
      ...prev,
      followers: prev.followers.filter((id) => id !== user._id),
    }));

    const updatedUser = {
      ...user,
      following: user.following.filter((id) => id !== userId),
    };

    dispatch(addUser(updatedUser));
  } catch (err) {
    console.log(err);
  }
};

    useEffect(()=>{
      fetchProfile();
    },[userId]);

  return (
    <div className="min-h-screen bg-white p-4 flex flex-col items-center">
      {/* Profile Card */}
      {userr ? (
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
          <div className="flex flex-col items-center">
            <img
              src={userr.photourl}
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-gray-200 shadow-md"
            />
            <h2 className="text-xl font-bold text-gray-600 mt-4">
              {userr.firstName + " " + userr.lastName}
            </h2>
            <p className="text-gray-600 text-center mt-2">{userr.bio}</p>
          </div>

          <div className="flex justify-around mt-6 text-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-600">
                {userr?.followers?.length || 0}
              </h3>
              <p className="text-sm text-gray-500">Followers</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">
                {userr?.following?.length || 0}
              </h3>
              <p className="text-sm text-gray-500">Following</p>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            {!userr.followers.includes(user._id) ? (
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl shadow"
                onClick={handleFollowClick}
              >
                Follow
              </button>
            ) : (
              <button
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-xl shadow"
                onClick={handleUnfollowClick}
              >
                Unfollow
              </button>
            )}
          </div>

        </div>
      ) : (
        <div className="text-gray-500 mt-10">Loading profile...</div>
      )}

      {/* My Posts Section */}
      <div className="w-full max-w-4xl mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <span>❤️ {post.likes.length || 0} Likes</span>
                <button
                  className="text-sm text-blue-600 mt-2"
                  onClick={() => handleCommentClick(post._id)}
                >
                  💬 {post.comments.length || 0} Comments
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ViewProfile