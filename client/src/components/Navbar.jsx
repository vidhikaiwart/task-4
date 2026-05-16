import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('rememberEmail');
    localStorage.removeItem('rememberPassword');
    localStorage.removeItem('rememberMe');
    navigate('/login');
    setIsOpen(false);
    toast.success('Logged out successfully!');
  };

  return (
    <nav className="bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-500 shadow-lg">
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          <Link
            to="/"
            className="text-xl sm:text-2xl font-bold text-white hover:scale-105 transition-transform"
          >
            🎓 LRS Learning
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-2xl focus:outline-none"
          >
            {isOpen ? "✕" : "☰"}
          </button>

          {/* Desktop menu */}
          <div className={`md:flex items-center gap-2 sm:gap-4 ${isOpen ? 'flex flex-col absolute top-full left-0 right-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-500 p-4 md:relative md:flex-row md:bg-transparent md:p-0' : 'hidden md:flex'}`}>
            {token ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 px-3 py-2 rounded-lg transition-all text-sm sm:text-base"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-white text-yellow-600 px-3 py-2 sm:px-4 sm:py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-md text-sm sm:text-base"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 px-3 py-2 rounded-lg transition-all text-sm sm:text-base"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="bg-white text-yellow-600 px-3 py-2 sm:px-4 sm:py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-md text-sm sm:text-base"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;