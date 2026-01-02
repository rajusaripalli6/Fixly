import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import RecruiterLogin from './pages/RecruiterLogin';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import UserDashboard from './pages/UserDashboard';
import PostProblem from './pages/PostProblem';
import SolveProblem from './pages/SolveProblem';
import ProblemDetails from './pages/ProblemDetails';
import Profile from './pages/Profile';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Notifications from './pages/Notifications';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/recruiter-login" element={<RecruiterLogin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected user routes */}
          <Route path="/user-dashboard" element={
            <ProtectedRoute role="user">
              <UserDashboard />
            </ProtectedRoute>
          } />
          <Route path="/post-problem" element={
            <ProtectedRoute role="user">
              <PostProblem />
            </ProtectedRoute>
          } />
          <Route path="/solve-problem" element={
            <ProtectedRoute role="user">
              <SolveProblem />
            </ProtectedRoute>
          } />
          <Route path="/problem/:id" element={
            <ProtectedRoute role="user">
              <ProblemDetails />
            </ProtectedRoute>
          } />
          <Route path="/profile/:userId" element={
            <ProtectedRoute role="user">
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/notifications" element={
            <ProtectedRoute role="user">
              <Notifications />
            </ProtectedRoute>
          } />

          {/* Protected recruiter routes */}
          <Route path="/recruiter-dashboard" element={
            <ProtectedRoute role="recruiter">
              <RecruiterDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
