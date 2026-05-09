import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">
        RateHub
      </Link>
      
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-gray-600">Hello, {user.name}</span>
            {user.role === 'admin' && (
              <Link to="/admin" className="text-blue-500 hover:text-blue-700">Admin</Link>
            )}
            {user.role === 'store_owner' && (
              <Link to="/owner-dashboard" className="text-blue-500 hover:text-blue-700">Dashboard</Link>
            )}
            <Link to="/update-password" className="text-gray-500 hover:text-gray-700 text-sm">Settings</Link>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
            <Link to="/signup" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
