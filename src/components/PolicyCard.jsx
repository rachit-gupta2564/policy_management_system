import { Link } from 'react-router-dom';
import { Star, Check, ArrowRight } from 'lucide-react';

export default function PolicyCard({ product, onCompare, compareSelected }) {
  const typeColors = {
    life: 'from-blue-500 to-blue-700',
    health: 'from-green-500 to-emerald-700',
    vehicle: 'from-orange-500 to-orange-700',
  };

  const typeBg = {
    life: 'bg-blue-50 text-blue-700',
    health: 'bg-green-50 text-green-700',
    vehicle: 'bg-orange-50 text-orange-700',
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group hover:-translate-y-1">
      {/* Card Header */}
      <div className={`bg-gradient-to-r ${typeColors[product.type]} p-5 text-white`}>
        <div className="flex items-start justify-between">
          <div>
            <span className="text-3xl mb-2 block">{product.icon}</span>
            <h3 className="font-bold text-lg">{product.name}</h3>
            <p className="text-white/80 text-sm mt-1">{product.description}</p>
          </div>
          <span className={`text-xs font-semibold px-2 py-1 rounded-full bg-white/20`}>
            {product.type.charAt(0).toUpperCase() + product.type.slice(1)}
          </span>
        </div>
        <div className="mt-4 flex items-end gap-1">
          <span className="text-3xl font-bold">₹{product.premium.toLocaleString()}</span>
          <span className="text-white/80 text-sm mb-1">/month</span>
        </div>
        <p className="text-white/70 text-xs">Coverage: {product.coverage}</p>
      </div>

      {/* Card Body */}
      <div className="p-5">
        {/* Stats */}
        <div className="flex justify-between mb-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold text-gray-700">{product.rating}</span>
          </div>
          <div className="text-gray-500">
            Claim: <span className="font-semibold text-green-600">{product.claimSettlement}</span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-2 mb-5">
          {product.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Compare Checkbox */}
        {onCompare && (
          <label className="flex items-center gap-2 text-sm text-gray-600 mb-4 cursor-pointer">
            <input
              type="checkbox"
              checked={compareSelected}
              onChange={() => onCompare(product.id)}
              className="rounded border-gray-300 text-blue-600"
            />
            Add to Compare
          </label>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to={`/purchase/${product.type}?product=${product.id}`}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center text-sm font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1 group"
          >
            Buy Now <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            to={`/calculator?type=${product.type}`}
            className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-50 text-center text-sm font-semibold py-2.5 rounded-lg transition-colors"
          >
            Get Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
