import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, X, Home, Info, Bell, LogIn, LayoutDashboard, 
  LogOut, User, Settings, Search, MessageSquare 
} from 'lucide-react';
import { Button } from '../ui/button';
import { useAuth } from '../../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const publicLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Announcement', path: '/announcements', icon: Bell },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <div className="text-white font-bold text-xl">CNCS</div>
            </div>
            <span className="font-bold text-lg hidden sm:inline-block">Natural & Computational Science</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {publicLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === link.path ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <div className="flex items-center gap-4 border-l pl-6">
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut size={18} />
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <LogIn className="mr-2" size={18} />
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
          {publicLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <link.icon size={20} />
              {link.name}
            </Link>
          ))}
          {isAuthenticated ? (
            <>
              <Link 
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
              >
                <LayoutDashboard size={20} />
                Dashboard
              </Link>
              <button 
                onClick={() => { logout(); setIsOpen(false); }}
                className="flex w-full items-center gap-3 p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <LogOut size={20} />
                Logout
              </button>
            </>
          ) : (
            <Link 
              to="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-2 bg-blue-600 text-white rounded-lg"
            >
              <LogIn size={20} />
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;