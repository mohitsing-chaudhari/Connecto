import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import handleFileUpload from '../utils/handleFileUpload'
import axios from 'axios';
import Navbar from './navbar';

const Register = () => {
  const [imageurl,setImageurl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [firstName,setFirstName] = useState("");
  const [lastName,setLastName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [bio,setBio] = useState("");
  const [showToast,setShowToast] = useState(false);
  const navigate = useNavigate();
  const [error,setError] = useState("");

  const handleImageChange = async(event)=>{
    setIsUploading(true); 
    const url = await handleFileUpload(event);
    if (url) {
      setImageurl(url);
    }
    setIsUploading(false); 
  }
  

  const handleRegister = async(e)=>{
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:5555/register",{
        firstName,
        lastName,
        email,
        password,
        bio,
        photourl : imageurl
      },{withCredentials:true});

      if (res.data && res.data.message === "user added successfully") {
          setShowToast(true);
          setTimeout(()=>{
          setShowToast(false);
          navigate('/login')
        },1500)       
        } else {
              setError(res.data?.message || "Registration failed");
        }

    }catch(err){
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg);
      console.error(err);
    }
  }

  return (
  <div>
    <Navbar />
  <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
  <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-md mt-20">
    <div className="text-center">
      <img
        alt="Your Company"
        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
        className="mx-auto h-10 w-auto"
      />
      <h2 className="mt-6 text-2xl font-bold tracking-tight text-gray-900">
        Register your account
      </h2>
    </div>
    <form action="#" method="POST" className="mt-8 space-y-6" autoComplete="off" onSubmit={handleRegister}>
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
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
        </div>
        <input
          type="email"
          value = {email}
          onChange={(e)=> setEmail(e.target.value)}
          required
          className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="Password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
        </div>
        <input
          type="password"
          value = {password}
          onChange={(e)=> setPassword(e.target.value)}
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
        disabled={isUploading || !imageurl}  // disable when uploading or url missing
        className={`flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2
          ${isUploading || !imageurl
            ? "bg-indigo-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-500 text-white"}
        `}
      >
        {isUploading ? "Uploading..." : "Register"}
      </button>

      </div>
    </form>
    {showToast && (<div className="toast toast-top toast-center">
        <div className="alert alert-success">
          <span>Sign in Successful please log in</span>
        </div>
      </div>)}
  </div>
  </div>
  </div>

  )
}

export default Register