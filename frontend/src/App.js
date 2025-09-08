import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import TakeTest from "./pages/TakeTest";
import QuestionView from "./pages/QuestionView";
import ReviewPage from "./pages/ReviewPage";
import ResultPage from "./pages/ResultPage";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Notes from "./pages/Notes";
import Home from "./pages/Home";

// Layout to conditionally show Navbar
const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavbarPaths = ["/login", "/register"];
  return (
    <>
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}
      {children}
    </>
  );
};

function App() {
  const isAuthenticated = !!localStorage.getItem("access_token");

  return (
    <Router>
      <Layout>
        <Routes>
          {/* ✅ Public Home Page */}
          <Route path="/" element={<Home />} />

          {/* Public Routes */}
          <Route
            path="/register"
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />}
          />
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/tasks"
            element={
              <PrivateRoute>
                <TakeTest />
              </PrivateRoute>
            }
          />
          <Route
            path="/test/:testId"
            element={
              <PrivateRoute>
                <QuestionView />
              </PrivateRoute>
            }
          />
          <Route
            path="/review/:testId"
            element={
              <PrivateRoute>
                <ReviewPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/result/:testId"
            element={
              <PrivateRoute>
                <ResultPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/notes"
            element={
              <PrivateRoute>
                <Notes />
              </PrivateRoute>
            }
          />

          {/* Fallback 404 */}
          <Route path="*" element={<h2>404: Page Not Found</h2>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
