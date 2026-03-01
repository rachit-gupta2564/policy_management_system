import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Calculator, ArrowRight, Info } from 'lucide-react';

const tabs = ['Life', 'Health', 'Vehicle'];

const calcLife = ({ age, sumAssured, term, smoker }) => {
  const base = sumAssured * 0.0008;
  const ageFactor = 1 + (age - 25) * 0.025;
  const smokerFactor = smoker ? 1.5 : 1;
  const termFactor = 1 + (term - 10) * 0.01;
  return Math.round((base * ageFactor * smokerFactor * termFactor) / 12);
};

const calcHealth = ({ age, coverage, familySize, preExisting }) => {
  const base = coverage * 0.005;
  const ageFactor = 1 + (age - 25) * 0.02;
  const familyFactor = 1 + (familySize - 1) * 0.3;
  const preFactor = preExisting ? 1.25 : 1;
  return Math.round((base * ageFactor * familyFactor * preFactor) / 12);
};

const calcVehicle = ({ idv, year, driverAge, city }) => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  const base = idv * 0.025;
  const ageFactor = Math.max(0.5, 1 - age * 0.05);
  const cityFactor = city === 'metro' ? 1.2 : 1;
  const driverFactor = driverAge < 25 ? 1.15 : 1;
  return Math.round((base * ageFactor * cityFactor * driverFactor) / 12);
};

export default function PremiumCalculator() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(() => {
    const type = searchParams.get('type');
    return type ? type.toLowerCase() : 'life';
  });
  const [premium, setPremium] = useState(null);
  const [annual, setAnnual] = useState(null);

  // Life fields
  const [life, setLife] = useState({ age: 30, sumAssured: 5000000, term: 20, smoker: false });
  // Health fields
  const [health, setHealth] = useState({ age: 30, coverage: 500000, familySize: 3, preExisting: false });
  // Vehicle fields
  const [vehicle, setVehicle] = useState({ model: 'Maruti Swift', year: 2020, idv: 500000, driverAge: 28, city: 'metro' });

  const calculate = () => {
    let monthly;
    if (tab === 'life') monthly = calcLife(life);
    else if (tab === 'health') monthly = calcHealth(health);
    else monthly = calcVehicle(vehicle);
    setPremium(monthly);
    setAnnual(monthly * 12);
  };

  const getPurchaseLink = () => `/purchase/${tab}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
          <Calculator className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Premium Calculator</h1>
        <p className="text-gray-500 text-lg">Get an instant, accurate quote for your insurance</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 justify-center mb-8">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => { setTab(t.toLowerCase()); setPremium(null); }}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
              tab === t.toLowerCase()
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
            }`}
          >
            {t === 'Life' ? '❤️' : t === 'Health' ? '🏥' : '🚗'} {t} Insurance
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
        {/* Life Form */}
        {tab === 'life' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Life Insurance Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Age: <span className="text-blue-600 font-bold">{life.age} years</span></label>
                <input type="range" min="18" max="60" value={life.age} onChange={e => setLife(p => ({ ...p, age: +e.target.value }))}
                  className="w-full accent-blue-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>18</span><span>60</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Policy Term: <span className="text-blue-600 font-bold">{life.term} years</span></label>
                <input type="range" min="5" max="40" value={life.term} onChange={e => setLife(p => ({ ...p, term: +e.target.value }))}
                  className="w-full accent-blue-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5</span><span>40</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sum Assured</label>
                <select value={life.sumAssured} onChange={e => setLife(p => ({ ...p, sumAssured: +e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {[2500000, 5000000, 10000000, 25000000, 50000000].map(v => (
                    <option key={v} value={v}>₹{(v / 100000).toFixed(0)} Lakhs{v >= 10000000 ? ` (${v / 10000000} Cr)` : ''}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Smoker?</label>
                <div className="flex gap-4 mt-3">
                  {['No', 'Yes'].map(o => (
                    <label key={o} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="smoker" checked={life.smoker === (o === 'Yes')}
                        onChange={() => setLife(p => ({ ...p, smoker: o === 'Yes' }))}
                        className="accent-blue-600" />
                      <span className="text-sm text-gray-700">{o}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Health Form */}
        {tab === 'health' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Health Insurance Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Member Age: <span className="text-blue-600 font-bold">{health.age} years</span></label>
                <input type="range" min="18" max="65" value={health.age} onChange={e => setHealth(p => ({ ...p, age: +e.target.value }))}
                  className="w-full accent-blue-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>18</span><span>65</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Coverage Amount</label>
                <select value={health.coverage} onChange={e => setHealth(p => ({ ...p, coverage: +e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {[300000, 500000, 1000000, 2500000, 5000000].map(v => (
                    <option key={v} value={v}>₹{v >= 1000000 ? `${v / 100000} Lakhs` : `${v / 1000}K`}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Family Members: <span className="text-blue-600 font-bold">{health.familySize}</span></label>
                <input type="range" min="1" max="8" value={health.familySize} onChange={e => setHealth(p => ({ ...p, familySize: +e.target.value }))}
                  className="w-full accent-blue-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 (Self)</span><span>8</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pre-existing Conditions?</label>
                <div className="flex gap-4 mt-3">
                  {['No', 'Yes'].map(o => (
                    <label key={o} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="preExisting" checked={health.preExisting === (o === 'Yes')}
                        onChange={() => setHealth(p => ({ ...p, preExisting: o === 'Yes' }))}
                        className="accent-blue-600" />
                      <span className="text-sm text-gray-700">{o}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vehicle Form */}
        {tab === 'vehicle' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Vehicle Insurance Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Car Model</label>
                <select value={vehicle.model} onChange={e => setVehicle(p => ({ ...p, model: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {['Maruti Swift', 'Hyundai i20', 'Honda City', 'Tata Nexon', 'Kia Seltos', 'Toyota Fortuner'].map(m => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year of Manufacture</label>
                <select value={vehicle.year} onChange={e => setVehicle(p => ({ ...p, year: +e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(y => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">IDV (Insured Declared Value)</label>
                <select value={vehicle.idv} onChange={e => setVehicle(p => ({ ...p, idv: +e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {[200000, 400000, 600000, 800000, 1200000, 2000000].map(v => (
                    <option key={v} value={v}>₹{(v / 100000).toFixed(1)} Lakhs</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Driver Age: <span className="text-blue-600 font-bold">{vehicle.driverAge} years</span></label>
                <input type="range" min="18" max="70" value={vehicle.driverAge} onChange={e => setVehicle(p => ({ ...p, driverAge: +e.target.value }))}
                  className="w-full accent-blue-600" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>18</span><span>70</span></div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Registration City</label>
                <select value={vehicle.city} onChange={e => setVehicle(p => ({ ...p, city: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="metro">Metro City (Mumbai/Delhi/Bangalore)</option>
                  <option value="tier2">Tier-2 City</option>
                  <option value="rural">Rural Area</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Calculate Button */}
        <div className="mt-8 text-center">
          <button
            onClick={calculate}
            className="bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold py-4 px-12 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-blue-200 text-lg"
          >
            Calculate Premium
          </button>
        </div>

        {/* Result */}
        {premium !== null && (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6">
            <div className="text-center mb-6">
              <p className="text-gray-500 text-sm mb-1">Your Estimated Premium</p>
              <div className="text-5xl font-extrabold text-blue-700">₹{premium.toLocaleString()}<span className="text-2xl text-gray-500">/mo</span></div>
              <p className="text-gray-500 mt-2">or <span className="font-bold text-gray-700">₹{annual.toLocaleString()}</span> annually (save 10%)</p>
            </div>
            <div className="flex items-start gap-2 bg-blue-100/50 rounded-xl p-3 mb-6 text-xs text-blue-700">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>This is an estimated premium. Actual premium may vary based on medical history and underwriting. GST extra.</span>
            </div>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link
                to={getPurchaseLink()}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-2 transition-colors"
              >
                Proceed to Buy <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/browse" className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-3 px-8 rounded-xl transition-colors">
                Browse Plans
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
