import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import handleFileUpload from '../utils/handleFileUpload';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../utils/userSlice';

const EditProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store)=>store.user);

  const [isUploading, setIsUploading] = useState(false);
  const [imageurl,setImageurl] = useState(user.photourl);
  const [firstName,setFirstName] = useState(user.firstName);
  const [lastName,setLastName] = useState(user.lastName);
  const [bio,setBio] = useState(user.bio);
  const [showToast,setShowToast] = useState(false);
  const [error,setError] = useState("");

  const handleImageChange = async(event)=>{
    setIsUploading(true); 
    const url = await handleFileUpload(event);
    if (url) {
      setImageurl(url);
    }
    setIsUploading(false); 
  }

  const handleEditProfile = async(e)=>{
    e.preventDefault();
    try{
      setError("")
      const updatedData = {
          firstName,
          lastName,
          bio,
      }

      if (imageurl) {
        updatedData.photourl = imageurl;
      }
      const res = await axios.patch("http://localhost:5555/profile/edit",updatedData,{withCredentials:true});
      if (res.data && res.data.message === "Profile updated") {
          dispatch(addUser(res.data.data));
          setShowToast(true);
          setTimeout(()=>{
            setShowToast(false);
        },1500)       
        } else {
              setError(res.data?.message || "Update Failed");
        }
    }catch(err){
        console.log(err);
    }
  }
  
  return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
  <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-md mt-10">
    <div className="text-center">
      <img
        alt="Your Company"
        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
        className="mx-auto h-10 w-auto"
      />
      <h2 className="mt-6 text-2xl font-bold tracking-tight text-gray-900">
        Update your profile
      </h2>
    </div>
    <form action="#" method="POST" className="mt-8 space-y-6" autoComplete="off" onSubmit={handleEditProfile}>
      <div>
        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
          First Name
        </label>
        <input
          type="text"
          value = {firstName}
          onChange={(e)=> setFirstName(e.target.value)}
          required
          className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Last Name
          </label>
        </div>
        <input
          type="text"
          value = {lastName}
          onChange={(e)=> setLastName(e.target.value)}
          required
          className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
            Bio
          </label>
        </div>
        <input
          type="text"
          value = {bio}
          onChange={(e)=> setBio(e.target.value)}
          required
          className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="profile-photo" className="block text-sm font-medium text-gray-700">
            Profile Photo
          </label>
        </div>
        <input type="file" 
            accept="image/*"
            className="bg-white mt-2 text-gray-700 border border-gray-300 rounded-md px-4 py-2 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" 
            onChange={handleImageChange}
          />
      </div>
      {error && (
        <p className="text-center text-red-500 pt-4 font-medium">
          {error}
        </p>
      )}
      <div>
      <button
        type="submit"
        disabled={isUploading}  // disable when uploading or url missing
        className={`flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2
          ${isUploading || !imageurl
            ? "bg-indigo-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-500 text-white"}
        `}
      >
        {isUploading ? "Uploading..." : "Save Changes"}
      </button>
      </div>
    </form>
    {showToast && (<div className="toast toast-top toast-center">
        <div className="alert alert-success">
          <span>Profile Updated</span>
        </div>
      </div>)}
  </div>
  </div>
  )
}

export default EditProfile