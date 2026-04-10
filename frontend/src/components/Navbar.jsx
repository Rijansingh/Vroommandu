import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { useAuth } from '../hooks/useAuth';
import { getStableFallback } from '../utils/avatar';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="fixed w-full z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/">
            <Logo />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium text-sm uppercase tracking-widest">Home</Link>
              <Link to="/cars" className="text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium text-sm uppercase tracking-widest">Cars</Link>
              <Link to="/about" className="text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md font-medium text-sm uppercase tracking-widest">About</Link>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <Link to="/profile" className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl hover:border-primary transition-all group">
                    <img 
                      src={user.avatar || getStableFallback(user.fullName, user.gender)} 
                      alt={user.fullName} 
                      crossOrigin="anonymous"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = getStableFallback(user.fullName, user.gender);
                      }}
                      className="w-8 h-8 rounded-lg bg-primary/20 object-cover" 
                    />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-white group-hover:text-primary transition-colors">{user.fullName}</span>
                      <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">{user.role}</span>
                    </div>
                  </Link>
                  <button 
                    onClick={logout}
                    className="p-2 text-gray-500 hover:text-primary transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-primary/20"
                >
                  Login
                </Link>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-white/5"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md text-base font-medium">Home</Link>
              <Link to="/cars" className="block text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md text-base font-medium">Cars</Link>
              <Link to="/about" className="block text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md text-base font-medium">About</Link>
              
              {user ? (
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center gap-4 px-3">
                        <img 
                          src={user.avatar || getStableFallback(user.fullName, user.gender)} 
                          alt={user.fullName} 
                          crossOrigin="anonymous"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = getStableFallback(user.fullName, user.gender);
                          }}
                          className="w-10 h-10 rounded-xl bg-primary/20 object-cover" 
                        />
                        <div className="flex flex-col">
                      <span className="font-bold text-white">{user.fullName}</span>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{user.role}</span>
                    </div>
                  </div>
                  <Link to="/profile?tab=settings" className="block text-gray-400 hover:text-primary transition-colors px-3 py-2 rounded-md text-base font-medium">Profile Settings</Link>
                  <button 
                    onClick={logout}
                    className="w-full text-left text-red-500 hover:text-red-400 transition-colors px-3 py-2 rounded-md text-base font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-white/5">
                  <Link 
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center w-full bg-primary hover:bg-primary-hover text-white px-6 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-primary/20"
                  >
                    Login to Continue
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
