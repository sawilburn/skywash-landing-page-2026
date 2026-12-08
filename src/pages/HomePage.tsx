import { useState, useEffect, useMemo } from 'react';
import { Shield, Zap, Target, Clock, DollarSign, Leaf, Building2, Home, BookOpen, MapPin, Phone, Mail, Play, Sparkles, ArrowRight, Check, X, Timer, Sun, Droplets, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SupabaseImage } from '../components/SupabaseImage';
import { PartnersAndMemberships } from '../components/PartnersAndMemberships';
import { getSiteImage, SiteImage } from '../lib/siteImages';

const OFFER_DEADLINE = new Date('2026-12-31T23:59:59').getTime();

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return useMemo(() => {
    const diff = Math.max(0, target - now);
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
      expired: diff === 0,
    };
  }, [target, now]);
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white/15 backdrop-blur-sm rounded-xl w-16 sm:w-20 py-3 px-2 border border-white/20 shadow-lg">
        <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums text-center">
          {String(value).padStart(2, '0')}
        </div>
      </div>
      <span className="mt-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-yellow-200">
        {label}
      </span>
    </div>
  );
}

export function HomePage() {
  const [aboutImage, setAboutImage] = useState<SiteImage | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const countdown = useCountdown(OFFER_DEADLINE);

  useEffect(() => {
    getSiteImage('about').then((img) => {
      console.log('About image loaded:', img);
      setAboutImage(img);
    });
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-[#1a3c75] to-slate-800 text-white pt-20">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="block mb-10 mx-auto max-w-4xl rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-green-800 via-red-700 to-green-800 px-8 py-6 sm:px-12 sm:py-8 text-white text-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_60%)]"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Timer size={26} className="text-yellow-300 animate-pulse" />
                  <span className="text-sm font-bold uppercase tracking-widest text-yellow-200">December Special — Time Is Running Out</span>
                  <Timer size={26} className="text-yellow-300 animate-pulse" />
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2 leading-tight">
                  Book Interior &amp; Exterior Window Cleaning, Get 50% Off Your 2nd Cleaning
                </h2>
                <p className="text-lg sm:text-xl font-semibold text-red-50 mb-5">
                  Book interior and exterior window cleaning this December and get 50% off your second cleaning. Your second visit must be used within 6 months.
                </p>

                {countdown.expired ? (
                  <p className="text-2xl font-extrabold text-yellow-300">This offer has ended — check back soon for our next special!</p>
                ) : (
                  <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5">
                    <CountdownUnit value={countdown.days} label="Days" />
                    <span className="text-3xl sm:text-4xl font-extrabold text-white/40 -mt-5">:</span>
                    <CountdownUnit value={countdown.hours} label="Hours" />
                    <span className="text-3xl sm:text-4xl font-extrabold text-white/40 -mt-5">:</span>
                    <CountdownUnit value={countdown.minutes} label="Min" />
                    <span className="text-3xl sm:text-4xl font-extrabold text-white/40 -mt-5">:</span>
                    <CountdownUnit value={countdown.seconds} label="Sec" />
                  </div>
                )}

                <p className="text-sm sm:text-base font-medium text-red-50 mb-3">
                  Book in December to receive 50% off your second cleaning — must be used within 6 months
                </p>
                <Link
                  to="/residential"
                  state={{ scrollTo: 'residential-form' }}
                  className="inline-flex items-center gap-2 bg-white text-red-700 px-6 py-2.5 rounded-full text-base font-bold shadow-lg hover:bg-yellow-50 hover:text-red-800 transition-colors"
                >
                  Book Window Cleaning &amp; Save 50%
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-cyan-300 text-sm font-semibold mb-6">
              Unmanned Aerial Systems Technology
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Exterior Pressure Washing, Expert Roof Washing, Professional Window Cleaning
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
              Safer. Smarter. Faster.
              <br />
              <br />
              Skywash Innovations brings safe, high-tech exterior cleaning to Northern Virginia's Fairfax and Loudoun counties. We specialize in drone soft washing for roofs, siding, and windows, eliminating the risk of ladders for both residential and commercial properties.
            </p>

            <div className="mb-8">
              <button
                onClick={() => setShowVideo(!showVideo)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 text-white font-bold text-lg rounded-lg hover:bg-cyan-600 transition-all shadow-xl"
              >
                <Play className="w-6 h-6" />
                {showVideo ? 'Hide Video' : 'See In Action'}
              </button>
            </div>

            {showVideo && (
              <div className="mb-12 bg-black rounded-lg overflow-hidden shadow-2xl max-w-4xl mx-auto">
                <video
                  controls
                  autoPlay
                  className="w-full"
                  src="https://lvsyooxctvdydwbnwvou.supabase.co/storage/v1/object/public/Videos/drone_720p.mp4"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a
                href="tel:+17037550865"
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#1a3c75] rounded-lg font-bold text-lg hover:bg-slate-100 transition-all shadow-xl"
              >
                <Phone size={24} />
                <span>Call for Instant Quote</span>
              </a>
              <Link
                to="/commercial"
                className="px-8 py-4 bg-cyan-500 text-white rounded-lg font-bold text-lg hover:bg-cyan-600 transition-all shadow-xl"
              >
                Commercial Services
              </Link>
              <Link
                to="/residential"
                className="px-8 py-4 bg-cyan-500 text-white rounded-lg font-bold text-lg hover:bg-cyan-600 transition-all shadow-xl"
              >
                Residential Services
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
                <div className="text-sm text-slate-300">Ground-Safe</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">3x</div>
                <div className="text-sm text-slate-300">Faster</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">0</div>
                <div className="text-sm text-slate-300">Ladder Accidents</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Why Drone Technology?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Traditional cleaning methods put workers at risk and damage property. Our UAS technology transforms the industry.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mb-6">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Risk Mitigation</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span>No ladders - zero fall risk</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span>No boots on roofs - protect your property</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span>Operators stay safely on the ground</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✓</span>
                  <span>Reduced liability for property owners</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mb-6">
                <Zap className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Efficiency Optimization</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2 mt-1">✓</span>
                  <span>3x faster than traditional methods</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2 mt-1">✓</span>
                  <span>Access hard-to-reach areas effortlessly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2 mt-1">✓</span>
                  <span>Minimal setup and breakdown time</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2 mt-1">✓</span>
                  <span>Reduced business downtime</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-2xl border-2 border-emerald-100 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <Leaf className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Environmentally Friendly</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="text-emerald-500 mr-2 mt-1">✓</span>
                  <span>Eco-conscious cleaning solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-500 mr-2 mt-1">✓</span>
                  <span>EPA compliant processes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-500 mr-2 mt-1">✓</span>
                  <span>Water-efficient technology</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-500 mr-2 mt-1">✓</span>
                  <span>Clean Water Act compliant</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center rounded-full bg-cyan-100 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1a3c75]">
              The Skywash Difference
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
              See what sets us apart
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We combine commercial-grade expertise, safer technology, and service guarantees that traditional cleaning methods cannot match.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-[minmax(260px,1.4fr)_minmax(160px,1fr)_minmax(160px,1fr)_minmax(190px,1.1fr)] items-end border-b border-slate-200 bg-white">
                <div className="p-6 md:p-8">
                  <span className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">At a glance</span>
                </div>
                <div className="p-6 text-center text-lg font-bold leading-tight text-slate-800">Handymen<br />&amp; Freelancers</div>
                <div className="p-6 text-center text-lg font-bold leading-tight text-slate-800">Pressure<br />Washers</div>
                <div className="bg-[#1a3c75] p-6 text-center text-white">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl font-extrabold tracking-tight text-[#1a3c75] shadow-lg">SW</div>
                  <div className="text-lg font-extrabold leading-tight">Skywash<br />Innovations</div>
                </div>
              </div>

              {[
                { feature: 'Fully Licensed & Insured', pressure: true },
                { feature: 'Soft Washing Specialists', pressure: true },
                { feature: 'Commercial Grade Equipment', pressure: false },
                { feature: '6 Month House Washing Warranty', pressure: false },
                { feature: 'Commercial Cleaning Expertise', pressure: false },
                { feature: 'No Damage Guarantee', pressure: false },
                { feature: 'W2, 3rd Party Background Checked Employees', pressure: false },
                { feature: 'OSHA Certified Technicians', pressure: false },
                { feature: '100% Satisfaction Guaranteed', pressure: false },
              ].map(({ feature, pressure }) => (
                <div key={feature} className="grid grid-cols-[minmax(260px,1.4fr)_minmax(160px,1fr)_minmax(160px,1fr)_minmax(190px,1.1fr)] border-b border-slate-200 last:border-b-0">
                  <div className="flex items-center bg-slate-100 px-6 py-5 md:px-8">
                    <span className="font-semibold text-slate-800">{feature}</span>
                  </div>
                  <div className="flex items-center justify-center px-6 py-5 text-slate-400"><X size={28} strokeWidth={1.5} /></div>
                  <div className={`flex items-center justify-center px-6 py-5 ${pressure ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {pressure ? <Check size={28} strokeWidth={2.5} /> : <X size={28} strokeWidth={1.5} />}
                  </div>
                  <div className="flex items-center justify-center bg-[#1a3c75] px-6 py-5 text-cyan-300"><Check size={32} strokeWidth={3} /></div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-center text-sm text-slate-500">Scroll horizontally on smaller screens to compare every column.</p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#1a3c75] to-[#2a5a95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Security & Compliance
            </h2>
            <p className="text-xl text-slate-200">
              Fully certified and authorized to operate in regulated airspace
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <Shield className="mx-auto mb-3 text-cyan-400" size={32} />
              <h3 className="font-bold mb-2">SFRA Authorized</h3>
              <p className="text-sm text-slate-200">Special Flight Rules Area certified</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <Shield className="mx-auto mb-3 text-cyan-400" size={32} />
              <h3 className="font-bold mb-2">FRZ Cleared</h3>
              <p className="text-sm text-slate-200">Flight Restricted Zone approved</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <Shield className="mx-auto mb-3 text-cyan-400" size={32} />
              <h3 className="font-bold mb-2">Class B Airspace</h3>
              <p className="text-sm text-slate-200">Authorized for controlled airspace</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <Shield className="mx-auto mb-3 text-cyan-400" size={32} />
              <h3 className="font-bold mb-2">Background Checked</h3>
              <p className="text-sm text-slate-200">Fully vetted operators</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="tel:+17037550865"
              className="inline-flex items-center px-8 py-4 bg-cyan-500 text-white rounded-lg font-bold text-lg hover:bg-cyan-600 transition-all shadow-xl"
            >
              <Phone className="mr-2" size={20} />
              Click to Call for Quote
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Our Services
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Link
              to="/commercial"
              className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-[#1a3c75]"
            >
              <div className="w-20 h-20 bg-[#1a3c75] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Commercial</h3>
              <p className="text-lg text-slate-600 mb-6">
                Enterprise-grade solutions for data centers, warehouses, high-rises, and industrial facilities.
              </p>
              <span className="text-[#1a3c75] font-semibold group-hover:underline">
                Learn More →
              </span>
            </Link>

            <Link
              to="/residential"
              className="group bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-cyan-500"
            >
              <div className="w-20 h-20 bg-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Home className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Residential</h3>
              <p className="text-lg text-slate-600 mb-6">
                Premium soft wash cleaning for roofs, siding, gutters, and hardscapes. Safe for your family and pets.
              </p>
              <span className="text-cyan-600 font-semibold group-hover:underline">
                Learn More →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Self-Service Booking */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-[#1a3c75] to-slate-800 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-cyan-300 text-sm font-semibold mb-5">
              <CalendarCheck size={16} />
              Self-Service Booking
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your Service, Pay &amp; Schedule
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Book and pay for your cleaning online in minutes. Flat-rate pricing, no surprise fees, secure checkout.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Link
              to="/solar-self-service"
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sun className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Residential Solar Panel Cleaning</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Restore up to 35% lost efficiency with panel-safe soft wash cleaning. Flat-rate pricing for homes in Western Loudoun County.
              </p>
              <span className="inline-flex items-center gap-2 text-amber-400 font-semibold group-hover:gap-3 transition-all">
                Book &amp; Pay Online
                <ArrowRight size={18} />
              </span>
            </Link>

            <Link
              to="/window-self-service"
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Droplets className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Exterior Window Cleaning</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Professional exterior window cleaning using purified water and squeegee technique for a streak-free finish. Flat-rate pricing.
              </p>
              <span className="inline-flex items-center gap-2 text-cyan-300 font-semibold group-hover:gap-3 transition-all">
                Book &amp; Pay Online
                <ArrowRight size={18} />
              </span>
            </Link>
          </div>

          <p className="text-center text-sm text-slate-400 mt-8">
            Both services are flat-rate for qualified homes in Western Loudoun County, VA. We verify eligibility before scheduling.
          </p>
        </div>
      </section>

      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                About Skywash Innovations
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                We're pioneering the future of exterior cleaning with cutting-edge drone technology. Based in Purcellville, Virginia, we serve both commercial and residential clients across the region with a commitment to safety, quality, and innovation.
              </p>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Our team combines expertise in aviation, cleaning technology, and customer service to deliver results that exceed expectations while keeping everyone safe on the ground.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Shield className="text-[#1a3c75]" size={24} />
                  <span className="text-slate-700">Part 107 Certified & Fully Insured</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Leaf className="text-green-600" size={24} />
                  <span className="text-slate-700">Eco-Friendly & EPA Compliant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="text-[#1a3c75]" size={24} />
                  <span className="text-slate-700">Locally Owned & Operated</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-200 rounded-2xl shadow-2xl overflow-hidden min-h-[400px] flex items-center justify-center">
              {aboutImage ? (
                <SupabaseImage
                  key={aboutImage.storage_path}
                  path={aboutImage.storage_path}
                  alt={aboutImage.alt_text}
                  className="w-full h-full object-cover"
                  fallback="Drone Cleaning Technology"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full">
                  <span className="text-slate-400">Drone Cleaning Technology</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="service-areas" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <MapPin className="text-blue-900" size={40} />
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                Proudly Serving Loudoun & Fairfax Counties
              </h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From our headquarters in Purcellville, Skywash Innovations brings aviation-grade exterior cleaning to Northern Virginia.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Featured Locations</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link
                  to="/locations/ashburn"
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center group border-2 border-transparent hover:border-blue-900"
                >
                  <MapPin className="text-blue-900 mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors text-lg">
                    Ashburn
                  </h4>
                </Link>

                <Link
                  to="/locations/greatfalls"
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center group border-2 border-transparent hover:border-blue-900"
                >
                  <MapPin className="text-blue-900 mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors text-lg">
                    Great Falls
                  </h4>
                </Link>

                <Link
                  to="/locations/reston"
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center group border-2 border-transparent hover:border-blue-900"
                >
                  <MapPin className="text-blue-900 mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors text-lg">
                    Reston
                  </h4>
                </Link>

                <Link
                  to="/locations/leesburg"
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center group border-2 border-transparent hover:border-blue-900"
                >
                  <MapPin className="text-blue-900 mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors text-lg">
                    Leesburg
                  </h4>
                </Link>

                <Link
                  to="/locations/middleburg"
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center group border-2 border-transparent hover:border-blue-900"
                >
                  <MapPin className="text-blue-900 mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors text-lg">
                    Middleburg
                  </h4>
                </Link>

                <Link
                  to="/locations/purcellville"
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center group border-2 border-transparent hover:border-blue-900"
                >
                  <MapPin className="text-blue-900 mx-auto mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-600 transition-colors text-lg">
                    Purcellville
                  </h4>
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Other Service Areas</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Sterling</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Chantilly</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Centreville</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Herndon</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">South Riding</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Aldie</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Hamilton</p>
                </div>

                <div className="bg-white/70 p-4 rounded-lg shadow-sm text-center border border-slate-200">
                  <MapPin className="text-slate-500 mx-auto mb-1" size={18} />
                  <p className="font-medium text-slate-700 text-sm">Lovettsville</p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-600 text-lg">
                Don't see your area? We serve all of Northern Virginia.{' '}
                <a href="tel:+17037550865" className="text-blue-900 font-semibold hover:text-blue-600 transition-colors">
                  Contact us
                </a>{' '}
                to discuss your project.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="resources" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Resources
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Learn more about drone cleaning technology and industry best practices
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link to="/blogs" className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-all block">
              <BookOpen className="text-[#1a3c75] mb-4" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Blog & Insights</h3>
              <p className="text-slate-600 mb-4">
                Industry news, technology updates, and cleaning tips from our experts.
              </p>
              <span className="text-[#1a3c75] font-semibold hover:underline">
                Read Articles →
              </span>
            </Link>

            <Link to="/safety" className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-all block">
              <Shield className="text-[#1a3c75] mb-4" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Safety Standards</h3>
              <p className="text-slate-600 mb-4">
                Learn about our commitment to safety, compliance, and environmental responsibility.
              </p>
              <span className="text-[#1a3c75] font-semibold hover:underline">
                Learn More →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <PartnersAndMemberships />

      <section id="contact" className="py-24 bg-gradient-to-br from-[#1a3c75] to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience the Future?
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Get in touch for a free consultation and see how drone technology can transform your property maintenance.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <a
              href="tel:+17037550865"
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all cursor-pointer flex flex-col items-center justify-center"
            >
              <Phone className="text-cyan-400 mb-3" size={32} />
              <h3 className="font-bold mb-1 text-sm">Click to Call</h3>
              <p className="text-slate-300 text-xs">Instant phone consultation</p>
            </a>
            <a
              href="mailto:info@skywashinnovations.com"
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all cursor-pointer flex flex-col items-center justify-center"
            >
              <Mail className="text-cyan-400 mb-3" size={32} />
              <h3 className="font-bold mb-1 text-sm">Email Skywash Team</h3>
              <p className="text-slate-300 text-xs">info@skywashinnovations.com</p>
            </a>
            <Link
              to="/residential"
              state={{ scrollTo: 'residential-form' }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all flex flex-col items-center justify-center"
            >
              <Home className="text-cyan-400 mb-3" size={32} />
              <h3 className="font-bold mb-1 text-sm">Residential Quote</h3>
              <p className="text-slate-300 text-xs">Get a free estimate</p>
            </Link>
            <Link
              to="/commercial"
              state={{ scrollTo: 'commercial-form' }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all flex flex-col items-center justify-center"
            >
              <Building2 className="text-cyan-400 mb-3" size={32} />
              <h3 className="font-bold mb-1 text-sm">Commercial Quote</h3>
              <p className="text-slate-300 text-xs">Get a free estimate</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
