import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ArrowLeftRight } from 'lucide-react';
import PolicyCard from '../components/PolicyCard';
import { insuranceProducts } from '../data/mockData';

const filterTabs = ['All', 'Life', 'Health', 'Vehicle'];

export default function BrowsePolicies() {
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState(() => {
    const type = searchParams.get('type');
    return type ? type.toLowerCase() : 'all';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const type = searchParams.get('type');
    if (type) setActiveFilter(type.toLowerCase());
  }, [searchParams]);

  const toggleCompare = (id) => {
    setCompareList(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const filtered = insuranceProducts
    .filter(p => {
      const matchesFilter = activeFilter === 'all' || p.type === activeFilter.toLowerCase();
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'premium-asc') return a.premium - b.premium;
      if (sortBy === 'premium-desc') return b.premium - a.premium;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const compareProducts = insuranceProducts.filter(p => compareList.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Browse Insurance Plans</h1>
        <p className="text-gray-500">Compare and choose the best plan for your needs</p>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search plans..."
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gray-400" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="default">Sort: Default</option>
            <option value="premium-asc">Premium: Low to High</option>
            <option value="premium-desc">Premium: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {filterTabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab.toLowerCase())}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
              activeFilter === tab.toLowerCase()
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {tab}
          </button>
        ))}
        {compareList.length >= 2 && (
          <button
            onClick={() => setShowCompare(true)}
            className="ml-auto px-5 py-2.5 rounded-xl font-semibold text-sm bg-orange-500 text-white hover:bg-orange-600 flex items-center gap-2"
          >
            <ArrowLeftRight className="w-4 h-4" />
            Compare ({compareList.length})
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-6">
        Showing <span className="font-semibold text-gray-800">{filtered.length}</span> plans
        {compareList.length > 0 && <span className="ml-2 text-orange-500">{compareList.length} selected for comparison</span>}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => (
            <PolicyCard
              key={product.id}
              product={product}
              onCompare={toggleCompare}
              compareSelected={compareList.includes(product.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">No plans found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
          <button onClick={() => { setSearchQuery(''); setActiveFilter('all'); }} className="mt-4 text-blue-600 font-medium hover:underline">
            Clear filters
          </button>
        </div>
      )}

      {/* Compare Modal */}
      {showCompare && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">Plan Comparison</h2>
              <button onClick={() => setShowCompare(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-2 text-gray-500 font-medium w-32">Feature</th>
                    {compareProducts.map(p => (
                      <th key={p.id} className="text-center py-2 px-4">
                        <div className="text-2xl mb-1">{p.icon}</div>
                        <div className="font-bold text-gray-900">{p.name}</div>
                        <div className="text-blue-600 font-semibold">₹{p.premium}/mo</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { key: 'coverage', label: 'Coverage' },
                    { key: 'claimSettlement', label: 'Claim Settlement' },
                    { key: 'rating', label: 'Rating' },
                  ].map(row => (
                    <tr key={row.key}>
                      <td className="py-3 text-gray-500 font-medium">{row.label}</td>
                      {compareProducts.map(p => (
                        <td key={p.id} className="py-3 px-4 text-center font-semibold text-gray-800">{p[row.key]}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-3 text-gray-500 font-medium align-top">Features</td>
                    {compareProducts.map(p => (
                      <td key={p.id} className="py-3 px-4 align-top">
                        <ul className="space-y-1">
                          {p.features.map((f, i) => (
                            <li key={i} className="flex items-center gap-1 text-xs text-gray-600">
                              <span className="text-green-500">✓</span> {f}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3" />
                    {compareProducts.map(p => (
                      <td key={p.id} className="py-3 px-4 text-center">
                        <Link
                          to={`/purchase/${p.type}?product=${p.id}`}
                          onClick={() => setShowCompare(false)}
                          className="inline-block bg-blue-600 text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-blue-700"
                        >
                          Buy Now
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
