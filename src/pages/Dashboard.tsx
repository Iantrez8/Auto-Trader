import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LineChart, LayoutDashboard, PlusCircle, ArrowDownCircle, Clock, MessageSquare, Settings, Bell, User, Sun, X, Smartphone, CreditCard as CardIcon, Bitcoin, ArrowLeft, Lock, ShieldCheck, LogOut, Mail, Menu, Volume2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isAccountSettingsOpen, setIsAccountSettingsOpen] = useState(false);
  const [accountSettingsTab, setAccountSettingsTab] = useState<"profile" | "password" | "2fa" | "verify">("profile");
  const [accountType, setAccountType] = useState<"Demo" | "Real">("Demo");
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [depositStep, setDepositStep] = useState<"method" | "mpesa" | "card" | "usdt">("method");
  const [depositAmount, setDepositAmount] = useState("");
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [withdrawStep, setWithdrawStep] = useState<"method" | "mpesa" | "usdt" | "card">("method");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [historyTab, setHistoryTab] = useState<"deposits" | "withdrawals">("deposits");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  
  const [demoBalance, setDemoBalance] = useState(10000.00);
  const [realBalance, setRealBalance] = useState(0.00);
  const [tradeType, setTradeType] = useState<"even_odd" | "match_differ" | "over_under">("even_odd");
  const [stakeAmount, setStakeAmount] = useState<number>(10);
  const [selectedDigit, setSelectedDigit] = useState<number>(5);

  const [chartData, setChartData] = useState<{ time: number; value: number; digit?: number }[]>([]);
  const [currentPrice, setCurrentPrice] = useState<number>(0);
  const [priceChange, setPriceChange] = useState<"up" | "down" | "none">("none");
  const [chartSymbol, setChartSymbol] = useState<string>("1HZ10V");
  const [isSymbolSelectorOpen, setIsSymbolSelectorOpen] = useState(false);

  useEffect(() => {
    const ws = new WebSocket('wss://ws.binaryws.com/websockets/v3?app_id=1089');
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        ticks_history: chartSymbol,
        end: 'latest',
        count: 60,
        style: 'ticks'
      }));
      ws.send(JSON.stringify({
        ticks: chartSymbol,
        subscribe: 1
      }));
    };

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.msg_type === 'history') {
        const prices = data.history.prices;
        const times = data.history.times;
        const historyData = prices.map((price: number, index: number) => ({
          time: times[index] * 1000,
          value: price,
          digit: parseInt(price.toFixed(3).replace('.', '').slice(-1))
        }));
        setChartData(historyData);
        if (prices.length > 0) {
          setCurrentPrice(prices[prices.length - 1]);
        }
      } else if (data.msg_type === 'tick') {
        const tick = data.tick;
        const quote = parseFloat(tick.quote);
        const quoteStr = tick.quote.toString();
        const digitStr = quoteStr.includes('.') ? quoteStr.replace('.', '') : quoteStr;
        const digit = parseInt(digitStr.slice(-1));

        setCurrentPrice(prev => {
          if (prev > 0) {
            setPriceChange(quote > prev ? "up" : quote < prev ? "down" : "none");
          }
          return quote;
        });
        setChartData(prev => {
          const newData = [...prev, { time: tick.epoch * 1000, value: quote, digit }];
          if (newData.length > 100) newData.shift();
          return newData;
        });
      }
    };

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ forget_all: 'ticks' }));
      }
      ws.close();
    };
  }, [chartSymbol]);

  const currentLastDigit = chartData.length > 0 ? chartData[chartData.length - 1].digit : null;
  
  const digitStats = Array.from({ length: 10 }, (_, i) => ({ id: i, count: 0, pct: 0, isMin: false, isMax: false }));
  const totalDigits = chartData.filter(d => d.digit !== undefined).length;
  
  if (totalDigits > 0) {
    chartData.forEach(d => {
      if (d.digit !== undefined && d.digit >= 0 && d.digit <= 9) {
        digitStats[d.digit].count++;
      }
    });

    let minPct = 101;
    let maxPct = -1;
    digitStats.forEach(s => {
      s.pct = (s.count / totalDigits) * 100;
      if (s.pct < minPct) minPct = s.pct;
      if (s.pct > maxPct) maxPct = s.pct;
    });

    digitStats.forEach(s => {
      s.isMin = s.pct === minPct && totalDigits > 10;
      s.isMax = s.pct === maxPct && totalDigits > 10;
    });
  }

  const closeDeposit = () => {
    setIsDepositOpen(false);
    setDepositStep("method");
    setDepositAmount("");
  };

  const closeWithdraw = () => {
    setIsWithdrawOpen(false);
    setWithdrawStep("method");
    setWithdrawAmount("");
  };

  const toggleHistory = () => {
    setIsHistoryOpen(!isHistoryOpen);
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const handleTrade = (action: string) => {
    if (accountType === "Demo") {
      if (demoBalance >= stakeAmount) {
        setDemoBalance(prev => prev - stakeAmount);
      } else {
        alert("Insufficient demo balance");
      }
    } else {
      if (realBalance >= stakeAmount) {
        setRealBalance(prev => prev - stakeAmount);
      } else {
        alert("Insufficient real balance");
      }
    }
  };

  const currentBalance = accountType === "Demo" ? demoBalance : realBalance;

  return (
    <div className="min-h-screen bg-[#080B12] text-white flex flex-col font-sans">
      
      {/* Top Header */}
      <header className="h-14 lg:h-16 border-b border-gray-800/60 flex items-center justify-between px-3 lg:px-4 bg-[#0B0E14]">
        {/* Left header */}
        <div className="flex items-center gap-3 lg:gap-6 h-full">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gray-400 hover:text-white p-1"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2">
             <div className="w-7 h-7 lg:w-8 lg:h-8 rounded md:rounded-lg bg-[#ff444f] flex items-center justify-center">
               <span className="text-white font-bold text-sm lg:text-base leading-none">T</span>
             </div>
             <span className="font-bold text-lg tracking-tight hidden sm:block">TagOption</span>
          </Link>
          
          <div className="h-full hidden lg:flex items-center border-l border-gray-800/60 pl-6 gap-6">
            <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <LayoutDashboard className="w-4 h-4" /> Trader's Hub
            </button>
            <button onClick={() => setIsDepositOpen(true)} className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <PlusCircle className="w-4 h-4" /> Deposit
            </button>
            <button onClick={() => setIsWithdrawOpen(true)} className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <ArrowDownCircle className="w-4 h-4" /> Withdraw
            </button>
            <button onClick={toggleHistory} className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <Clock className="w-4 h-4" /> History
            </button>
            <button onClick={toggleChat} className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <MessageSquare className="w-4 h-4" /> Chat
            </button>
          </div>
        </div>

        {/* Right header */}
        <div className="flex items-center gap-2 lg:gap-4">
          <div className="flex items-center bg-[#111622] rounded-full px-2 py-1 lg:p-1 lg:pl-4 border border-gray-800 h-8 lg:h-auto">
            <select 
              className="bg-transparent text-xs lg:text-sm focus:outline-none appearance-none font-bold cursor-pointer text-white"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value as "Demo" | "Real")}
            >
              <option value="Demo" className="bg-[#111622]">D ${demoBalance.toFixed(2)}</option>
              <option value="Real" className="bg-[#111622] text-[#ff444f]">R ${realBalance.toFixed(2)}</option>
            </select>
            <svg className="w-3 h-3 text-gray-400 lg:hidden ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            <button onClick={() => setIsDepositOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] lg:text-sm font-bold lg:font-medium px-3 lg:px-4 py-1.5 rounded-full transition-colors hidden sm:block md:hidden lg:block lg:ml-2">
              Deposit
            </button>
          </div>
          
          <button onClick={() => setIsDepositOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors h-8 flex items-center sm:hidden">
            Deposit
          </button>

          <button className="text-gray-400 hover:text-white p-1">
            <Volume2 className="w-5 h-5 hidden sm:block" />
          </button>

          <button className="text-gray-400 hover:text-white p-1">
            <Bell className="w-5 h-5" />
          </button>
          <div className="relative hidden lg:block">
            <button 
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white"
            >
              <User className="w-4 h-4" />
            </button>
            
            {isProfileMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-[#111622] rounded-xl shadow-2xl border border-gray-800/80 overflow-hidden z-50">
                <div className="p-4 border-b border-gray-800/80">
                  <p className="font-bold text-sm text-white uppercase tracking-wider">JENNIFER D'AMORE</p>
                  <p className="text-xs text-gray-500 truncate">mw***24@gmail.com</p>
                </div>
                <div className="p-2 space-y-1">
                  <button onClick={() => { setIsAccountSettingsOpen(true); setIsProfileMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                    <User className="w-4 h-4 text-gray-500" /> Edit Profile
                  </button>
                  <button onClick={() => { setIsAccountSettingsOpen(true); setIsProfileMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                    <Lock className="w-4 h-4 text-gray-500" /> Change Password
                  </button>
                  <button onClick={() => { setIsAccountSettingsOpen(true); setIsProfileMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                    <Smartphone className="w-4 h-4 text-gray-500" /> Two-Factor Auth
                  </button>
                  <button onClick={() => { setIsAccountSettingsOpen(true); setIsProfileMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                    <ShieldCheck className="w-4 h-4 text-gray-500" /> Verify Identity
                  </button>
                </div>
                <div className="p-2 border-t border-gray-800/80">
                  <button onClick={() => { navigate("/login"); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden relative pb-[56px] lg:pb-0">
        <div className="flex flex-col lg:flex-row flex-1 overflow-y-auto lg:overflow-hidden w-full">
        
        {/* Mobile Trade Type Selection */}
        <div className="lg:hidden p-3 bg-[#0B0E14] border-b border-gray-800/60 sticky top-0 z-30">
          <div className="bg-[#1C212E] p-1 rounded-lg flex items-center text-xs border border-gray-800/80">
            <button 
              onClick={() => setTradeType("match_differ")}
              className={`flex-1 py-1.5 rounded-md transition-colors flex items-center justify-center ${tradeType === "match_differ" ? "bg-blue-600 text-white font-medium shadow-sm" : "text-gray-400 hover:bg-white/5"}`}
            >
              <svg className="w-3 h-3 mr-1.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
              Matches/Differs
            </button>
            <button 
              onClick={() => setTradeType("even_odd")}
              className={`flex-1 py-1.5 rounded-md transition-colors flex items-center justify-center ${tradeType === "even_odd" ? "bg-blue-600 text-white font-medium shadow-sm" : "text-gray-400 hover:bg-white/5"}`}
            >
              <svg className="w-3 h-3 mr-1.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
              Even/Odd
            </button>
            <button 
              onClick={() => setTradeType("over_under")}
              className={`flex-1 py-1.5 rounded-md transition-colors flex items-center justify-center ${tradeType === "over_under" ? "bg-blue-600 text-white font-medium shadow-sm" : "text-gray-400 hover:bg-white/5"}`}
            >
              <svg className="w-3 h-3 mr-1.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
              Over/Under
            </button>
          </div>
        </div>

        {/* Left Sidebar (Positions) */}
        <aside className="w-64 border-r border-gray-800/60 bg-[#0B0E14] flex-col hidden lg:flex shrink-0">
          <div className="flex items-center border-b border-gray-800/60 p-1">
            <button className="flex-1 text-sm text-blue-500 font-medium py-2 border-b-2 border-blue-500">Open (0)</button>
            <button className="flex-1 text-sm text-gray-400 hover:text-gray-200 py-2">Closed (0)</button>
            <button className="flex-1 text-sm text-gray-400 hover:text-gray-200 py-2">Transactions</button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-sm p-4 text-center">
            <div className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center mb-4 border-dashed">
              <span className="w-2 h-2 rounded-full bg-gray-600"></span>
            </div>
            <p className="text-white font-medium mb-1">No open positions</p>
            <p className="text-gray-500 text-xs text-center px-4">Your active trades will appear here</p>
          </div>
        </aside>

        {/* Center Canvas (Chart placeholder) */}
        <main className="flex-1 lg:flex-auto flex flex-col relative bg-[#111622] min-h-[350px] lg:min-h-0 shrink-0 lg:shrink">
          <div className="absolute top-4 left-4 z-20 flex gap-2">
            <div className="relative">
              <div 
                className="bg-[#1C212E] hover:bg-[#252a36] transition-colors border border-gray-700/80 rounded-xl flex items-center shadow-2xl cursor-pointer py-2 pl-3 pr-4"
                onClick={() => setIsSymbolSelectorOpen(!isSymbolSelectorOpen)}
              >
                <div className="w-8 h-8 rounded-lg bg-[#252a36] border border-gray-700/50 flex items-center justify-center mr-3">
                  <LineChart className="w-4 h-4 text-teal-500" />
                </div>
                <div className="flex flex-col flex-1 min-w-[120px] sm:min-w-[140px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs sm:text-[15px]">
                      {
                        (() => {
                          const label = [
                            { value: "R_10", label: "Volatility 10 Index" },
                            { value: "R_25", label: "Volatility 25 Index" },
                            { value: "R_50", label: "Volatility 50 Index" },
                            { value: "R_75", label: "Volatility 75 Index" },
                            { value: "R_100", label: "Volatility 100 Index" },
                            { value: "1HZ10V", label: "Volatility 10 (1s) Index" },
                            { value: "1HZ25V", label: "Volatility 25 (1s) Index" },
                            { value: "1HZ50V", label: "Volatility 50 (1s) Index" },
                            { value: "1HZ75V", label: "Volatility 75 (1s) Index" },
                            { value: "1HZ100V", label: "Volatility 100 (1s) Index" }
                          ].find(s => s.value === chartSymbol)?.label || "Select Chart";
                          return label.replace("Volatility", "Vol").replace(" Index", "");
                        })()
                      }
                    </span>
                    <svg className={`w-3 h-3 sm:w-4 sm:h-4 text-gray-500 transition-transform ${isSymbolSelectorOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-white font-bold text-sm leading-none">{currentPrice > 0 ? currentPrice.toFixed(2) : '---'}</span>
                    <span className={`text-[11px] font-medium leading-none ${priceChange === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
                      {currentPrice > 0 && chartData.length > 0 ? (() => {
                        const openPrice = chartData[0].value;
                        const diff = currentPrice - openPrice;
                        const pct = (diff / openPrice) * 100;
                        return `${diff > 0 ? '+' : ''}${pct.toFixed(2)}%`;
                      })() : '---'}
                    </span>
                  </div>
                </div>
              </div>

              {isSymbolSelectorOpen && (
                <div className="absolute top-full left-0 mt-2 w-[280px] bg-[#1C212E] border border-gray-700/80 rounded-xl shadow-2xl overflow-hidden py-1 z-50">
                  <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                    {[
                      { value: "1HZ10V", label: "Volatility 10 (1s) Index" },
                      { value: "R_10", label: "Volatility 10 Index" },
                      { value: "1HZ15V", label: "Volatility 15 (1s) Index" },
                      { value: "1HZ25V", label: "Volatility 25 (1s) Index" },
                      { value: "R_25", label: "Volatility 25 Index" },
                      { value: "1HZ30V", label: "Volatility 30 (1s) Index" },
                      { value: "1HZ50V", label: "Volatility 50 (1s) Index" },
                      { value: "R_50", label: "Volatility 50 Index" },
                      { value: "1HZ75V", label: "Volatility 75 (1s) Index" },
                      { value: "R_75", label: "Volatility 75 Index" },
                      { value: "1HZ90V", label: "Volatility 90 (1s) Index" },
                      { value: "1HZ100V", label: "Volatility 100 (1s) Index" },
                      { value: "R_100", label: "Volatility 100 Index" },
                    ].map((symbol) => (
                      <button
                        key={symbol.value}
                        className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${chartSymbol === symbol.value ? 'bg-[#252a36]' : 'hover:bg-[#252a36]'}`}
                        onClick={() => {
                          setChartData([]);
                          setCurrentPrice(0);
                          setChartSymbol(symbol.value);
                          setIsSymbolSelectorOpen(false);
                        }}
                      >
                         <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${chartSymbol === symbol.value ? 'bg-teal-500/20 text-teal-400' : 'bg-gray-800 text-gray-500'}`}>
                           <LineChart className="w-4 h-4" />
                         </div>
                         <span className={`font-medium flex-1 ${chartSymbol === symbol.value ? 'text-teal-400' : 'text-gray-300'}`}>
                           {symbol.label}
                         </span>
                         {chartSymbol === symbol.value && (
                           <div className="w-2 h-2 rounded-full bg-teal-500 shrink-0 shadow-[0_0_8px_rgba(20,184,166,0.6)]"></div>
                         )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="absolute top-4 right-4 z-20">
            <button className="bg-[#1C212E] hover:bg-[#252a36] transition-colors border border-gray-700/80 rounded-lg text-xs font-bold text-gray-400 hover:text-white px-3 py-2 shadow-xl">
              100%
            </button>
          </div>

          <div className="absolute bottom-[30px] left-4 z-20 flex flex-col rounded-xl overflow-hidden border border-gray-700/80 shadow-xl bg-[#1C212E]">
            <button className="p-2 hover:bg-[#252a36] transition-colors text-gray-400 hover:text-white border-b border-gray-700/80">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
            <button className="p-2 hover:bg-[#252a36] transition-colors text-gray-400 hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
          </div>

          {/* Bottom Digits Stats Overlay */}
          <div className="hidden lg:flex absolute bottom-[30px] left-1/2 -translate-x-1/2 z-10 items-end gap-3 pointer-events-none w-full max-w-[500px] justify-center px-1">
            {digitStats.map(stat => {
              const isCurrent = currentLastDigit === stat.id;
              const radius = 20;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (stat.pct / 100) * circumference;
              const color = stat.isMax ? '#2dd4bf' : stat.isMin ? '#ef4444' : '#4b5563';
              
              return (
                <div key={stat.id} className="flex flex-col items-center relative gap-1 flex-1 max-w-[44px]">
                  <div className={`relative w-[44px] h-[44px] flex items-center justify-center rounded-full bg-[#1F2735] shadow-xl pointer-events-auto transition-transform ${isCurrent ? 'scale-110' : 'scale-100'}`}>
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 44 44">
                      <circle cx="22" cy="22" r="20" stroke="#2d3748" strokeWidth="3" fill="transparent" />
                      <circle 
                        cx="22" 
                        cy="22" 
                        r="20" 
                        stroke={color} 
                        strokeWidth="3" 
                        fill="transparent" 
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="flex flex-col items-center justify-center relative z-10">
                      <span className="text-white font-bold text-sm leading-none">{stat.id}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-medium leading-none ${stat.isMax ? 'text-teal-400' : stat.isMin ? 'text-red-500' : 'text-gray-400'}`}>
                    {totalDigits > 0 ? stat.pct.toFixed(1) : '0.0'}%
                  </span>
                  
                  {/* Current Digit Indicator */}
                  {isCurrent && (
                    <div className="absolute -bottom-2 flex justify-center w-full">
                      <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-orange-500"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex-1 flex items-center justify-center text-gray-600 p-0 relative pb-4">
             <ResponsiveContainer width="100%" height="85%">
               <AreaChart data={chartData} margin={{ top: 20, right: 80, left: 0, bottom: 20 }}>
                 <defs>
                   <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#ffffff" stopOpacity={0}/>
                     <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#1f2937" strokeOpacity={0.5} />
                 <XAxis 
                   dataKey="time" 
                   axisLine={false}
                   tickLine={false}
                   tick={{ fill: '#718096', fontSize: 11 }}
                   tickFormatter={(time) => {
                     const d = new Date(time);
                     return `${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
                   }}
                   minTickGap={30}
                 />
                 <YAxis 
                   domain={['dataMin - 0.5', 'dataMax + 0.5']} 
                   orientation="right"
                   axisLine={false}
                   tickLine={false}
                   tick={{ fill: '#718096', fontSize: 11 }}
                   tickFormatter={(val) => val.toFixed(2)}
                 />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#1A2235', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff' }}
                   itemStyle={{ color: '#3b82f6' }}
                   labelStyle={{ display: 'none' }}
                   formatter={(val: number) => [`${val.toFixed(2)}`, 'Price']}
                   isAnimationActive={false}
                 />
                 {chartData.length > 0 && (
                   <ReferenceLine 
                     y={currentPrice} 
                     stroke="#4b5563" 
                     strokeDasharray="3 3"
                     label={(props: any) => {
                       const { viewBox } = props;
                       if (!viewBox) return null;
                       const x = viewBox.x + viewBox.width;
                       const y = viewBox.y;
                       return (
                         <g transform={`translate(${x},${y})`}>
                            <circle cx={-4} cy={0} r={4} fill="#ffffff" />
                            <rect x={2} y={-14} width={74} height={28} fill="#111827" stroke="#374151" strokeWidth={1} rx={6} />
                            <text x={39} y={5} fill="#ffffff" fontSize={13} fontWeight="bold" textAnchor="middle">
                              {currentPrice.toFixed(2)}
                            </text>
                         </g>
                       );
                     }}
                   />
                 )}
                 <Area 
                   type="monotone" 
                   dataKey="value" 
                   stroke="#ffffff" 
                   strokeWidth={1.5} 
                   fillOpacity={1} 
                   fill="url(#colorValue)" 
                   isAnimationActive={false}
                 />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </main>

        {/* Right Sidebar (Controls) */}
        <aside className="w-full lg:w-[320px] shrink-0 border-t lg:border-t-0 lg:border-l border-gray-800/60 bg-[#0B0E14] flex flex-col p-3 lg:p-4 overflow-visible lg:overflow-y-auto z-10 sticky bottom-0">
          {/* Trade Type Selection - Desktop Only */}
          <div className="hidden lg:flex bg-[#1C212E] p-1 rounded-lg items-center text-xs mb-6 border border-gray-800/80">
            <button 
              onClick={() => setTradeType("even_odd")}
              className={`flex-1 py-1.5 rounded-md transition-colors flex items-center justify-center ${tradeType === "even_odd" ? "bg-blue-600 text-white font-medium shadow-sm" : "text-gray-400 hover:bg-white/5"}`}
            >
              <svg className="w-3 h-3 mr-1.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
              Even/Odd
            </button>
            <button 
              onClick={() => setTradeType("match_differ")}
              className={`flex-1 py-1.5 rounded-md transition-colors flex items-center justify-center ${tradeType === "match_differ" ? "bg-blue-600 text-white font-medium shadow-sm" : "text-gray-400 hover:bg-white/5"}`}
            >
              <svg className="w-3 h-3 mr-1.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
              Matches/Differs
            </button>
            <button 
              onClick={() => setTradeType("over_under")}
              className={`flex-1 py-1.5 rounded-md transition-colors flex items-center justify-center ${tradeType === "over_under" ? "bg-blue-600 text-white font-medium shadow-sm" : "text-gray-400 hover:bg-white/5"}`}
            >
              <svg className="w-3 h-3 mr-1.5 shrink-0 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
              Over/Under
            </button>
          </div>
          
          {/* Digits Stats - Mobile Only */}
          <div className="lg:hidden flex items-end gap-[3px] mb-4 w-full justify-center">
            {digitStats.map(stat => {
              const isCurrent = currentLastDigit === stat.id;
              const radius = 20;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (stat.pct / 100) * circumference;
              const color = stat.isMax ? '#2dd4bf' : stat.isMin ? '#ef4444' : '#4b5563';
              
              return (
                <div key={stat.id} className="flex flex-col items-center relative gap-[3px] flex-1 max-w-[34px]">
                  <div className={`relative w-[34px] h-[34px] flex items-center justify-center rounded-full bg-[#1F2735] shadow-xl pointer-events-auto transition-transform ${isCurrent ? 'scale-110' : 'scale-100'}`}>
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 44 44">
                      <circle cx="22" cy="22" r="20" stroke="#2d3748" strokeWidth="3" fill="transparent" />
                      <circle 
                        cx="22" 
                        cy="22" 
                        r="20" 
                        stroke={color} 
                        strokeWidth="3" 
                        fill="transparent" 
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="flex flex-col items-center justify-center relative z-10">
                      <span className="text-white font-bold text-xs leading-none">{stat.id}</span>
                    </div>
                  </div>
                  <span className={`text-[8px] font-medium leading-none ${stat.isMax ? 'text-teal-400' : stat.isMin ? 'text-red-500' : 'text-gray-400'}`}>
                    {totalDigits > 0 ? stat.pct.toFixed(1) : '0.0'}%
                  </span>
                  
                  {/* Current Digit Indicator */}
                  {isCurrent && (
                    <div className="absolute -bottom-1.5 flex justify-center w-full">
                      <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-orange-500"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Stake & Payout */}
          <div className="mb-4">
            <div className="flex items-center h-[52px] bg-[#1C212E] border border-gray-800/80 rounded-xl mb-2 overflow-hidden">
              <button 
                onClick={() => setStakeAmount(Math.max(1, stakeAmount - 1))}
                className="w-12 h-full hover:bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
              <div className="flex-1 h-full bg-[#0B0E14] flex flex-col items-center justify-center px-2 relative">
                <span className="text-[9px] text-blue-500 font-bold uppercase tracking-widest absolute top-1 z-10 w-full text-center">Stake</span>
                <div className="w-full h-full flex items-center justify-center relative mt-2">
                   <span className="text-blue-500 font-bold text-sm absolute left-2 lg:left-4">$</span>
                   <input 
                     type="number" 
                     value={stakeAmount}
                     onChange={(e) => setStakeAmount(Number(e.target.value))}
                     className="w-full bg-transparent h-full text-center text-lg lg:text-xl font-bold text-white focus:outline-none" 
                   />
                </div>
              </div>
              <button 
                onClick={() => setStakeAmount(stakeAmount + 1)}
                 className="w-12 h-full hover:bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors shrink-0"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
            <div className="flex gap-1.5">
              {[1, 5, 10, 25, 50, 100].map(amt => (
                <button 
                  key={amt} 
                  onClick={() => setStakeAmount(amt)}
                  className={`flex-1 py-1.5 text-[11px] rounded transition-colors ${stakeAmount === amt ? 'bg-blue-600 text-white font-bold' : 'bg-[#1C212E] text-gray-400 border border-gray-800 hover:text-gray-200'}`}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>

          {/* Target Profit / Stop Loss / Multiplier */}
          <div className="flex gap-2 mb-6">
            <div className="flex-1 bg-[#1C212E] border border-gray-800/50 rounded-xl p-3 relative hover:border-emerald-500/30 transition-colors group cursor-pointer">
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-500 font-bold tracking-wider uppercase mb-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                Target Profit
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600 text-xs">$</span>
                <span className="text-white font-bold text-lg leading-none">200</span>
              </div>
            </div>
            
            <div className="flex-1 bg-[#1C212E] border border-gray-800/50 rounded-xl p-3 relative hover:border-red-500/30 transition-colors group cursor-pointer">
              <div className="flex items-center gap-1.5 text-[10px] text-red-500 font-bold tracking-wider uppercase mb-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                Stop Loss
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600 text-xs">$</span>
                <span className="text-white font-bold text-lg leading-none">999</span>
              </div>
            </div>

            <div className="flex-1 bg-[#1C212E] border border-gray-800/50 rounded-xl p-3 relative hover:border-yellow-500/30 transition-colors group cursor-pointer">
              <div className="flex items-center gap-1.5 text-[10px] text-yellow-500 font-bold tracking-wider uppercase mb-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                Multiplier
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600 text-xs">x</span>
                <span className="text-white font-bold text-lg leading-none">2</span>
              </div>
            </div>
          </div>

          {(tradeType === "match_differ" || tradeType === "over_under") && (
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 tracking-wider mb-3 uppercase">
                <span>Select Digit</span>
                <span className="text-blue-500 text-sm">{selectedDigit}</span>
              </div>
              <div className="flex justify-between">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                  <button 
                    key={num}
                    onClick={() => setSelectedDigit(num)}
                    className={`w-7 h-8 rounded text-sm font-bold flex items-center justify-center transition-all ${selectedDigit === num ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]' : 'bg-[#1C212E] text-gray-400 hover:text-white'}`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          )}

           {/* Call to Actions */}
           <div className="mt-8 flex gap-3">
             {tradeType === "even_odd" && (
                <>
                 <button onClick={() => handleTrade("Even")} className="flex-1 bg-emerald-500 hover:bg-emerald-600 rounded-xl p-3 flex flex-col justify-between transition-colors min-h-[64px]">
                   <span className="font-bold text-white text-left">Even</span>
                   <div className="text-right">
                     <span className="font-bold text-white/90 text-xs">${(stakeAmount * 1.952).toFixed(2)} Payout</span>
                   </div>
                 </button>
                 <button onClick={() => handleTrade("Odd")} className="flex-1 bg-[#ff444f] hover:bg-[#ff3333] rounded-xl p-3 flex flex-col justify-between transition-colors min-h-[64px]">
                   <span className="font-bold text-white text-left">Odd</span>
                   <div className="text-right">
                     <span className="font-bold text-white/90 text-xs">${(stakeAmount * 1.952).toFixed(2)} Payout</span>
                   </div>
                 </button>
                </>
             )}
             
             {tradeType === "match_differ" && (
                <>
                 <button onClick={() => handleTrade("Match")} className="flex-1 bg-emerald-500 hover:bg-emerald-600 rounded-xl p-3 flex flex-col justify-between transition-colors min-h-[64px]">
                   <span className="font-bold text-white text-left">Match</span>
                   <div className="text-right">
                     <span className="font-bold text-white/90 text-xs">${(stakeAmount * 9).toFixed(2)} Payout</span>
                   </div>
                 </button>
                 <button onClick={() => handleTrade("Differ")} className="flex-1 bg-[#ff444f] hover:bg-[#ff3333] rounded-xl p-3 flex flex-col justify-between transition-colors min-h-[64px]">
                   <span className="font-bold text-white text-left">Differ</span>
                   <div className="text-right">
                     <span className="font-bold text-white/90 text-xs">${(stakeAmount * 1.09).toFixed(2)} Payout</span>
                   </div>
                 </button>
                </>
             )}

             {tradeType === "over_under" && (
                <>
                 <button onClick={() => handleTrade("Over")} className="flex-1 bg-emerald-500 hover:bg-emerald-600 rounded-xl p-3 flex flex-col justify-between transition-colors min-h-[64px]">
                   <span className="font-bold text-white text-left">Over</span>
                   <div className="text-right">
                     <span className="font-bold text-white/90 text-xs">${(stakeAmount * (10/(9-selectedDigit))).toFixed(2)} Payout</span>
                   </div>
                 </button>
                 <button onClick={() => handleTrade("Under")} className="flex-1 bg-[#ff444f] hover:bg-[#ff3333] rounded-xl p-3 flex flex-col justify-between transition-colors min-h-[64px]">
                   <span className="font-bold text-white text-left">Under</span>
                   <div className="text-right">
                     <span className="font-bold text-white/90 text-xs">${(stakeAmount * (10/selectedDigit)).toFixed(2)} Payout</span>
                   </div>
                 </button>
                </>
             )}
           </div>
        </aside>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden absolute bottom-0 left-0 right-0 h-[56px] flex border-t border-gray-800/80 bg-[#0B0E14] z-50">
          <button className="flex-1 h-full flex flex-col items-center justify-center gap-[2px] text-blue-500">
            <LineChart className="w-5 h-5 mx-auto" />
            <span className="text-[10px] font-bold block text-center">Trade</span>
          </button>
          <button className="flex-1 h-full flex flex-col items-center justify-center gap-[2px] text-gray-500 hover:text-gray-300">
            <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
            <span className="text-[10px] font-bold block text-center">Positions</span>
          </button>
        </div>
      </div>

      {/* Deposit Modal */}
      {isDepositOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111622] w-full max-w-md rounded-2xl shadow-2xl border border-gray-800/80 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800/80">
              <div className="flex items-center gap-3">
                {depositStep === "mpesa" && (
                  <button onClick={() => setDepositStep("method")} className="text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}
                <div>
                  <h3 className="font-bold text-lg">Deposit Funds</h3>
                  <p className="text-sm text-gray-400">{depositStep === "method" ? "Choose payment method" : "Amount (USD)"}</p>
                </div>
              </div>
              <button onClick={closeDeposit} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {depositStep === "method" ? (
                <div className="space-y-3">
                  <button onClick={() => setDepositStep("mpesa")} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-800 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold">M-Pesa</p>
                        <p className="text-xs text-gray-400">Instant mobile money</p>
                      </div>
                    </div>
                    <span className="text-gray-600 group-hover:text-blue-400">→</span>
                  </button>
                  
                  <button onClick={() => setDepositStep("card")} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-800 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                        <CardIcon className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold">Credit/Debit Card</p>
                        <p className="text-xs text-gray-400">Visa, Mastercard</p>
                      </div>
                    </div>
                    <span className="text-gray-600 group-hover:text-indigo-400">→</span>
                  </button>
                  
                  <button onClick={() => setDepositStep("usdt")} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-800 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center">
                        <Bitcoin className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold">USDT (TRC20)</p>
                        <p className="text-xs text-gray-400">Cryptocurrency</p>
                      </div>
                    </div>
                    <span className="text-gray-600 group-hover:text-orange-400">→</span>
                  </button>
                </div>
              ) : depositStep === "mpesa" ? (
                <div className="space-y-6">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input 
                      type="number" 
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="0.00" 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 pl-8 pr-4 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {['1', '10', '25', '50', '100', '250'].map(amt => (
                      <button 
                        key={amt} 
                        onClick={() => setDepositAmount(amt)}
                        className={`flex-1 py-2 text-sm rounded-lg border ${depositAmount === amt ? 'bg-blue-600/20 border-blue-500 text-blue-400' : 'bg-[#0B0E14] border-gray-800 text-gray-400 hover:bg-gray-800'}`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <label className="text-sm text-gray-400 mb-2 block">Phone Number</label>
                    <input 
                      type="text" 
                      defaultValue="254743883119"
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                    <p className="text-xs text-gray-500 mt-2">You can edit this number until your first deposit is verified.</p>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors">
                    Deposit via M-Pesa ${depositAmount || "0"}
                  </button>
                </div>
              ) : depositStep === "card" ? (
                <div className="space-y-6">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input 
                      type="number" 
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="0.00" 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 pl-8 pr-4 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {['10', '50', '100', '250', '500', '1000'].map(amt => (
                      <button 
                        key={amt} 
                        onClick={() => setDepositAmount(amt)}
                        className={`flex-1 py-2 text-sm rounded-lg border ${depositAmount === amt ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-[#0B0E14] border-gray-800 text-gray-400 hover:bg-gray-800'}`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <label className="text-sm text-gray-400 mb-2 block">Card Details</label>
                    <div className="bg-[#0B0E14] border border-gray-800 rounded-xl p-4 flex flex-col gap-4">
                      <input 
                        type="text" 
                        placeholder="Card Number"
                        className="w-full bg-transparent text-white placeholder-gray-600 focus:outline-none"
                      />
                      <div className="flex gap-4">
                        <input 
                          type="text" 
                          placeholder="MM/YY"
                          className="w-full bg-transparent text-white placeholder-gray-600 focus:outline-none"
                        />
                        <input 
                          type="text" 
                          placeholder="CVC"
                          className="w-full bg-transparent text-white placeholder-gray-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors">
                    Deposit via Card ${depositAmount || "0"}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                    <input 
                      type="number" 
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="0.00" 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 pl-8 pr-4 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {['50', '100', '250', '500', '1000', '5000'].map(amt => (
                      <button 
                        key={amt} 
                        onClick={() => setDepositAmount(amt)}
                        className={`flex-1 py-2 text-sm rounded-lg border ${depositAmount === amt ? 'bg-orange-600/20 border-orange-500 text-orange-400' : 'bg-[#0B0E14] border-gray-800 text-gray-400 hover:bg-gray-800'}`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <label className="text-sm text-gray-400 mb-2 block">USDT (TRC20) Deposit Address</label>
                    <div className="bg-[#0B0E14] border border-gray-800 rounded-xl p-4 flex flex-col items-center justify-center gap-4">
                      <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center p-2">
                        {/* Placeholder for QR Code */}
                        <div className="w-full h-full border-4 border-black border-dashed flex items-center justify-center text-xs text-black font-bold text-center">
                          QR Code Placeholder
                        </div>
                      </div>
                      <div className="w-full flex items-center gap-2 bg-[#111622] border border-gray-700 rounded-lg p-2">
                        <span className="text-xs text-gray-300 truncate w-full">T9yD14Nj9j7xAB4dbGeiX9h8unkKzXyZ</span>
                        <button className="text-orange-400 hover:text-orange-300 text-xs font-bold px-2 py-1 bg-orange-500/10 rounded">Copy</button>
                      </div>
                      <p className="text-xs text-orange-400/80 text-center">Send only USDT to this TRC20 address. Sending any other currency will result in permanent loss.</p>
                    </div>
                  </div>

                  <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-colors">
                    I have sent the funds
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Withdraw Modal */}
      {isWithdrawOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111622] w-full max-w-md rounded-2xl shadow-2xl border border-gray-800/80 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-800/80">
              <div className="flex items-center gap-3">
                {withdrawStep !== "method" && (
                  <button onClick={() => setWithdrawStep("method")} className="text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}
                <div>
                  <h3 className="font-bold text-lg">Withdraw Funds</h3>
                  <p className="text-sm text-gray-400">Balance: $0.00</p>
                </div>
              </div>
              <button onClick={closeWithdraw} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {withdrawStep === "method" ? (
                <div className="space-y-3">
                  <button onClick={() => setWithdrawStep("mpesa")} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-800 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold">M-Pesa</p>
                        <p className="text-xs text-gray-400">Withdraw to mobile money</p>
                      </div>
                    </div>
                    <span className="text-gray-600 group-hover:text-blue-400">→</span>
                  </button>
                  
                  <button onClick={() => setWithdrawStep("card")} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-800 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                        <CardIcon className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold">Credit/Debit Card</p>
                        <p className="text-xs text-gray-400">Withdraw to card</p>
                      </div>
                    </div>
                    <span className="text-gray-600 group-hover:text-indigo-400">→</span>
                  </button>
                  
                  <button onClick={() => setWithdrawStep("usdt")} className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-800 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center">
                        <Bitcoin className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold">USDT (TRC20)</p>
                        <p className="text-xs text-gray-400">Withdraw to crypto wallet</p>
                      </div>
                    </div>
                    <span className="text-gray-600 group-hover:text-orange-400">→</span>
                  </button>
                </div>
              ) : withdrawStep === "mpesa" ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Amount (USD)</label>
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00" 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 px-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                    <p className="text-xs text-gray-500">Min: $1 • Max: $1,900</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">M-Pesa</label>
                    <p className="text-sm text-gray-300">Withdrawals will be sent to your registered number: 2547***119</p>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors">
                    Withdraw via M-Pesa
                  </button>
                </div>
              ) : withdrawStep === "card" ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Amount (USD)</label>
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00" 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 px-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                    <p className="text-xs text-gray-500">Min: $10 • Max: $5,000</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Saved Cards</label>
                    <div className="p-4 rounded-xl border border-gray-800 bg-[#0B0E14] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-white flex items-center justify-center p-1">
                          <div className="w-full flex items-center justify-center font-bold text-black text-xs">VISA</div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">•••• •••• •••• 4242</p>
                          <p className="text-xs text-gray-500">Expires 12/25</p>
                        </div>
                      </div>
                      <div className="w-4 h-4 rounded-full border-2 border-indigo-500 bg-indigo-500/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors">
                    Withdraw to Card
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Amount (USD)</label>
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00" 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 px-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                    />
                    <p className="text-xs text-gray-500">Min: $10 • Max: $10,000</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">TRC20 Wallet Address</label>
                    <input 
                      type="text" 
                      placeholder="T..." 
                      className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-4 px-4 text-white font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                    />
                    <p className="text-xs text-orange-500/80 mt-1">Please ensure this is a valid TRC20 address</p>
                  </div>

                  <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-colors">
                    Withdraw USDT
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* History Modal */}
      {isHistoryOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111622] w-full max-w-lg rounded-2xl shadow-2xl border border-gray-800/80 overflow-hidden min-h-[400px] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-800/80">
              <h3 className="font-bold text-lg">Transaction History</h3>
              <button onClick={() => setIsHistoryOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex border-b border-gray-800/80">
              <button 
                onClick={() => setHistoryTab("deposits")}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${historyTab === 'deposits' ? 'border-blue-500 text-blue-500' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
              >
                Deposits
              </button>
              <button 
                onClick={() => setHistoryTab("withdrawals")}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${historyTab === 'withdrawals' ? 'border-blue-500 text-blue-500' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
              >
                Withdrawals
              </button>
            </div>

            <div className="flex-1 p-6 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <p>No {historyTab} yet</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Widget */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-[#111622] rounded-2xl shadow-2xl border border-gray-800/80 overflow-hidden flex flex-col h-[500px] z-50">
          <div className="bg-blue-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Live Support</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-xs text-blue-100">Online now</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-blue-200 hover:text-white">
                {/* Expand icon placeholder */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
              </button>
              <button onClick={() => setIsChatOpen(false)} className="text-blue-200 hover:text-white">
                 <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 bg-[#080B12] p-4 flex flex-col justify-center items-center text-center overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-[#1A2235] flex items-center justify-center mb-4">
               <MessageSquare className="w-8 h-8 text-blue-500" />
            </div>
            <h4 className="font-bold text-white mb-2">Welcome to Support!</h4>
            <p className="text-sm text-gray-400 px-4">Send us a message and we'll get back to you as soon as possible.</p>
          </div>

          <div className="p-4 border-t border-gray-800/80 bg-[#111622] flex items-center gap-3">
            <button className="text-gray-400 hover:text-white">
               {/* Attachment icon */}
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </button>
            <input 
              type="text" 
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Type a message..." 
              className="flex-1 bg-[#0B0E14] border border-gray-800 rounded-xl py-2 px-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>
      )}

      {/* Account Settings Overlay */}
      {isAccountSettingsOpen && (
        <div className="fixed inset-0 bg-[#080B12] z-50 flex flex-col">
          {/* Header */}
          <header className="h-16 border-b border-gray-800/60 flex items-center justify-between px-4 sm:px-6 bg-[#0B0E14]">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsAccountSettingsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-white">
                <Settings className="w-5 h-5 text-emerald-500" />
                <span className="font-bold text-lg hidden sm:block">Account Settings</span>
              </div>
            </div>
          </header>
          
          <div className="flex-1 flex flex-col md:flex-row max-w-6xl w-full mx-auto p-4 sm:p-6 md:p-10 gap-6 md:gap-10 overflow-y-auto">
            {/* Sidebar */}
            <div className="w-full md:w-64 flex-shrink-0 space-y-1 overflow-x-auto md:overflow-visible flex flex-row md:flex-col pb-4 md:pb-0">
              <button 
                onClick={() => setAccountSettingsTab("profile")}
                className={`flex-1 md:w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-colors ${accountSettingsTab === 'profile' ? 'bg-[#111622] border border-emerald-500/30 text-emerald-400 font-medium' : 'text-gray-400 hover:bg-[#111622] hover:text-white'}`}>
                <User className="w-5 h-5" /> Profile
              </button>
              <button 
                onClick={() => setAccountSettingsTab("password")}
                className={`flex-1 md:w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-colors ${accountSettingsTab === 'password' ? 'bg-[#111622] border border-emerald-500/30 text-emerald-400 font-medium' : 'text-gray-400 hover:bg-[#111622] hover:text-white'}`}>
                <Lock className="w-5 h-5" /> Password
              </button>
              <button 
                onClick={() => setAccountSettingsTab("2fa")}
                className={`flex-1 md:w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-colors ${accountSettingsTab === '2fa' ? 'bg-[#111622] border border-emerald-500/30 text-emerald-400 font-medium' : 'text-gray-400 hover:bg-[#111622] hover:text-white'}`}>
                <Smartphone className="w-5 h-5 hidden sm:block" /> Two-Factor Auth
              </button>
              <button 
                onClick={() => setAccountSettingsTab("verify")}
                className={`flex-1 md:w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-xl whitespace-nowrap transition-colors ${accountSettingsTab === 'verify' ? 'bg-[#111622] border border-emerald-500/30 text-emerald-400 font-medium' : 'text-gray-400 hover:bg-[#111622] hover:text-white'}`}>
                <ShieldCheck className="w-5 h-5 hidden sm:block" /> Verify Identity
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <div className="bg-[#111622] rounded-2xl border border-gray-800 p-6 md:p-8 shadow-xl">
                {accountSettingsTab === "profile" && (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-emerald-500 text-white text-2xl font-bold flex items-center justify-center shadow-lg shadow-emerald-500/20 flex-shrink-0">
                        J
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">Profile Settings</h2>
                        <p className="text-sm text-gray-400">Update your personal information</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6 max-w-md">
                      <div>
                        <label className="text-xs text-gray-400 mb-2 block font-medium">Display Name</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-500" />
                          </div>
                          <input 
                            type="text" 
                            defaultValue="JENNIFER D'AMORE"
                            className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-medium"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-xs text-gray-400 mb-2 block font-medium">Email Address</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-500" />
                          </div>
                          <input 
                            type="email" 
                            defaultValue="mwanikimina24@gmail.com"
                            readOnly
                            className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-gray-500 cursor-not-allowed font-medium"
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Email cannot be changed. Contact support for assistance.</p>
                      </div>
                      
                      <button onClick={() => setIsAccountSettingsOpen(false)} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors mt-8 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                        Save Changes
                      </button>
                    </div>
                  </>
                )}

                {accountSettingsTab === "password" && (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gray-800 border border-gray-700 text-white flex items-center justify-center flex-shrink-0">
                        <Lock className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">Password</h2>
                        <p className="text-sm text-gray-400">Update your password</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6 max-w-md">
                      <div>
                        <label className="text-xs text-gray-400 mb-2 block font-medium">Current Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-500" />
                          </div>
                          <input 
                            type="password" 
                            placeholder="••••••••"
                            className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-2 block font-medium">New Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-500" />
                          </div>
                          <input 
                            type="password" 
                            placeholder="••••••••"
                            className="w-full bg-[#0B0E14] border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-medium"
                          />
                        </div>
                      </div>
                      
                      <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors mt-8 shadow-lg shadow-emerald-500/20">
                        Update Password
                      </button>
                    </div>
                  </>
                )}

                {accountSettingsTab === "2fa" && (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gray-800 border border-gray-700 text-white flex items-center justify-center flex-shrink-0">
                        <Smartphone className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">Two-Factor Authentication</h2>
                        <p className="text-sm text-gray-400">Add an extra layer of security</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6 max-w-md">
                      <div className="p-4 rounded-xl border border-gray-800 bg-[#0B0E14]">
                        <p className="text-sm text-gray-300 mb-4">2FA is currently <span className="text-red-500 font-bold">Disabled</span></p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                          Enable 2FA
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {accountSettingsTab === "verify" && (
                  <>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gray-800 border border-gray-700 text-white flex items-center justify-center flex-shrink-0">
                        <ShieldCheck className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">Identity Verification</h2>
                        <p className="text-sm text-gray-400">Verify your identity to unlock all features</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6 max-w-md">
                      <div className="p-4 rounded-xl border border-gray-800 bg-[#0B0E14]">
                        <p className="text-sm text-gray-300 mb-4">Verification status: <span className="text-emerald-500 font-bold">Verified</span></p>
                        <p className="text-xs text-gray-500">Your documents have been approved. You have full access to all features.</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Mobile Sidebar Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex lg:hidden">
          <div className="w-[85%] max-w-[320px] bg-[#111622] h-full flex flex-col pt-4 overflow-y-auto transform origin-left animate-in slide-in-from-left duration-200 shadow-2xl relative">
            <div className="flex items-center justify-between px-4 pb-4 border-b border-gray-800/60">
              <div className="flex items-center gap-2 text-white">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 hover:bg-white/10 rounded">
                  <X className="w-5 h-5" />
                </button>
                <span className="font-bold text-lg">Menu</span>
              </div>
              <div className="text-white font-bold text-sm">GB EN</div>
            </div>

            <div className="p-4 border-b border-gray-800/60 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold shrink-0">
                J
              </div>
              <div className="overflow-hidden">
                <div className="font-bold text-white uppercase text-sm truncate">JENNIFER D'AMORE</div>
                <div className="text-xs text-gray-500 truncate">mw***24@gmail.com</div>
              </div>
            </div>

            <div className="flex flex-col py-2">
              <div className="px-4 py-3 flex items-center gap-3 border-b border-gray-800/60 text-white">
                <div className="w-6 h-6 rounded bg-[#ff444f] flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-xs leading-none">T</span>
                </div>
                <span>TagOption.com</span>
              </div>
              
              <button onClick={() => { setIsAccountSettingsOpen(true); setIsMobileMenuOpen(false); }} className="px-4 py-3 flex items-center justify-between text-white hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-gray-400" />
                  <span>Account settings</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>

              <button onClick={() => { setIsDepositOpen(true); setIsMobileMenuOpen(false); }} className="px-4 py-3 flex items-center justify-between text-white hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <ArrowDownCircle className="w-5 h-5 text-gray-400 rotate-180" />
                  <span>Deposit</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>

              <button onClick={() => { setIsWithdrawOpen(true); setIsMobileMenuOpen(false); }} className="px-4 py-3 flex items-center justify-between text-white hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <ArrowDownCircle className="w-5 h-5 text-gray-400" />
                  <span>Withdraw</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>

              <button onClick={() => { setIsHistoryOpen(true); setIsMobileMenuOpen(false); }} className="px-4 py-3 flex items-center justify-between text-white hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span>History</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>

              <div className="px-4 py-3 flex items-center gap-3 text-purple-400 hover:bg-white/5 transition-colors cursor-pointer bg-purple-500/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="12" rx="2" ry="2"></rect><path d="M12 8v12"></path><path d="M11 5A2 2 0 1 0 7 5a2 2 0 0 0 4 0z"></path><path d="M21 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0z"></path><path d="M7 8h14"></path><path d="M3 8h4"></path></svg>
                <span>Refer & Earn</span>
              </div>

              <div className="px-4 py-3 flex items-center justify-between text-white border-b border-gray-800/60 pb-5 mb-2 mt-2">
                <div className="flex items-center gap-3">
                  <Sun className="w-5 h-5 text-gray-400" />
                  <span>Dark theme</span>
                </div>
                <div className="w-10 h-6 bg-blue-600 rounded-full flex items-center justify-end p-1">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>

              <button className="px-4 py-3 flex items-center gap-3 text-white hover:bg-white/5 transition-colors">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                <span>Help Centre</span>
              </button>

              <button className="px-4 py-3 flex items-center justify-between text-white hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-gray-400" />
                  <span>Responsible Trading</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>

              <button onClick={() => { setIsChatOpen(true); setIsMobileMenuOpen(false); }} className="px-4 py-3 flex items-center gap-3 text-white hover:bg-white/5 transition-colors">
                <MessageSquare className="w-5 h-5 text-gray-400" />
                <span>Live Chat</span>
              </button>

              <button onClick={() => navigate("/login")} className="px-4 py-5 mt-4 flex items-center gap-3 text-[#ff444f] hover:bg-white/5 transition-colors border-t border-gray-800/60">
                <LogOut className="w-5 h-5" />
                <span>Log out</span>
              </button>
            </div>
            
            <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-blue-500 block"></span>
              2026-04-28 18:09:55 GMT
            </div>
          </div>
          
          {/* Overlay to close */}
          <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)}></div>
        </div>
      )}
    </div>
  );
}
