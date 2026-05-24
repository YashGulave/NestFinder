import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiSearch, FiHeart, FiUser, FiLogOut, FiPlus, FiShield, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const navLinks = (
    <>
      <Link to="/properties" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 flex items-center gap-1">
        <FiSearch /> Explore
      </Link>
      <Link to="/map" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600">Map View</Link>
      {user && (
        <>
          <Link to="/recommendations" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600">AI Picks</Link>
          <Link to="/favourites" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 flex items-center gap-1">
            <FiHeart /> Favourites
          </Link>
          {user.role === 'owner' && (
            <Link to="/add-property" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 flex items-center gap-1">
              <FiPlus /> Add Property
            </Link>
          )}
          {user.role === 'admin' && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 flex items-center gap-1">
              <FiShield /> Admin
            </Link>
          )}
          <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 flex items-center gap-1">
            <FiUser /> Dashboard
          </Link>
          <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 flex items-center gap-1">
            <FiLogOut /> Logout
          </button>
        </>
      )}
      {!user && (
        <>
          <Link to="/login" className="text-gray-600 hover:text-primary-600">Login</Link>
          <Link to="/register" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">
            Sign Up
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <FiHome className="text-white" />
            </div>
            <span className="text-xl font-bold text-primary-700">NestFinder</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">{navLinks}</div>

          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 border-t pt-3">
            {navLinks}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


