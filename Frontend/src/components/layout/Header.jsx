import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" onClick={closeMobileMenu} className="flex items-center">
              <h1 className="text-2xl md:text-3xl font-bold text-blue-700">
                ScholarConnect
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <ul className="flex space-x-6 text-lg">
              <li><Link to="/" className="text-blue-600 hover:text-purple-600 transition-colors">Home</Link></li>
              <li><Link to="/scholarships" className="text-blue-600 hover:text-purple-600 transition-colors">Scholarships</Link></li>
              {isAuthenticated && (
                <li><Link to="/dashboard" className="text-blue-600 hover:text-purple-600 transition-colors">Dashboard</Link></li>
              )}
              {isAuthenticated && (
                <li><Link to="/notifications" className="text-blue-600 hover:text-purple-600 transition-colors">Notifications</Link></li>
              )}
              <li><Link to="/about" className="text-blue-600 hover:text-purple-600 transition-colors">About</Link></li>
              <li><Link to="/contact" className="text-blue-600 hover:text-purple-600 transition-colors">Contact</Link></li>
            </ul>
            <div className="flex items-center space-x-3">
              {isAuthenticated ? (
                <>
                  <span className="text-gray-600 text-sm hidden xl:block">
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
                <div className="flex items-center space-x-3">
                  <Link to="/signin" className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                    Sign In
                  </Link>
                  <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex items-center px-3 py-2 border rounded text-blue-600 border-blue-600 hover:text-purple-600 hover:border-purple-600 transition-colors"
          >
            <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <title>Menu</title>
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"/>
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} pb-4`}>
          <div className="border-t border-gray-200 pt-4">
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="block text-blue-600 hover:text-purple-600 transition-colors py-2"
                  onClick={closeMobileMenu}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/scholarships" 
                  className="block text-blue-600 hover:text-purple-600 transition-colors py-2"
                  onClick={closeMobileMenu}
                >
                  Scholarships
                </Link>
              </li>
              {isAuthenticated && (
                <li>
                  <Link 
                    to="/dashboard" 
                    className="block text-blue-600 hover:text-purple-600 transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Dashboard
                  </Link>
                </li>
              )}
              {isAuthenticated && (
                <li>
                  <Link 
                    to="/notifications" 
                    className="block text-blue-600 hover:text-purple-600 transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Notifications
                  </Link>
                </li>
              )}
              <li>
                <Link 
                  to="/about" 
                  className="block text-blue-600 hover:text-purple-600 transition-colors py-2"
                  onClick={closeMobileMenu}
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="block text-blue-600 hover:text-purple-600 transition-colors py-2"
                  onClick={closeMobileMenu}
                >
                  Contact
                </Link>
              </li>
            </ul>
            
            {/* Mobile Auth Section */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              {isAuthenticated ? (
                <div className="space-y-3">
                  <div className="text-gray-600 text-sm py-2">
                    Welcome, {user?.name}!
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Link 
                    to="/signin" 
                    className="block w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-center"
                    onClick={closeMobileMenu}
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/signup" 
                    className="block w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-center"
                    onClick={closeMobileMenu}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
