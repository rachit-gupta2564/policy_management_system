import { useState } from 'react';
import { Check, X, MessageSquare, Eye, ChevronDown, Filter } from 'lucide-react';
import { mockAdjusterClaims } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import ClaimStatusBadge from '../components/ClaimStatusBadge';
import StatsCard from '../components/StatsCard';

const statusFilters = ['All', 'Pending', 'Under Review', 'Approved', 'Rejected'];

export default function ClaimsAdjusterDashboard() {
  const { user } = useAuth();
  const [claims, setClaims] = useState(mockAdjusterClaims);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [notification, setNotification] = useState(null);
  const [noteText, setNoteText] = useState('');

  const filtered = activeFilter === 'All' ? claims : claims.filter(c => c.status === activeFilter);

  const updateStatus = (id, newStatus) => {
    setClaims(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
    if (selectedClaim?.id === id) setSelectedClaim(p => ({ ...p, status: newStatus }));
    setNotification({ message: `Claim ${id} marked as ${newStatus}`, type: newStatus === 'Approved' ? 'success' : newStatus === 'Rejected' ? 'error' : 'info' });
    setTimeout(() => setNotification(null), 3000);
  };

  const stats = [
    { title: 'Total Claims', value: claims.length, color: 'blue', subtitle: 'In queue' },
    { title: 'Pending Review', value: claims.filter(c => c.status === 'Pending').length, color: 'orange', subtitle: 'Awaiting action' },
    { title: 'Under Review', value: claims.filter(c => c.status === 'Under Review').length, color: 'purple', subtitle: 'Being processed' },
    { title: 'Resolved Today', value: claims.filter(c => ['Approved', 'Rejected'].includes(c.status)).length, color: 'green', subtitle: 'Approved + Rejected' },
  ];

  const priorityColors = {
    High: 'bg-red-100 text-red-600 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-600 border-yellow-200',
    Low: 'bg-green-100 text-green-600 border-green-200',
  };

  const typeColors = { Health: 'bg-green-100 text-green-700', Vehicle: 'bg-orange-100 text-orange-700', Life: 'bg-blue-100 text-blue-700' };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-xl font-medium shadow-lg flex items-center gap-2 ${
          notification.type === 'success' ? 'bg-green-600 text-white' :
          notification.type === 'error' ? 'bg-red-600 text-white' :
          'bg-blue-600 text-white'
        }`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Claims Adjuster Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome, {user?.name}. Review and process insurance claims.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => <StatsCard key={i} {...s} />)}
      </div>

      {/* Status Workflow Visualization */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-semibold text-gray-800 mb-4 text-sm">Claims Status Workflow</h2>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {['Filed', 'Pending', 'Under Review', 'Decision', 'Approved / Rejected'].map((stage, i, arr) => (
            <div key={i} className="flex items-center gap-2 flex-shrink-0">
              <div className={`px-3 py-2 rounded-xl text-xs font-semibold ${
                i === 0 ? 'bg-gray-100 text-gray-600' :
                i === 1 ? 'bg-yellow-100 text-yellow-700' :
                i === 2 ? 'bg-blue-100 text-blue-700' :
                i === 3 ? 'bg-purple-100 text-purple-700' :
                'bg-green-100 text-green-700'
              }`}>{stage}</div>
              {i < arr.length - 1 && <ChevronDown className="w-3 h-3 text-gray-400 rotate-[-90deg] flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Claims Queue */}
        <div className="flex-1 lg:max-w-md">
          {/* Filter */}
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-gray-400" />
            <div className="flex gap-1 overflow-x-auto">
              {statusFilters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                    activeFilter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f}
                  {f !== 'All' && (
                    <span className="ml-1 opacity-70">{claims.filter(c => c.status === f).length}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map(claim => (
              <div
                key={claim.id}
                onClick={() => setSelectedClaim(claim)}
                className={`bg-white rounded-2xl p-4 shadow-sm border cursor-pointer transition-all hover:shadow-md ${
                  selectedClaim?.id === claim.id ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-100'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-mono text-xs text-gray-400">{claim.id}</p>
                    <p className="font-bold text-gray-900 text-sm">{claim.claimant}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full border ${priorityColors[claim.priority]}`}>
                    {claim.priority}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColors[claim.policyType] || 'bg-gray-100 text-gray-600'}`}>
                    {claim.policyType}
                  </span>
                  <ClaimStatusBadge status={claim.status} />
                </div>
                <p className="text-xs text-gray-500 truncate">{claim.description}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-400">Filed: {claim.filedDate}</span>
                  <span className="text-sm font-bold text-blue-600">₹{claim.claimAmount.toLocaleString()}</span>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <p className="text-4xl mb-2">📭</p>
                <p className="text-sm font-medium">No claims in this category</p>
              </div>
            )}
          </div>
        </div>

        {/* Claim Detail Panel */}
        <div className="flex-1">
          {selectedClaim ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-20">
              <div className="p-5 border-b border-gray-100">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-xs text-gray-400">{selectedClaim.id}</p>
                    <h2 className="text-xl font-bold text-gray-900">{selectedClaim.claimant}</h2>
                  </div>
                  <ClaimStatusBadge status={selectedClaim.status} />
                </div>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: 'Policy ID', value: selectedClaim.policyId },
                    { label: 'Policy Type', value: selectedClaim.policyType },
                    { label: 'Incident Date', value: selectedClaim.incidentDate },
                    { label: 'Filed Date', value: selectedClaim.filedDate },
                    { label: 'Claim Amount', value: `₹${selectedClaim.claimAmount.toLocaleString()}`, bold: true },
                    { label: 'Priority', value: selectedClaim.priority },
                  ].map((item, i) => (
                    <div key={i}>
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className={`text-sm mt-0.5 ${item.bold ? 'font-bold text-blue-600 text-base' : 'font-semibold text-gray-800'}`}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Incident Description</p>
                  <p className="text-sm text-gray-700 bg-gray-50 rounded-xl p-3">{selectedClaim.description}</p>
                </div>

                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Evidence Documents</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedClaim.evidence.map((e, i) => (
                      <button key={i} className="flex items-center gap-1.5 text-xs bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 font-medium">
                        <Eye className="w-3 h-3" /> {e}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Adjuster Notes */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Adjuster Notes</p>
                  <textarea
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    placeholder="Add investigation notes..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => updateStatus(selectedClaim.id, 'Approved')}
                    disabled={selectedClaim.status === 'Approved'}
                    className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-40"
                  >
                    <Check className="w-4 h-4" /> Approve
                  </button>
                  <button
                    onClick={() => updateStatus(selectedClaim.id, 'Rejected')}
                    disabled={selectedClaim.status === 'Rejected'}
                    className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-40"
                  >
                    <X className="w-4 h-4" /> Reject
                  </button>
                  <button
                    onClick={() => updateStatus(selectedClaim.id, 'Under Review')}
                    className="flex items-center justify-center gap-2 border border-blue-500 text-blue-600 hover:bg-blue-50 font-bold py-3 rounded-xl transition-colors"
                  >
                    <Eye className="w-4 h-4" /> Set Under Review
                  </button>
                  <button
                    className="flex items-center justify-center gap-2 border border-gray-200 text-gray-600 hover:bg-gray-50 font-bold py-3 rounded-xl transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" /> Request Info
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-2xl p-10 text-center border-2 border-dashed border-gray-200">
              <div className="text-5xl mb-3">👆</div>
              <p className="font-medium text-gray-500">Select a claim from the list to view details and take action</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
