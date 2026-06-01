import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { logout } from '../store/authSlice';
import { FiLogOut, FiMenu } from 'react-icons/fi';

const Navbar: React.FC = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="font-bold text-2xl">
            🏛️ Immigration Office
          </Link>

          <div className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-blue-100 transition">
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className="hover:text-blue-100 transition">
                  Dashboard
                </Link>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="hover:text-blue-100 transition">
                    Admin
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="hidden md:flex gap-4">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-700 px-4 py-2 rounded hover:bg-blue-800 transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
              >
                <FiLogOut /> Logout
              </button>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <FiMenu size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <Link to="/" className="block hover:text-blue-100 transition py-2">
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className="block hover:text-blue-100 transition py-2">
                  Dashboard
                </Link>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="block hover:text-blue-100 transition py-2">
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link to="/login" className="block hover:text-blue-100 transition py-2">
                  Login
                </Link>
                <Link to="/register" className="block hover:text-blue-100 transition py-2">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
