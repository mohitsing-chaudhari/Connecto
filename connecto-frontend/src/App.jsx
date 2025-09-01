import React from 'react'; 
import Body from './components/body';
import Login from './components/login';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import appstore from './utils/appstore';
import Register from './components/Register';
import PrivateRoute from './utils/PrivateRoute';
import EditProfile from './components/EditProfile';
import Profile from './components/Profile';
import Comments from './components/Comments';
import Feed from './components/Feed';
import ViewProfile from './components/ViewProfile';
import ViewFollowersFollowing from './components/ViewFollowersFollowing';


function App() {
  return (
    <div className="bg-white min-h-screen">
    <Provider store={appstore}>
      <BrowserRouter basename="/">
        <Routes>
          
            {/* Public Routes */}
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            {/* Private Routes */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Body />
                </PrivateRoute>
              }
            >
            <Route
              path="profile/edit"
              element={
                <PrivateRoute>
                  <EditProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="profile/view"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="get/comments/:postId"
              element={
                <PrivateRoute>
                  <Comments />
                </PrivateRoute>
              }
            />
            <Route
              path="get/my/:option"
              element={
                <PrivateRoute>
                  <ViewFollowersFollowing />
                </PrivateRoute>
              }
            />
            <Route 
              path="/" 
                element={
                  <PrivateRoute>
                    <Feed />
                  </PrivateRoute>
                }
             />
            <Route 
              path="/get/:userId" 
                element={
                  <PrivateRoute>
                    <ViewProfile/>
                  </PrivateRoute>
                }
             />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </div>
  );
}

export default App
