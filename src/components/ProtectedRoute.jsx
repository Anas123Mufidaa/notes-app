import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingIndicator from './LoadingIndicator';

function ProtectedRoute({ children }) {
  const { authed, initializing } = useAuth();

  if (initializing) return <LoadingIndicator />;
  if (!authed) return <Navigate to="/login" replace />;

  return children;
}

export default ProtectedRoute;