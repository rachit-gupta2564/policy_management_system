import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Menu, X, ChevronDown, User, LogOut, LayoutDashboard, FileText } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'adjuster') return '/adjuster';
    return '/dashboard';
  };

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-white/20 rounded-lg p-1.5 group-hover:bg-white/30 transition-colors">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">PolicySure</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-blue-100 hover:text-white transition-colors font-medium">Home</Link>
            <Link to="/browse" className="text-blue-100 hover:text-white transition-colors font-medium">Browse Policies</Link>
            <Link to="/calculator" className="text-blue-100 hover:text-white transition-colors font-medium">Calculator</Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white rounded-lg px-4 py-2 transition-colors"
                >
                  <div className="w-7 h-7 bg-accent-500 rounded-full flex items-center justify-center text-sm font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <span className="font-medium">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                    </div>
                    <Link
                      to={getDashboardLink()}
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    {user.role === 'customer' && (
                      <Link
                        to="/file-claim"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <FileText className="w-4 h-4" /> File Claim
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-white border border-white/40 hover:bg-white/10 rounded-lg px-4 py-2 font-medium transition-colors">
                  Login
                </Link>
                <Link to="/register" className="bg-accent-500 hover:bg-accent-600 text-white rounded-lg px-4 py-2 font-medium transition-colors">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-blue-800 border-t border-blue-600">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block text-white py-2 font-medium">Home</Link>
            <Link to="/browse" onClick={() => setMobileOpen(false)} className="block text-white py-2 font-medium">Browse Policies</Link>
            <Link to="/calculator" onClick={() => setMobileOpen(false)} className="block text-white py-2 font-medium">Calculator</Link>
            {user ? (
              <>
                <Link to={getDashboardLink()} onClick={() => setMobileOpen(false)} className="block text-white py-2 font-medium">Dashboard</Link>
                <button onClick={handleLogout} className="block text-red-300 py-2 font-medium w-full text-left">Logout</button>
              </>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center border border-white/40 text-white rounded-lg py-2 font-medium">Login</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 text-center bg-accent-500 text-white rounded-lg py-2 font-medium">Register</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
