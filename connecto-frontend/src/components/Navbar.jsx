import axios from 'axios';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router';
import { removeUser } from '../utils/userSlice';
import { delPost } from '../utils/postSlice';

const Navbar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const handleLogout = async () => {
    try {
      const res = await axios.post("http://localhost:5555/logout", {}, { withCredentials: true });
      if (res.data && res.data === "Logout Successful!!!") {
        dispatch(removeUser());
        dispatch(delPost());
        navigate("/login");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleSearch = async (text) => {
    setQuery(text);
    try {
      const res = await axios.get(`http://localhost:5555/search/users?q=${text}`, {
        withCredentials: true
      });
      setSuggestions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="navbar bg-slate-800 shadow-sm relative">
      <div className="navbar-start">
        {user && (
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <img
                className="w-[40px] h-[40px] rounded-full object-cover"
                alt="User Profile"
                src={user.photourl}
              />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              <li><Link to="profile/view">My Profile</Link></li>
              <li><Link to="profile/edit">Edit Profile</Link></li>
              <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
        )}
      </div>

      <div className="navbar-center">
        <Link to="/" className="btn btn-ghost text-xl text-white">Connecto</Link>
      </div>

      {user && (
        <div className="navbar-end flex items-center gap-3">
          <button onClick={() => setShowSearch(!showSearch)} className="btn btn-ghost btn-circle text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round"
                strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <button className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round"
                  strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0
                  0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2
                  0 10-4 0v.341C7.67 6.165 6 8.388 6
                  11v3.159c0 .538-.214 1.055-.595
                  1.436L4 17h5m6 0v1a3 3 0
                  11-6 0v-1m6 0H9" />
              </svg>
              <span className="badge badge-xs badge-primary indicator-item"></span>
            </div>
          </button>
        </div>
      )}

      {showSearch && (
        <div className="absolute right-4 top-[60px] bg-white shadow-lg rounded-xl p-4 w-80 z-50 border border-gray-200">
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-black"
            placeholder="Search users..."
          />
          <div className="mt-3 max-h-64 overflow-y-auto">
            {suggestions.length > 0 ? (
              suggestions.map(user => (
                <Link
                  to={`/get/${user._id}`}
                  key={user._id}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <img
                    src={user.photourl}
                    alt="User"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="text-gray-800 font-medium">
                    {user.firstName} {user.lastName}
                  </span>
                </Link>
              ))
            ) : (
              query && (
                <p className="text-sm text-gray-500 px-2">No users found</p>
              )
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default Navbar;
