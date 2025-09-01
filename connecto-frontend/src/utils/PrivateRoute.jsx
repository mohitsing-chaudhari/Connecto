import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux'; // Agar Redux use ho raha hai

const PrivateRoute = ({ children }) => {
  const user = useSelector((state) => state.user); // Redux store me user info

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;