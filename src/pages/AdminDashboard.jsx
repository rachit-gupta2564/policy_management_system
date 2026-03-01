import { useState } from 'react';
import { Users, FileText, TrendingUp, DollarSign, Check, X, Package, BarChart2, AlertTriangle } from 'lucide-react';
import { mockAdminStats, mockPendingApprovals, insuranceProducts } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';

const chartData = [
  { month: 'Jul', policies: 380, claims: 42 },
  { month: 'Aug', policies: 420, claims: 55 },
  { month: 'Sep', policies: 395, claims: 38 },
  { month: 'Oct', policies: 510, claims: 61 },
  { month: 'Nov', policies: 475, claims: 49 },
  { month: 'Dec', policies: 560, claims: 72 },
];
const maxPolicies = Math.max(...chartData.map(d => d.policies));

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [approvals, setApprovals] = useState(mockPendingApprovals);
  const [notification, setNotification] = useState(null);

  const handleApproval = (id, action) => {
    setApprovals(prev => prev.filter(a => a.id !== id));
    setNotification({ message: `Application ${id} ${action}d`, type: action === 'approve' ? 'success' : 'error' });
    setTimeout(() => setNotification(null), 3000);
  };

  const stats = [
    { title: 'Total Policies', value: mockAdminStats.totalPolicies.toLocaleString(), icon: FileText, color: 'blue', trend: 8.2 },
    { title: 'Monthly Premiums', value: `₹${(mockAdminStats.totalPremiums / 10000000).toFixed(1)}Cr`, icon: DollarSign, color: 'green', trend: 12.5 },
    { title: 'Claims Ratio', value: `${mockAdminStats.claimsRatio}%`, icon: BarChart2, color: 'orange', trend: -2.1 },
    { title: 'Active Users', value: mockAdminStats.totalUsers.toLocaleString(), icon: Users, color: 'purple', trend: 5.4 },
  ];

  const riskColor = (score) => score > 75 ? 'text-red-600 bg-red-50' : score > 50 ? 'text-yellow-600 bg-yellow-50' : 'text-green-600 bg-green-50';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-xl font-medium shadow-lg flex items-center gap-2 ${
          notification.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {notification.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, {user?.name}. Here's your overview.</p>
        </div>
        <div className="flex gap-2">
          <button className="border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50">
            Export Report
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700">
            + Add Product
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => <StatsCard key={i} {...s} />)}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
        {['overview', 'approvals', 'products'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all capitalize ${
              activeTab === tab ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
            {tab === 'approvals' && approvals.length > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full inline-flex items-center justify-center">
                {approvals.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-900 mb-1">Policies & Claims (Last 6 Months)</h2>
            <p className="text-xs text-gray-400 mb-6">Monthly trends</p>
            <div className="flex items-end gap-3 h-40">
              {chartData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-0.5 items-end">
                    <div
                      className="flex-1 bg-blue-500 rounded-t-md transition-all"
                      style={{ height: `${(d.policies / maxPolicies) * 120}px` }}
                      title={`${d.policies} policies`}
                    />
                    <div
                      className="flex-1 bg-orange-400 rounded-t-md transition-all"
                      style={{ height: `${(d.claims / maxPolicies) * 120}px` }}
                      title={`${d.claims} claims`}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{d.month}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-4">
              <div className="flex items-center gap-1.5 text-xs text-gray-500"><div className="w-3 h-3 rounded bg-blue-500" />Policies</div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500"><div className="w-3 h-3 rounded bg-orange-400" />Claims</div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">Claims Breakdown</h3>
              {[
                { label: 'Approved', value: mockAdminStats.approvedClaims, color: 'bg-green-500', pct: 88 },
                { label: 'Pending', value: mockAdminStats.pendingClaims, color: 'bg-yellow-400', pct: 11 },
                { label: 'Rejected', value: mockAdminStats.rejectedClaims, color: 'bg-red-400', pct: 6 },
              ].map(item => (
                <div key={item.label} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-semibold text-gray-800">{item.value.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-5 text-white">
              <h3 className="font-bold mb-2">New Users This Month</h3>
              <p className="text-3xl font-extrabold">{mockAdminStats.newUsersThisMonth.toLocaleString()}</p>
              <p className="text-blue-200 text-sm mt-1">↑ 18.4% vs last month</p>
            </div>
          </div>
        </div>
      )}

      {/* Approvals Tab */}
      {activeTab === 'approvals' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-gray-900">Pending Approvals</h2>
              <p className="text-xs text-gray-400 mt-0.5">{approvals.length} applications waiting for review</p>
            </div>
          </div>
          {approvals.length === 0 ? (
            <div className="py-16 text-center">
              <Check className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">All caught up! No pending approvals.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Application', 'Applicant', 'Type', 'Product', 'Premium', 'Risk Score', 'Actions'].map(h => (
                      <th key={h} className="py-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {approvals.map(app => (
                    <tr key={app.id} className="hover:bg-gray-50">
                      <td className="py-4 px-4 font-mono text-xs text-gray-500">{app.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-gray-900">{app.applicant}</div>
                        <div className="text-xs text-gray-400">Age: {app.age}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          app.type === 'Life' ? 'bg-blue-100 text-blue-700' :
                          app.type === 'Health' ? 'bg-green-100 text-green-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>{app.type}</span>
                      </td>
                      <td className="py-4 px-4 text-gray-700">{app.product}</td>
                      <td className="py-4 px-4 font-semibold text-gray-800">₹{app.premium}/mo</td>
                      <td className="py-4 px-4">
                        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full w-fit ${riskColor(app.riskScore)}`}>
                          {app.riskScore > 75 && <AlertTriangle className="w-3 h-3" />}
                          {app.riskScore}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApproval(app.id, 'approve')}
                            className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                          >
                            <Check className="w-3 h-3" /> Approve
                          </button>
                          <button
                            onClick={() => handleApproval(app.id, 'reject')}
                            className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                          >
                            <X className="w-3 h-3" /> Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-900">Insurance Products</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 flex items-center gap-2">
              <Package className="w-4 h-4" /> Add New Product
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {insuranceProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-3xl">{product.icon}</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    product.type === 'life' ? 'bg-blue-100 text-blue-700' :
                    product.type === 'health' ? 'bg-green-100 text-green-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>{product.type}</span>
                </div>
                <h3 className="font-bold text-gray-900">{product.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{product.description}</p>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400">Premium</p>
                    <p className="font-bold text-blue-600">₹{product.premium}/mo</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Coverage</p>
                    <p className="font-semibold text-gray-800">{product.coverage}</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 text-xs border border-gray-200 text-gray-600 py-2 rounded-lg hover:bg-gray-50 font-medium">Edit</button>
                  <button className="flex-1 text-xs border border-red-200 text-red-500 py-2 rounded-lg hover:bg-red-50 font-medium">Disable</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
