import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Upload, AlertCircle, Check, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockPolicies } from '../data/mockData';

const incidentTypes = {
  Health: ['Hospitalization', 'Surgery', 'Day Care Procedure', 'Emergency Treatment', 'Critical Illness'],
  Life: ['Death Claim', 'Critical Illness', 'Accidental Disability', 'Terminal Illness'],
  Vehicle: ['Accident', 'Theft', 'Fire', 'Natural Disaster', 'Third Party Damage'],
};

export default function FileClaim() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    policyId: '',
    incidentType: '',
    incidentDate: '',
    description: '',
    estimatedAmount: '',
  });
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [claimId] = useState(`CLM-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`);
  const [loading, setLoading] = useState(false);

  const selectedPolicy = mockPolicies.find(p => p.id === form.policyId);
  const availableIncidents = selectedPolicy ? incidentTypes[selectedPolicy.type] || [] : [];

  const handleFiles = (e) => {
    const newFiles = Array.from(e.target.files || []);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const newFiles = Array.from(e.dataTransfer.files || []);
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white rounded-3xl shadow-lg p-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Claim Filed Successfully!</h2>
          <p className="text-gray-500 mb-6">Your claim has been registered and assigned to our team for review.</p>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6 text-left">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500">Claim ID</p>
                <p className="font-bold font-mono text-gray-900">{claimId}</p>
              </div>
              <div>
                <p className="text-gray-500">Policy</p>
                <p className="font-semibold text-gray-900">{form.policyId}</p>
              </div>
              <div>
                <p className="text-gray-500">Incident Date</p>
                <p className="font-semibold text-gray-900">{form.incidentDate}</p>
              </div>
              <div>
                <p className="text-gray-500">Status</p>
                <p className="font-semibold text-yellow-600">⏳ Under Review</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-6">
            Our claims team will review your case within 3-5 business days. You will receive email/SMS updates at each stage.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
              Back to Dashboard
            </button>
            <button onClick={() => { setSubmitted(false); setForm({ policyId:'',incidentType:'',incidentDate:'',description:'',estimatedAmount:'' }); setFiles([]); }}
              className="border border-blue-600 text-blue-600 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
              File Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-orange-100 p-3 rounded-xl">
          <FileText className="w-7 h-7 text-orange-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">File a Claim</h1>
          <p className="text-gray-500 text-sm">Fill in the details to initiate your claim</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Policy Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Policy *</label>
            <select
              required
              value={form.policyId}
              onChange={e => setForm(p => ({ ...p, policyId: e.target.value, incidentType: '' }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Choose a policy --</option>
              {mockPolicies.map(p => (
                <option key={p.id} value={p.id}>{p.id} — {p.productName} ({p.type})</option>
              ))}
            </select>
          </div>

          {/* Incident Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Type of Incident *</label>
            {availableIncidents.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {availableIncidents.map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm(p => ({ ...p, incidentType: type }))}
                    className={`py-2.5 px-3 text-sm rounded-xl border-2 font-medium transition-all ${
                      form.incidentType === type
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic">Please select a policy first</p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Date of Incident *</label>
            <input
              type="date"
              required
              value={form.incidentDate}
              max={new Date().toISOString().split('T')[0]}
              onChange={e => setForm(p => ({ ...p, incidentDate: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Estimated Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Estimated Claim Amount (₹)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
              <input
                type="number"
                value={form.estimatedAmount}
                onChange={e => setForm(p => ({ ...p, estimatedAmount: e.target.value }))}
                placeholder="Enter amount"
                className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Incident Description *</label>
            <textarea
              required
              value={form.description}
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              rows={4}
              placeholder="Describe what happened in detail..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <p className="text-xs text-gray-400 mt-1">{form.description.length}/500 characters</p>
          </div>

          {/* Evidence Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Supporting Documents <span className="text-gray-400">(optional)</span>
            </label>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-xl p-6 text-center cursor-pointer hover:bg-blue-50 transition-colors"
            >
              <label className="cursor-pointer">
                <input type="file" multiple className="hidden" onChange={handleFiles} accept="image/*,.pdf,.doc,.docx" />
                <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Drag & drop or <span className="text-blue-600 font-medium">browse files</span></p>
                <p className="text-xs text-gray-400 mt-1">Photos, Medical Reports, Police FIR, Bills (Max 10MB each)</p>
              </label>
            </div>
            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-2">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{f.name}</span>
                      <span className="text-xs text-gray-400">({(f.size / 1024).toFixed(0)} KB)</span>
                    </div>
                    <button type="button" onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))}
                      className="text-red-400 hover:text-red-600 text-xs font-medium">
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notice */}
          <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Please ensure all information is accurate. False claims may lead to policy cancellation and legal action.</span>
          </div>

          <button
            type="submit"
            disabled={loading || !form.policyId || !form.incidentType || !form.incidentDate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-base"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                  <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Submitting Claim...
              </>
            ) : 'Submit Claim'}
          </button>
        </form>
      </div>
    </div>
  );
}
