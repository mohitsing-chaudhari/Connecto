import '../index.css'
import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import axios from 'axios';
import { useDispatch} from 'react-redux';
import { addUser } from '../utils/userSlice';
import Navbar from './navbar';

const Login = () => {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async(e)=>{
    e.preventDefault();
    setError("");
    try{
        const res = await axios.post("http://localhost:5555/login",{
        email,
        password
      },{withCredentials:true});
      if (res.data && res.data.message === "Login successful") {
        dispatch(addUser(res.data.user));
        navigate("/");
      } else {
        setError(res.data?.message || "Invalid credentials");
      }
    }catch(err){
      const msg = err.response?.data?.message || "Login failed";
      setError(msg);
      console.error(err);
    }
  }

  return (
  <div>
      <Navbar/>
  <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
  <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-md">
    <div className="text-center">
      <img
        alt="Your Company"
        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
        className="mx-auto h-10 w-auto"
      />
      <h2 className="mt-6 text-2xl font-bold tracking-tight text-gray-900">
        Sign in to your account
      </h2>
    </div>
    <form action="#" method="POST" className="mt-8 space-y-6" autoComplete="off">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value = {email}
          onChange={(e)=> setEmail(e.target.value)}
          required
          className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          value = {password}
          onChange={(e)=> setPassword(e.target.value)}
          required
          className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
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
          className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          onClick={handleLogin}
        >
          Log in
        </button>
      </div>
    </form>
    <p className="mt-6 text-center text-sm text-gray-500">
      New User?{' '}
      <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500">
        Register Now
      </Link>
    </p>
  </div>
</div>
  </div>


  )
}

export default Login