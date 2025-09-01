import React, { useState } from 'react'
import handleFileUpload from '../utils/handleFileUpload';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addPost } from '../utils/postSlice';

const CreatePost = () => {
  
    const [caption,setCaption] = useState("");
    const [imageurl,setImageurl] = useState("");
    const [isUploading, setIsUploading] = useState(false);
    const dispatch = useDispatch();

    const handleImageChange = async(event)=>{
        setIsUploading(true); 
        const url = await handleFileUpload(event);
        if (url) {
        setImageurl(url);
        }
        setIsUploading(false); 
    }

    const handleCreatePost = async(e)=>{
        e.preventDefault();
        try{
            const res = await axios.post("http://localhost:5555/create/post",{
                photourl:imageurl,
                caption:caption
            },{withCredentials:true});
            dispatch(addPost(res.data.data));

        }catch(err){
            console.log(err);
        }
    }

  return (
    <div className="bg-white p-4 flex justify-center">
  <div className="w-full max-w-md bg-white border border-gray-200 shadow-xl rounded-2xl p-6">
    <h2 className="text-xl font-bold text-gray-700 text-center mb-4">📤 Upload Post</h2>

    <form className="flex flex-col gap-4" onSubmit={handleCreatePost}>
      {/* File Input */}
      <div>
        <label className="block text-gray-600 mb-1">Select Image</label>
        <input
          type="file"
          onChange={handleImageChange}
          accept="image/*"
          className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>

      <div>
        <label className="block text-gray-600 mb-1">Caption</label>
        <input
          value={caption}
          onChange={(e)=>setCaption(e.target.value)}
          type="text"
          placeholder="Write a caption..."
          className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>

       <button
        type="submit"
        disabled={isUploading || !imageurl} 
        className={`flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2
          ${isUploading || !imageurl
            ? "bg-indigo-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-500 text-white"}
        `}
      >
        {isUploading ? "Uploading..." : "Post"}
      </button>
    </form>
  </div>
</div>

  )
}

export default CreatePost