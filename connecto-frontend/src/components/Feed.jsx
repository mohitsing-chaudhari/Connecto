import React, { useEffect } from 'react'
import CreatePost from './CreatePost'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed, addLike, removeFeed } from '../utils/feedSlice'
import { Link, useNavigate } from 'react-router'

const Feed = () => {
  
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const posts = useSelector((store)=>store.feed);
    const user = useSelector((store)=>store.user);

    const fetchFeed = async()=>{
        try{
            const res = await axios.get("http://localhost:5555/get/feed",{withCredentials:true});
            dispatch(addFeed(res.data));
        }catch(err){
            console.log(err);
        }
    }

    useEffect(()=>{
        fetchFeed();
    },[]);

    const handleCommentClick = (postId) => {
        navigate(`/get/comments/${postId}`);
    };

    const handleLikeClick = async(postId) =>{
        try{
            const res = await axios.post(`http://localhost:5555/like/${postId}`,{},{withCredentials:true});
            dispatch(addLike({ postId, userId: user._id }));
        }catch(err){
            console.log(err);
        }
    }

    const handleDeletePost = async(postId) => {
      try{
        const res = await axios.post(`http://localhost:5555/delete/post/${postId}`,{},{withCredentials:true});
        dispatch(removeFeed(postId));
      }catch(err){
        console.log(err);
      }
    }

    return (
<div className="min-h-screen bg-white p-4 flex flex-col items-center">
  <CreatePost />

  <div className="w-full max-w-md flex flex-col gap-6 mt-10">
    {posts.map((post) => (
      <div
        key={post._id}
        className="bg-white border border-gray-200 shadow rounded-xl overflow-hidden"
      >
        <img
          src={post.photourl}
          alt="Post"
          className="w-full h-64 object-cover"
        />
        <div className="p-4">
          <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
          <Link to={`/get/${post.createdById}`} state={{ userId: post.createdById }}>
            <span className="font-medium text-gray-700">
              {post.createdBy.firstName} {post.createdBy.lastName}
            </span>
          </Link>


            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            {post.createdById === user._id && (
              <button
                onClick={() => handleDeletePost(post._id)}
                className="text-red-500 hover:text-red-700 text-lg"
                title="Delete post"
              >
                🗑️
              </button>
            )}
          </div>

          <p className="text-gray-800 font-medium">{post.caption}</p>

              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <button
                    className={`text-sm mt-2 font-medium flex items-center gap-1 ${
                        post.likes.includes(user._id) ? "text-red-500" : "text-blue-600"
                    }`}
                    onClick={() => handleLikeClick(post._id)}
                    >
                    ❤️ {post.likes.length} {post.likes.includes(user._id) ? "Liked" : "Like"}
                </button>

                <button
                  className="text-sm text-blue-600 mt-2"
                  onClick={() => handleCommentClick(post._id)}
                >
                  💬 {post.comments[0].length} Comments
                </button>
              </div>
        </div>
      </div>
    ))}
  </div>
</div>

  )
}

export default Feed