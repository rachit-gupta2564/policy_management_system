import { Link } from 'react-router-dom';
import { Shield, Heart, Car, Star, ArrowRight, CheckCircle, Users, Award, TrendingUp, Phone } from 'lucide-react';
import { testimonials } from '../data/mockData';

const stats = [
  { value: '50K+', label: 'Policies Sold', icon: Shield },
  { value: '98%', label: 'Claim Settlement', icon: CheckCircle },
  { value: '₹500Cr+', label: 'Coverage Issued', icon: TrendingUp },
  { value: '4.8★', label: 'Customer Rating', icon: Star },
];

const insuranceTypes = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Life Insurance',
    subtitle: 'Secure your family\'s future',
    color: 'from-blue-500 to-blue-700',
    lightColor: 'bg-blue-50 text-blue-600',
    price: '₹699/month',
    features: ['Up to ₹1 Crore Cover', 'Tax Benefits', 'Critical Illness Rider', '98.5% Claim Settlement'],
    link: '/browse',
    type: 'life',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Health Insurance',
    subtitle: 'Cashless hospitalization nationwide',
    color: 'from-green-500 to-emerald-700',
    lightColor: 'bg-green-50 text-green-600',
    price: '₹999/month',
    features: ['10,000+ Network Hospitals', 'No Room Rent Capping', 'Day Care Cover', 'Annual Health Check'],
    link: '/browse',
    type: 'health',
  },
  {
    icon: <Car className="w-8 h-8" />,
    title: 'Vehicle Insurance',
    subtitle: 'Drive worry-free every day',
    color: 'from-orange-500 to-orange-700',
    lightColor: 'bg-orange-50 text-orange-600',
    price: '₹299/month',
    features: ['Zero Depreciation', 'Roadside Assistance', 'Engine Protect', 'NCB Protection'],
    link: '/browse',
    type: 'vehicle',
  },
];

const steps = [
  { number: '01', title: 'Choose Your Plan', desc: 'Browse and compare insurance plans tailored to your needs and budget.' },
  { number: '02', title: 'Get Instant Quote', desc: 'Use our premium calculator to get an accurate, personalized quote in seconds.' },
  { number: '03', title: 'Complete KYC', desc: 'Upload your documents digitally — Aadhaar, PAN, and photo ID.' },
  { number: '04', title: 'Stay Protected', desc: 'Receive your policy certificate instantly and enjoy complete peace of mind.' },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-blue-100 text-sm font-medium">Trusted by 50,000+ customers across India</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Protect What <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-yellow-300">
                Matters Most
              </span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Comprehensive insurance solutions for life, health, and vehicle. 
              Get covered in minutes with transparent pricing and hassle-free claims.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/browse"
                className="bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-8 rounded-xl flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
              >
                Explore Plans <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/calculator"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 backdrop-blur-sm"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 20C1200 60 800 0 440 40C240 60 80 20 0 20L0 60Z" fill="#f9fafb" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-3">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl font-extrabold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Insurance for Every Need
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              From protecting your life to your health and vehicle, we have plans designed for every stage of life.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insuranceTypes.map((type, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                <div className={`bg-gradient-to-r ${type.color} p-8 text-white`}>
                  <div className="bg-white/20 rounded-2xl w-16 h-16 flex items-center justify-center mb-4">
                    {type.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{type.title}</h3>
                  <p className="text-white/80 mt-1">{type.subtitle}</p>
                  <div className="mt-4">
                    <span className="text-2xl font-bold">Starting {type.price}</span>
                  </div>
                </div>
                <div className="bg-white p-6">
                  <ul className="space-y-2 mb-6">
                    {type.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/browse?type=${type.type}`}
                    className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r ${type.color} hover:opacity-90 transition-opacity`}
                  >
                    Get Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-500">Get insured in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-xl font-extrabold rounded-2xl mb-4 shadow-lg shadow-blue-200">
                  {step.number}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] right-0 h-0.5 bg-blue-200" />
                )}
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-500">Real stories from real customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-5">"{t.review}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.location} · {t.policy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 animate-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Secure Your Future?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join 50,000+ customers who trust PolicySure for their insurance needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/browse" className="bg-white text-blue-700 hover:bg-blue-50 font-bold py-4 px-8 rounded-xl flex items-center gap-2 transition-all hover:scale-105 shadow-lg">
              Explore All Plans <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:18001234567" className="border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl flex items-center gap-2 transition-all">
              <Phone className="w-5 h-5" /> Talk to Expert
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
