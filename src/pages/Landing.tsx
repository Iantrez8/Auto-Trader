import { Link } from "react-router-dom";
import { LineChart, Sun, Moon, Sparkles, Shield, Activity, DollarSign, Globe, Headphones, Zap, Percent, ShieldCheck, LayoutTemplate, UserPlus, CreditCard, TrendingUp, Smartphone, Star } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#080B12] text-white selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto border-b border-gray-800/50">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <LineChart className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">TagOption</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition-colors">
            <Sun className="w-5 h-5" />
          </button>
          <Link to="/login" className="text-sm font-medium hover:text-white transition-colors px-2">
            Log in
          </Link>
          <Link 
            to="/signup" 
            className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition-all"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-8 border border-blue-500/20">
          <Sparkles className="w-4 h-4" />
          Over 1 million traders and counting
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Trading Made Easy, <span className="text-blue-500">Trade Smart</span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10">
          Trade 100+ assets worldwide with lightning execution and up to 95% returns. Start with as little as $10.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link to="/signup" className="flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all group">
            Get Started — It's Free
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <Link to="/trade" className="flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-medium transition-all">
            <span className="mr-2">▷</span> Try Demo
          </Link>
        </div>

        {/* Feature Tickers */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
              <Zap className="w-3 h-3" />
            </div>
            &lt;1s execution
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
              <Percent className="w-3 h-3" />
            </div>
            Up to 95% payout
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
              <ShieldCheck className="w-3 h-3" />
            </div>
            Bank-level security
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
              <LayoutTemplate className="w-3 h-3" />
            </div>
            Zero fees
          </div>
        </div>
      </main>

      {/* Chart Preview Section */}
      <div className="max-w-5xl mx-auto px-6 -mt-10 mb-20 relative z-10 hidden sm:block">
        <div className="bg-[#0B0E14] border border-gray-800 rounded-3xl p-4 shadow-2xl relative overflow-hidden">
          {/* Mock Header */}
          <div className="flex items-center justify-between mb-6 px-4 pt-2">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center text-white font-bold text-xs">
                 B
               </div>
               <div>
                 <div className="flex items-center gap-2">
                   <h3 className="font-bold text-white">BTC/USD</h3>
                   <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Live</span>
                 </div>
                 <p className="text-xs text-gray-400">Bitcoin / US Dollar</p>
               </div>
             </div>
             
             <div className="text-right">
                <div className="text-2xl font-mono font-bold text-emerald-400">$64,235.12</div>
                <div className="text-emerald-500 text-xs font-medium">+0.13%</div>
             </div>
          </div>

          {/* Mock Chart Area */}
          <div className="h-[300px] w-full rounded-xl bg-gradient-to-b from-[#111622] to-transparent border border-gray-800/50 relative">
             <svg viewBox="0 0 1000 300" className="w-full h-full preserve-aspect-ratio-none" preserveAspectRatio="none">
               <defs>
                 <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                   <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                 </linearGradient>
               </defs>
               
               {/* Grid lines */}
               <path d="M0 75 H1000 M0 150 H1000 M0 225 H1000" stroke="#1f2937" strokeWidth="1" strokeDasharray="4 4" />
               <path d="M250 0 V300 M500 0 V300 M750 0 V300" stroke="#1f2937" strokeWidth="1" strokeDasharray="4 4" />
               
               {/* Mock data line */}
               <path d="M0 250 L50 240 L100 260 L150 200 L200 210 L250 180 L300 190 L350 150 L400 170 L450 140 L500 150 L550 120 L600 130 L650 90 L700 110 L750 60 L800 80 L850 50 L900 70 L950 40 L1000 30" 
                     fill="none" stroke="#10b981" strokeWidth="3" />
               <path d="M0 250 L50 240 L100 260 L150 200 L200 210 L250 180 L300 190 L350 150 L400 170 L450 140 L500 150 L550 120 L600 130 L650 90 L700 110 L750 60 L800 80 L850 50 L900 70 L950 40 L1000 30 V300 H0 Z" 
                     fill="url(#chartGlow)" />
                     
               {/* Mock current price dot */}
               <circle cx="1000" cy="30" r="5" fill="#10b981" className="animate-pulse" />
             </svg>
          </div>
          
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B0E14] to-transparent pointer-events-none"></div>
        </div>
      </div>

      {/* Live Market Ticker */}
      <div className="w-full overflow-hidden bg-[#0B0E14] border-y border-gray-800/80 py-3 flex items-center">
        <div className="flex gap-8 px-6 animate-[pulse_4s_ease-in-out_infinite] whitespace-nowrap overflow-x-auto no-scrollbar mask-image-fade">
          {[
            { sym: "BTC", name: "Bitcoin", price: "$64,235.12", change: "+2.34%", isUp: true, iconBg: "bg-orange-500" },
            { sym: "ETH", name: "Ethereum", price: "$3,482.05", change: "+1.87%", isUp: true, iconBg: "bg-blue-500" },
            { sym: "SOL", name: "Solana", price: "$145.20", change: "+5.67%", isUp: true, iconBg: "bg-purple-500" },
            { sym: "GBP", name: "GBP/USD", price: "1.2654", change: "-0.08%", isUp: false, iconBg: "bg-red-500" },
            { sym: "AAPL", name: "Apple Inc.", price: "$178.32", change: "-0.45%", isUp: false, iconBg: "bg-gray-400" },
            { sym: "XAU", name: "Gold", price: "$2,024.10", change: "+0.89%", isUp: true, iconBg: "bg-yellow-500" },
          ].map((asset, i) => (
             <div key={i} className="flex items-center gap-3 text-sm font-medium">
               <div className={`w-5 h-5 rounded-sm flex items-center justify-center text-[10px] text-white font-bold ${asset.iconBg}`}>
                 {asset.sym[0]}
               </div>
               <span className="text-gray-300">{asset.sym}</span>
               <span className="text-white">{asset.price}</span>
               <span className={asset.isUp ? "text-emerald-500" : "text-red-500"}>
                 {asset.change}
               </span>
             </div>
          ))}
        </div>
      </div>

      {/* Three Steps Section */}
      <section className="py-24 bg-[#080B12] relative overflow-hidden" id="how-it-works">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="text-blue-500 text-sm font-bold tracking-wider uppercase mb-3 text-center">GET STARTED</div>
            <h2 className="text-3xl md:text-5xl font-bold text-center">Three steps to your first trade</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting lines for desktop */}
            <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-blue-600/0 via-blue-600/50 to-blue-600/0"></div>
            
            {[
              { num: "1", icon: <UserPlus className="w-5 h-5 text-blue-400" />, title: "Sign Up", desc: "Create your free account in 30 seconds. No documents needed to start." },
              { num: "2", icon: <CreditCard className="w-5 h-5 text-blue-400" />, title: "Deposit", desc: "Fund with M-Pesa, crypto, or cards. Start from just $10." },
              { num: "3", icon: <TrendingUp className="w-5 h-5 text-blue-400" />, title: "Trade & Earn", desc: "Choose an asset, predict the direction, and earn up to 95% profit." }
            ].map((step, i) => (
              <div key={i} className="bg-[#111622] border border-gray-800/80 rounded-2xl p-8 text-center hover:border-blue-500/30 transition-all group relative mt-6 md:mt-0">
                <div className="w-14 h-14 bg-[#1A2235] border border-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 group-hover:scale-110 transition-transform">
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-blue-600 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-blue-600/40">
                    {step.num}
                  </div>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="bg-[#0A0D16] py-24 border-t border-gray-800/50" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-blue-500 text-sm font-bold tracking-wider uppercase mb-3">Platform</div>
            <h2 className="text-3xl md:text-5xl font-bold">Built for serious traders</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Cards matching the screenshot */}
            <div className="bg-[#111622] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-10 h-10 bg-orange-500/10 text-orange-400 rounded-lg flex items-center justify-center mb-6">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-3">Blazing Fast</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Trades execute in under 1 second. Zero lag, zero requotes.</p>
            </div>

            <div className="bg-[#111622] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-3">Fully Secured</h3>
              <p className="text-gray-400 text-sm leading-relaxed">256-bit SSL encryption and segregated client accounts.</p>
            </div>

            <div className="bg-[#111622] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-lg flex items-center justify-center mb-6">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-3">100+ Markets</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Forex, crypto, stocks, indices, commodities — all in one place.</p>
            </div>

            <div className="bg-[#111622] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-10 h-10 bg-red-500/10 text-red-400 rounded-lg flex items-center justify-center mb-6">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-3">No Hidden Fees</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Zero fees on deposits and withdrawals. What you see is what you get.</p>
            </div>

            <div className="bg-[#111622] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 rounded-lg flex items-center justify-center mb-6">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-3">Trade Anywhere</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Responsive web app works perfectly on any device, any screen.</p>
            </div>

            <div className="bg-[#111622] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-10 h-10 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center mb-6">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-3">24/7 Support</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Real human support around the clock via live chat and email.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-[#080B12] py-24 border-t border-gray-800/50" id="reviews">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-blue-500 text-sm font-bold tracking-wider uppercase mb-3 text-center">Reviews</div>
            <h2 className="text-3xl md:text-5xl font-bold text-center">Loved by traders worldwide</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Michael R.", role: "Day Trader", quote: "The execution speed is phenomenal. I switched from another platform and my win rate improved just because I'm not getting requoted anymore.", avatar: "M" },
              { name: "Sarah K.", role: "Crypto Enthusiast", quote: "I love the clean interface. It doesn't overwhelm you with useless indicators. Just exactly what you need to make quick decisions.", avatar: "S" },
              { name: "David T.", role: "Beginner", quote: "The demo account helped me so much! I practiced for a week before depositing $50, and their fast withdrawals are exactly as advertised.", avatar: "D" }
            ].map((review, i) => (
              <div key={i} className="bg-[#111622] p-8 rounded-2xl border border-gray-800/80 mt-6 md:mt-0">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                  ))}
                </div>
                <p className="text-gray-300 mb-8 italic">"{review.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center font-bold text-lg">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{review.name}</h4>
                    <span className="text-xs text-gray-500">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0D16] py-12 border-t border-gray-800/50 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
              <LineChart className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold tracking-tight">TagOption</span>
          </div>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} TagOption. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
