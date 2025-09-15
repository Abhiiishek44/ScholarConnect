import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-white shadow-md py-6">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-700">
          <Link to="/">ScholarConnect</Link>
        </h1>
        <nav className="flex items-center space-x-6">
          <ul className="flex space-x-6 text-lg">
            <li><Link to="/" className="text-blue-600 hover:text-purple-600">Home</Link></li>
            <li><Link to="/scholarships" className="text-blue-600 hover:text-purple-600">Scholarships</Link></li>
            {isAuthenticated && (
              <li><Link to="/dashboard" className="text-blue-600 hover:text-purple-600">Dashboard</Link></li>
            )}
            <li><Link to="/about" className="text-blue-600 hover:text-purple-600">About</Link></li>
            <li><Link to="/contact" className="text-blue-600 hover:text-purple-600">Contact</Link></li>
          </ul>
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                <span className="text-gray-600 text-sm">
                  Welcome, {user?.name}!
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/signin" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                Sign In
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
