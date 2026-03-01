import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileText, Bell, RefreshCw, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockPolicies, mockClaims } from '../data/mockData';
import ClaimStatusBadge from '../components/ClaimStatusBadge';
import StatsCard from '../components/StatsCard';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('policies');

  const activePolicies = mockPolicies.filter(p => p.status === 'Active' || p.status === 'Expiring Soon');
  const totalCoverage = '₹1.18 Crore';

  const stats = [
    { title: 'Active Policies', value: activePolicies.length, icon: Shield, color: 'blue', subtitle: '1 expiring soon' },
    { title: 'Total Coverage', value: totalCoverage, icon: Shield, color: 'green', subtitle: 'Across all plans' },
    { title: 'Pending Claims', value: mockClaims.filter(c => c.status === 'Pending').length, icon: FileText, color: 'orange', subtitle: 'Awaiting review' },
    { title: 'Next Renewal', value: 'Dec 1', icon: RefreshCw, color: 'purple', subtitle: 'AutoSafe Comprehensive' },
  ];

  const typeColors = { Life: 'bg-blue-100 text-blue-700', Health: 'bg-green-100 text-green-700', Vehicle: 'bg-orange-100 text-orange-700' };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            Welcome back, {user?.name?.split(' ')[0] || 'Customer'} 👋
          </h1>
          <p className="text-gray-500 mt-1">Manage your policies, claims, and renewals</p>
        </div>
        <Link to="/browse" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors">
          + Buy New Policy
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => <StatsCard key={i} {...s} />)}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
        {['policies', 'claims', 'renewals'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all capitalize ${
              activeTab === tab ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-4">
          {mockPolicies.map(policy => (
            <div key={policy.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${typeColors[policy.type] || 'bg-gray-100'}`}>
                    {policy.type === 'Life' ? <Shield className="w-6 h-6" /> :
                     policy.type === 'Health' ? <span className="text-xl">🏥</span> :
                     <span className="text-xl">🚗</span>}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-gray-900">{policy.productName}</h3>
                      <ClaimStatusBadge status={policy.status} />
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">Policy No: <span className="font-mono font-medium text-gray-700">{policy.id}</span></p>
                    <div className="flex gap-4 mt-2 text-xs text-gray-500 flex-wrap">
                      <span>Coverage: <span className="font-semibold text-gray-800">{policy.coverage}</span></span>
                      <span>Premium: <span className="font-semibold text-gray-800">₹{policy.premium}/mo</span></span>
                      <span>Expires: <span className="font-semibold text-gray-800">{policy.expiryDate}</span></span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link to="/file-claim" className="px-4 py-2 bg-orange-50 text-orange-600 border border-orange-200 rounded-lg text-sm font-semibold hover:bg-orange-100 transition-colors">
                    File Claim
                  </Link>
                  <button className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors flex items-center gap-1">
                    Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {policy.status === 'Expiring Soon' && (
                <div className="mt-3 bg-orange-50 border border-orange-100 rounded-xl p-3 text-sm text-orange-700 flex items-center gap-2">
                  <Bell className="w-4 h-4 flex-shrink-0" />
                  This policy expires on {policy.expiryDate}. Renew now to continue coverage.
                  <button className="ml-auto font-bold text-orange-600 hover:underline flex items-center gap-1">
                    Renew <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Claims Tab */}
      {activeTab === 'claims' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-bold text-gray-900">Claims History</h2>
            <Link to="/file-claim" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              + File New Claim
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Claim ID', 'Policy', 'Type', 'Filed Date', 'Amount', 'Status', 'Adjuster'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {mockClaims.map(claim => (
                  <tr key={claim.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-mono font-medium text-gray-800">{claim.id}</td>
                    <td className="py-4 px-4 text-gray-600">{claim.policyName}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${typeColors[claim.type] || 'bg-gray-100 text-gray-600'}`}>
                        {claim.type}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-500">{claim.filedDate}</td>
                    <td className="py-4 px-4 font-semibold text-gray-800">₹{claim.amount.toLocaleString()}</td>
                    <td className="py-4 px-4"><ClaimStatusBadge status={claim.status} /></td>
                    <td className="py-4 px-4 text-gray-500">{claim.adjuster || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Renewals Tab */}
      {activeTab === 'renewals' && (
        <div className="space-y-4">
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-xl">
                <Bell className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-orange-800">Upcoming Renewal</h3>
                <p className="text-orange-700 text-sm mt-1">AutoSafe Comprehensive expires on <strong>Dec 1, 2024</strong> — 30 days remaining</p>
                <div className="flex items-center gap-2 mt-3">
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors">
                    Renew Now ₹850/mo
                  </button>
                  <button className="text-orange-600 text-sm font-medium hover:underline">
                    Set Reminder
                  </button>
                </div>
              </div>
            </div>
          </div>
          {mockPolicies.filter(p => p.status === 'Active').map(p => (
            <div key={p.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900">{p.productName}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Next renewal: <span className="font-medium text-gray-700">{p.nextPremiumDue}</span></p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">₹{p.premium}/mo</p>
                  <span className="text-xs text-green-600 font-medium">Auto-renew ON</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
