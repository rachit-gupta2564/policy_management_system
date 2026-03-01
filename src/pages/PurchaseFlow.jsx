import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Check, Upload, CreditCard, FileText, ChevronRight, QrCode, Download } from 'lucide-react';

const steps = ['Proposal Form', 'KYC Documents', 'Payment', 'Policy Certificate'];

const generatePolicyNumber = () => `POL-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-between mb-10">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
              i < current ? 'bg-green-500 text-white' :
              i === current ? 'bg-blue-600 text-white ring-4 ring-blue-100' :
              'bg-gray-200 text-gray-400'
            }`}>
              {i < current ? <Check className="w-5 h-5" /> : i + 1}
            </div>
            <span className={`text-xs mt-2 font-medium text-center hidden sm:block ${i === current ? 'text-blue-600' : i < current ? 'text-green-600' : 'text-gray-400'}`}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`flex-1 h-1 mx-2 rounded ${i < current ? 'bg-green-400' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function FileUploadArea({ label, icon, hint }) {
  const [fileName, setFileName] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <label
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) setFileName(file.name);
        }}
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 cursor-pointer transition-colors ${
          dragOver ? 'border-blue-500 bg-blue-50' :
          fileName ? 'border-green-400 bg-green-50' :
          'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
        }`}
      >
        <input type="file" className="hidden" onChange={handleFile} accept="image/*,.pdf" />
        {fileName ? (
          <>
            <Check className="w-8 h-8 text-green-500 mb-2" />
            <p className="text-sm font-medium text-green-700 text-center">{fileName}</p>
            <p className="text-xs text-green-500 mt-1">Uploaded successfully</p>
          </>
        ) : (
          <>
            <Upload className="w-8 h-8 text-gray-400 mb-2" />
            <p className="text-sm font-medium text-gray-600">{icon} {label}</p>
            <p className="text-xs text-gray-400 mt-1">{hint}</p>
          </>
        )}
      </label>
    </div>
  );
}

export default function PurchaseFlow() {
  const { type } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [policyNumber] = useState(generatePolicyNumber());

  // Step 1 data
  const [proposal, setProposal] = useState({
    fullName: '', dob: '', gender: 'male', address: '',
    city: '', pincode: '', nomineeName: '', nomineeRelation: '',
  });
  // Step 3 data
  const [payment, setPayment] = useState({
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });

  const insuranceLabel = type === 'life' ? 'Life Insurance' : type === 'health' ? 'Health Insurance' : 'Vehicle Insurance';
  const premiumAmount = type === 'life' ? 1200 : type === 'health' ? 999 : 850;

  const formatCard = (val) => val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  const formatExpiry = (val) => val.replace(/\D/g, '').replace(/^(\d{2})(\d)/, '$1/$2').slice(0, 5);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Buy {insuranceLabel}</h1>
        <p className="text-gray-500 mt-1">Complete your application in 4 easy steps</p>
      </div>

      <StepIndicator current={step} />

      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
        {/* Step 0: Proposal Form */}
        {step === 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-6">Proposal Form</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name (as per Aadhaar)</label>
                <input value={proposal.fullName} onChange={e => setProposal(p => ({ ...p, fullName: e.target.value }))}
                  placeholder="Rahul Sharma" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Date of Birth</label>
                <input type="date" value={proposal.dob} onChange={e => setProposal(p => ({ ...p, dob: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender</label>
                <select value={proposal.gender} onChange={e => setProposal(p => ({ ...p, gender: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Residential Address</label>
                <textarea value={proposal.address} onChange={e => setProposal(p => ({ ...p, address: e.target.value }))}
                  rows={2} placeholder="House No., Street, Area"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                <input value={proposal.city} onChange={e => setProposal(p => ({ ...p, city: e.target.value }))}
                  placeholder="Mumbai" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">PIN Code</label>
                <input value={proposal.pincode} onChange={e => setProposal(p => ({ ...p, pincode: e.target.value }))}
                  placeholder="400001" maxLength={6} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nominee Name</label>
                <input value={proposal.nomineeName} onChange={e => setProposal(p => ({ ...p, nomineeName: e.target.value }))}
                  placeholder="Priya Sharma" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nominee Relation</label>
                <select value={proposal.nomineeRelation} onChange={e => setProposal(p => ({ ...p, nomineeRelation: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select relation</option>
                  {['Spouse', 'Father', 'Mother', 'Son', 'Daughter', 'Sibling', 'Other'].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: KYC */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Upload KYC Documents</h2>
            <p className="text-gray-500 text-sm mb-6">Please upload clear, legible copies of the following documents</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FileUploadArea label="Aadhaar Card" icon="🪪" hint="Front & back (JPG, PNG or PDF)" />
              <FileUploadArea label="PAN Card" icon="🗂️" hint="Clear photo (JPG, PNG or PDF)" />
              <FileUploadArea label="Passport Photo" icon="📷" hint="Recent color photograph" />
              <FileUploadArea label={type === 'vehicle' ? 'Driving License' : 'Address Proof'} icon="📄" hint="Recent utility bill or bank statement" />
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-6">Payment Details</h2>
            {/* Summary */}
            <div className="bg-gray-50 rounded-2xl p-5 mb-6 border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Plan</span><span className="font-medium">{insuranceLabel}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Premium</span><span className="font-medium">₹{premiumAmount}/month</span></div>
                <div className="flex justify-between"><span className="text-gray-500">GST (18%)</span><span className="font-medium">₹{Math.round(premiumAmount * 0.18)}</span></div>
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900 text-base">
                  <span>Total</span><span className="text-blue-600">₹{Math.round(premiumAmount * 1.18)}</span>
                </div>
              </div>
            </div>
            {/* Card Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                <div className="relative">
                  <CreditCard className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input value={payment.cardNumber} onChange={e => setPayment(p => ({ ...p, cardNumber: formatCard(e.target.value) }))}
                    placeholder="1234 5678 9012 3456" maxLength={19}
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono tracking-widest" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name on Card</label>
                <input value={payment.cardName} onChange={e => setPayment(p => ({ ...p, cardName: e.target.value }))}
                  placeholder="RAHUL SHARMA"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                  <input value={payment.expiry} onChange={e => setPayment(p => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                    placeholder="MM/YY" maxLength={5}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">CVV</label>
                  <input type="password" value={payment.cvv} onChange={e => setPayment(p => ({ ...p, cvv: e.target.value.slice(0, 3) }))}
                    placeholder="•••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
              <span>🔒</span> Your payment information is encrypted and secure.
            </div>
          </div>
        )}

        {/* Step 3: Certificate */}
        {step === 3 && (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Policy Issued Successfully!</h2>
            <p className="text-gray-500 mb-8">Your policy has been activated. Certificate details are below.</p>

            <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl p-8 text-white mb-6 relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-10 text-8xl">🛡️</div>
              <div className="flex items-center justify-between mb-6">
                <div className="text-left">
                  <p className="text-blue-200 text-sm">PolicySure Insurance</p>
                  <p className="text-xl font-bold">{insuranceLabel} Certificate</p>
                </div>
                <div className="bg-white/20 rounded-xl p-3">
                  <FileText className="w-8 h-8" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-left mb-6">
                <div>
                  <p className="text-blue-200 text-xs">Policy Number</p>
                  <p className="font-bold font-mono text-lg">{policyNumber}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Plan Name</p>
                  <p className="font-bold">{insuranceLabel}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Issue Date</p>
                  <p className="font-bold">{new Date().toLocaleDateString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Annual Premium</p>
                  <p className="font-bold">₹{(premiumAmount * 12).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Policy Holder</p>
                  <p className="font-bold">{proposal.fullName || 'Rahul Sharma'}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Status</p>
                  <p className="font-bold text-green-300">✓ Active</p>
                </div>
              </div>
              {/* QR Code Placeholder */}
              <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                  {/* QR code placeholder – alternating filled/empty cells in a 3×3 grid */}
                  <div className="grid grid-cols-3 gap-0.5">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={i} className={`w-4 h-4 rounded-sm ${[0,2,4,6,8].includes(i) ? 'bg-gray-800' : 'bg-white'}`} />
                    ))}
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-xs text-blue-200">QR Code</p>
                  <p className="text-sm font-medium">Scan to verify policy</p>
                  <p className="text-xs text-blue-300 mt-0.5">IRDAI Verified</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors">
                <Download className="w-4 h-4" /> Download PDF
              </button>
              <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 px-6 rounded-xl transition-colors">
                Go to Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Navigation */}
        {step < 3 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => step > 0 && setStep(s => s - 1)}
              disabled={step === 0}
              className="px-6 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep(s => s + 1)}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-blue-200"
            >
              {step === 2 ? 'Pay & Issue Policy' : 'Continue'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
