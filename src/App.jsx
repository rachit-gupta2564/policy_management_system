import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowsePolicies from './pages/BrowsePolicies';
import PremiumCalculator from './pages/PremiumCalculator';
import PurchaseFlow from './pages/PurchaseFlow';
import CustomerDashboard from './pages/CustomerDashboard';
import FileClaim from './pages/FileClaim';
import AdminDashboard from './pages/AdminDashboard';
import ClaimsAdjusterDashboard from './pages/ClaimsAdjusterDashboard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/browse" element={<BrowsePolicies />} />
              <Route path="/calculator" element={<PremiumCalculator />} />
              <Route path="/purchase/:type" element={<PurchaseFlow />} />
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/file-claim" element={<FileClaim />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/adjuster" element={<ClaimsAdjusterDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
