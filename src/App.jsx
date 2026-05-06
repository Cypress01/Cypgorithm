import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import {
  Shield, Zap, BookOpen, Repeat, Wallet, Link2, Users, ChevronRight,
  TrendingUp, TrendingDown, Star, Award, Flame, Target, Brain,
  Lock, Eye, Bell, Settings, Search, Menu, X, ArrowUpRight,
  ArrowDownLeft, QrCode, Send, Download, Copy, CheckCircle,
  Vote, BarChart2, Globe, Cpu, Code2, Database, AlertTriangle,
  Trophy, Layers, GitBranch, Hexagon, Activity, DollarSign,
  ChevronDown, Play, ExternalLink, Hash, MoreHorizontal, Filter,
  ArrowRight, Circle, Sparkles, Moon, RefreshCw, Plus
} from "lucide-react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const priceData = [
  { t: "Mon", btc: 62000, eth: 3200, cyp: 4.2 },
  { t: "Tue", btc: 63500, eth: 3350, cyp: 4.8 },
  { t: "Wed", btc: 61000, eth: 3100, cyp: 4.1 },
  { t: "Thu", btc: 65000, eth: 3500, cyp: 5.3 },
  { t: "Fri", btc: 67200, eth: 3650, cyp: 5.9 },
  { t: "Sat", btc: 66500, eth: 3580, cyp: 5.7 },
  { t: "Sun", btc: 68900, eth: 3720, cyp: 6.4 },
];

const portfolioData = [
  { name: "BTC", value: 45 },
  { name: "ETH", value: 28 },
  { name: "CYP", value: 15 },
  { name: "SOL", value: 12 },
];

const COLORS = ["#06b6d4", "#8b5cf6", "#10b981", "#f59e0b"];

const tokens = [
  { sym: "BTC", name: "Bitcoin", price: "$68,924", chg: "+2.4%", up: true, vol: "$42.1B" },
  { sym: "ETH", name: "Ethereum", price: "$3,724", chg: "+1.8%", up: true, vol: "$18.3B" },
  { sym: "CYP", name: "Cypgorithm", price: "$6.42", chg: "+12.7%", up: true, vol: "$892M" },
  { sym: "SOL", name: "Solana", price: "$187", chg: "-0.9%", up: false, vol: "$6.7B" },
  { sym: "MATIC", name: "Polygon", price: "$0.89", chg: "+3.2%", up: true, vol: "$1.2B" },
];

const nfts = [
  { id: 1, name: "CypCert #001", type: "Blockchain Dev", rarity: "Legendary" },
  { id: 2, name: "CypCert #047", type: "Smart Contracts", rarity: "Epic" },
  { id: 3, name: "CypBadge #012", type: "DeFi Master", rarity: "Rare" },
  { id: 4, name: "CypArt #203", type: "Genesis Drop", rarity: "Epic" },
];

const proposals = [
  { id: 1, title: "Reduce trading fees from 0.3% to 0.2%", status: "Active", yes: 72, no: 28, ends: "2d 14h" },
  { id: 2, title: "Allocate 500K CYP to ecosystem grants", status: "Active", yes: 88, no: 12, ends: "5d 3h" },
  { id: 3, title: "Launch CypLearn on mobile platforms", status: "Passed", yes: 94, no: 6, ends: "Ended" },
  { id: 4, title: "Integrate ZK-proof identity verification", status: "Pending", yes: 0, no: 0, ends: "Starts in 1d" },
];

const courses = [
  { id: 1, title: "Blockchain Fundamentals", icon: GitBranch, progress: 78, xp: 1200, lessons: 24, color: "#06b6d4" },
  { id: 2, title: "Smart Contract Dev", icon: Code2, progress: 45, xp: 890, lessons: 32, color: "#8b5cf6" },
  { id: 3, title: "AI & Machine Learning", icon: Brain, progress: 20, xp: 340, lessons: 28, color: "#10b981" },
  { id: 4, title: "Cybersecurity & Web3", icon: Shield, progress: 60, xp: 760, lessons: 18, color: "#f59e0b" },
  { id: 5, title: "DeFi & Tokenomics", icon: TrendingUp, progress: 33, xp: 510, lessons: 22, color: "#ec4899" },
];

const txHistory = [
  { type: "Received", asset: "ETH", amount: "+0.42 ETH", usd: "+$1,564", time: "2m ago", addr: "0x3f...a2b1" },
  { type: "Sent", asset: "BTC", amount: "-0.005 BTC", usd: "-$344", time: "1h ago", addr: "0x9c...f3d8" },
  { type: "Swap", asset: "USDC→CYP", amount: "+148 CYP", usd: "$950", time: "3h ago", addr: "0x1a...22cd" },
  { type: "Staked", asset: "CYP", amount: "500 CYP", usd: "$3,210", time: "1d ago", addr: "0x7b...41e9" },
  { type: "Received", asset: "SOL", amount: "+12 SOL", usd: "+$2,244", time: "2d ago", addr: "0x5e...b90f" },
];

const certs = [
  { title: "Blockchain Developer", issuer: "Cypgorithm Academy", date: "Mar 2025", verified: true, score: 96 },
  { title: "Smart Contract Auditor", issuer: "CypChain Labs", date: "Jan 2025", verified: true, score: 91 },
  { title: "DeFi Specialist", issuer: "Cypgorithm DAO", date: "Nov 2024", verified: true, score: 88 },
];

const leaderboard = [
  { rank: 1, name: "0xSatoshi", xp: 48200, streak: 64, avatar: "S" },
  { rank: 2, name: "CryptoNova", xp: 44100, streak: 52, avatar: "C" },
  { rank: 3, name: "NeuralChain", xp: 41800, streak: 45, avatar: "N" },
  { rank: 4, name: "You", xp: 12340, streak: 7, avatar: "Y", isUser: true },
];

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────

const GlowOrb = ({ cx, cy, color = "#06b6d4", size = 300, opacity = 0.12 }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{
      left: cx, top: cy, width: size, height: size,
      background: `radial-gradient(circle, ${color}${Math.round(opacity * 255).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
      transform: "translate(-50%,-50%)", filter: "blur(40px)",
    }}
  />
);

const NeonBadge = ({ children, color = "cyan" }) => {
  const map = { cyan: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10", purple: "border-purple-500/40 text-purple-400 bg-purple-500/10", green: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10", amber: "border-amber-500/40 text-amber-400 bg-amber-500/10", pink: "border-pink-500/40 text-pink-400 bg-pink-500/10" };
  return <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${map[color] || map.cyan}`}>{children}</span>;
};

const GlassCard = ({ children, className = "", glow = false, onClick }) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.005 }}
    onClick={onClick}
    className={`relative rounded-2xl border border-white/8 backdrop-blur-xl cursor-default ${glow ? "shadow-[0_0_30px_rgba(6,182,212,0.12)]" : ""} ${className}`}
    style={{ background: "rgba(10,15,30,0.7)" }}
  >
    {children}
  </motion.div>
);

const StatCard = ({ label, value, sub, icon: Icon, color = "#06b6d4", up }) => (
  <GlassCard className="p-5">
    <div className="flex items-start justify-between mb-3">
      <div className="p-2 rounded-xl" style={{ background: `${color}18` }}>
        <Icon size={18} style={{ color }} />
      </div>
      {up !== undefined && (
        <span className={`text-xs font-semibold ${up ? "text-emerald-400" : "text-red-400"}`}>
          {up ? "▲" : "▼"} {sub}
        </span>
      )}
    </div>
    <div className="text-2xl font-bold text-white font-mono">{value}</div>
    <div className="text-xs text-slate-400 mt-1">{label}</div>
  </GlassCard>
);

const ProgressBar = ({ value, color = "#06b6d4" }) => (
  <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${value}%` }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="h-full rounded-full"
      style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
    />
  </div>
);

const NavButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${active ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" : "text-slate-400 hover:text-white"}`}
  >
    {label}
  </button>
);

// ─── TOP NAV ─────────────────────────────────────────────────────────────────

const TopNav = ({ page, setPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = [
    { id: "landing", label: "Home" },
    { id: "learn", label: "CypLearn" },
    { id: "exchange", label: "CypX" },
    { id: "wallet", label: "CypWallet" },
    { id: "chain", label: "CypChain" },
    { id: "dao", label: "DAO" },
  ];
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/6"
      style={{ background: "rgba(5,8,20,0.85)", backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => setPage("landing")} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
            <Hexagon size={16} className="text-white" fill="white" />
          </div>
          <span className="font-black text-white tracking-tight" style={{ fontFamily: "monospace" }}>
            CYP<span className="text-cyan-400">GORITHM</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {pages.map(p => (
            <NavButton key={p.id} label={p.label} active={page === p.id} onClick={() => setPage(p.id)} />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-mono">0x3f...a2b1</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-black"
            style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
          >
            Connect Wallet
          </motion.button>
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-white/6 overflow-hidden"
            style={{ background: "rgba(5,8,20,0.95)" }}
          >
            {pages.map(p => (
              <button
                key={p.id}
                onClick={() => { setPage(p.id); setMenuOpen(false); }}
                className={`w-full text-left px-6 py-3 text-sm ${page === p.id ? "text-cyan-400" : "text-slate-400"}`}
              >
                {p.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────

const GridBg = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0" style={{
      backgroundImage: `linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)`,
      backgroundSize: "60px 60px",
    }} />
    <GlowOrb cx="20%" cy="30%" color="#06b6d4" size={600} opacity={0.1} />
    <GlowOrb cx="80%" cy="60%" color="#8b5cf6" size={500} opacity={0.1} />
    <GlowOrb cx="50%" cy="80%" color="#10b981" size={400} opacity={0.07} />
  </div>
);

const FloatingHex = ({ x, y, size, delay = 0 }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y }}
    animate={{ y: [0, -20, 0], rotate: [0, 10, 0], opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  >
    <Hexagon size={size} className="text-cyan-500/30" />
  </motion.div>
);

const LandingPage = ({ setPage }) => {
  const features = [
    { icon: BookOpen, title: "AI-Powered Learning", desc: "Adaptive curriculum that evolves with your skill level. Master blockchain, DeFi, and Web3 at your own pace.", color: "#06b6d4" },
    { icon: Repeat, title: "Decentralized Exchange", desc: "Swap tokens with zero slippage, deep liquidity pools, and AI fraud detection protecting every trade.", color: "#8b5cf6" },
    { icon: Wallet, title: "Crypto Wallet", desc: "Self-custodial wallet with biometric security, NFT gallery, staking rewards, and AI threat analysis.", color: "#10b981" },
    { icon: Link2, title: "On-Chain Credentials", desc: "Immutable NFT certificates that prove your expertise to employers worldwide, verified on-chain.", color: "#f59e0b" },
    { icon: Users, title: "DAO Governance", desc: "Shape the ecosystem. Vote on proposals, fund grants, and earn governance rewards for participation.", color: "#ec4899" },
    { icon: Shield, title: "AI Security Layer", desc: "Real-time threat detection, smart contract auditing, and proactive fraud prevention across all products.", color: "#06b6d4" },
  ];

  const roadmap = [
    { q: "Q1 2025", title: "Foundation", items: ["CypLearn Beta", "CYP Token Launch", "Wallet MVP"], done: true },
    { q: "Q2 2025", title: "Exchange", items: ["CypX DEX Launch", "Liquidity Mining", "AI Fraud Detection"], done: true },
    { q: "Q3 2025", title: "Credentials", items: ["CypChain Live", "NFT Certificates", "Employer Portal"], done: false },
    { q: "Q4 2025", title: "DAO", items: ["Governance Launch", "Treasury Multisig", "Community Grants"], done: false },
    { q: "Q1 2026", title: "Scale", items: ["Mobile Apps", "L2 Integration", "10M Users Goal"], done: false },
  ];

  const faqs = [
    { q: "What is the CYP token?", a: "CYP is the native utility token powering the entire Cypgorithm ecosystem — used for governance, staking, learning rewards, and trading fee discounts." },
    { q: "Is my wallet non-custodial?", a: "Yes. CypWallet is fully self-custodial. Your keys, your crypto. We never hold your private keys." },
    { q: "How does CypChain verify credentials?", a: "Credentials are minted as NFTs on-chain after passing verified assessments. Employers can verify authenticity with a single blockchain lookup." },
    { q: "What makes CypX different from other DEXs?", a: "CypX integrates an AI fraud detection layer that monitors transactions in real-time, alerting users to suspicious patterns before they sign." },
  ];

  return (
    <div className="relative min-h-screen" style={{ background: "#050814" }}>
      <GridBg />
      <FloatingHex x="5%" y="20%" size={40} delay={0} />
      <FloatingHex x="90%" y="15%" size={28} delay={1} />
      <FloatingHex x="75%" y="70%" size={50} delay={2} />
      <FloatingHex x="15%" y="75%" size={32} delay={0.5} />

      {/* HERO */}
      <section className="relative pt-36 pb-24 px-4 text-center max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <NeonBadge color="cyan">🚀 Now live on Mainnet — CYP Token</NeonBadge>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-6xl md:text-8xl font-black leading-none tracking-tight text-white"
          style={{ fontFamily: "monospace" }}
        >
          Learn. Trade.{" "}
          <span style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Secure
          </span>
          {" "}the Future.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
        >
          The world's first AI-powered Web3 super-ecosystem. Master blockchain, trade DeFi assets, secure your digital identity, and govern the future — all in one place.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {[
            { label: "Start Learning", page: "learn", primary: true },
            { label: "Launch Exchange", page: "exchange", primary: false },
            { label: "Download Wallet", page: "wallet", primary: false },
          ].map(btn => (
            <motion.button
              key={btn.label}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setPage(btn.page)}
              className={`px-7 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2 ${btn.primary ? "text-black shadow-[0_0_30px_rgba(6,182,212,0.4)]" : "border border-white/15 text-white hover:border-cyan-500/40"}`}
              style={btn.primary ? { background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" } : { background: "rgba(255,255,255,0.05)" }}
            >
              {btn.label} <ArrowRight size={16} />
            </motion.button>
          ))}
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { val: "$2.4B", lab: "Total Value Locked" },
            { val: "847K", lab: "Active Learners" },
            { val: "12M+", lab: "Transactions" },
            { val: "98.9%", lab: "Security Score" },
          ].map(s => (
            <GlassCard key={s.lab} className="p-5 text-center" glow>
              <div className="text-2xl font-black text-white font-mono">{s.val}</div>
              <div className="text-xs text-slate-400 mt-1">{s.lab}</div>
            </GlassCard>
          ))}
        </motion.div>
      </section>

      {/* ECOSYSTEM */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-16">
            <NeonBadge color="purple">Ecosystem</NeonBadge>
            <h2 className="mt-4 text-4xl font-black text-white">One Ecosystem. Infinite Possibilities.</h2>
            <p className="mt-3 text-slate-400 max-w-xl mx-auto">Five interconnected products that work together seamlessly, powered by AI and secured by blockchain.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}>
                    <f.icon size={22} style={{ color: f.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TOKEN UTILITY */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <NeonBadge color="amber">$CYP Token</NeonBadge>
            <h2 className="mt-4 text-4xl font-black text-white">Fuel of the Ecosystem</h2>
          </div>
          <GlassCard className="p-8 md:p-12" glow>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: BookOpen, label: "Learn & Earn", desc: "Complete courses, earn XP, redeem for CYP tokens as rewards.", color: "#06b6d4" },
                { icon: Vote, label: "Govern", desc: "Stake CYP to vote on protocol changes and treasury allocations.", color: "#8b5cf6" },
                { icon: Zap, label: "Fee Discounts", desc: "Hold CYP for up to 50% reduction in trading and network fees.", color: "#10b981" },
              ].map(item => (
                <div key={item.label} className="text-center">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: `${item.color}18` }}>
                    <item.icon size={24} style={{ color: item.color }} />
                  </div>
                  <h4 className="font-bold text-white mb-2">{item.label}</h4>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-white/8 grid grid-cols-3 gap-6 text-center">
              {[["1B", "Max Supply"], ["420M", "Circulating"], ["$6.42", "Current Price"]].map(([v, l]) => (
                <div key={l}>
                  <div className="text-2xl font-black text-cyan-400 font-mono">{v}</div>
                  <div className="text-xs text-slate-400 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="relative py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <NeonBadge color="green">Roadmap</NeonBadge>
            <h2 className="mt-4 text-4xl font-black text-white">Building the Future</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 to-transparent hidden md:block" />
            <div className="space-y-6">
              {roadmap.map((r, i) => (
                <motion.div
                  key={r.q}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="hidden md:flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${r.done ? "bg-cyan-400 border-cyan-400" : "border-slate-600 bg-slate-900"}`} />
                  </div>
                  <GlassCard className="flex-1 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <NeonBadge color={r.done ? "green" : "cyan"}>{r.q}</NeonBadge>
                      <span className="font-bold text-white">{r.title}</span>
                      {r.done && <CheckCircle size={16} className="text-emerald-400" />}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {r.items.map(item => (
                        <span key={item} className="text-xs px-2 py-1 rounded-lg bg-white/5 text-slate-300">{item}</span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <NeonBadge color="pink">FAQ</NeonBadge>
            <h2 className="mt-4 text-4xl font-black text-white">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const [open, setOpen] = useState(false);
              return (
                <GlassCard key={i} className="overflow-hidden">
                  <button
                    onClick={() => setOpen(!open)}
                    className="w-full p-5 flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-white">{faq.q}</span>
                    <ChevronDown size={18} className={`text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/6 py-12 px-4" style={{ background: "rgba(5,8,20,0.9)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                <Hexagon size={16} className="text-white" fill="white" />
              </div>
              <span className="font-black text-white" style={{ fontFamily: "monospace" }}>CYPGORITHM</span>
            </div>
            <div className="flex gap-6 text-sm text-slate-400">
              {["Docs", "Whitepaper", "GitHub", "Discord", "Twitter", "Blog"].map(l => (
                <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
              ))}
            </div>
            <div className="text-xs text-slate-600">© 2025 Cypgorithm. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// ─── CYPLEARN DASHBOARD ───────────────────────────────────────────────────────

const LearnPage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const xpData = [
    { day: "M", xp: 120 }, { day: "T", xp: 340 }, { day: "W", xp: 200 },
    { day: "T", xp: 480 }, { day: "F", xp: 290 }, { day: "S", xp: 600 }, { day: "S", xp: 420 },
  ];

  return (
    <div className="flex min-h-screen pt-16" style={{ background: "#050814" }}>
      <GlowOrb cx="30%" cy="20%" color="#06b6d4" size={400} opacity={0.08} />
      <GlowOrb cx="80%" cy="70%" color="#8b5cf6" size={300} opacity={0.08} />

      {/* Sidebar */}
      <div className="hidden lg:flex flex-col w-64 border-r border-white/6 p-4 flex-shrink-0" style={{ background: "rgba(5,8,20,0.95)" }}>
        <div className="mb-6">
          <div className="text-xs text-slate-500 uppercase tracking-widest mb-3 px-2">Navigation</div>
          {[
            { icon: BarChart2, label: "Overview", id: "overview" },
            { icon: BookOpen, label: "My Courses", id: "courses" },
            { icon: Brain, label: "AI Tutor", id: "tutor" },
            { icon: Trophy, label: "Leaderboard", id: "leaderboard" },
            { icon: Award, label: "Achievements", id: "achievements" },
            { icon: Code2, label: "Challenges", id: "challenges" },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm mb-1 transition-all ${activeTab === item.id ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/25" : "text-slate-400 hover:text-white hover:bg-white/5"}`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <GlassCard className="p-4">
            <div className="text-xs text-slate-400 mb-2">Daily Streak 🔥</div>
            <div className="text-3xl font-black text-orange-400">7</div>
            <div className="text-xs text-slate-500 mt-1">days in a row!</div>
            <ProgressBar value={70} color="#f97316" />
          </GlassCard>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-white">CypLearn Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Continue your Web3 journey</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/8">
              <Zap size={14} className="text-yellow-400" />
              <span className="text-sm font-bold text-yellow-400">12,340 XP</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/8">
              <Flame size={14} className="text-orange-400" />
              <span className="text-sm font-bold text-orange-400">7 day streak</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total XP" value="12,340" icon={Zap} color="#f59e0b" sub="↑24% this week" up={true} />
          <StatCard label="Courses Active" value="5" icon={BookOpen} color="#06b6d4" sub="2 in progress" up={true} />
          <StatCard label="Badges Earned" value="18" icon={Award} color="#8b5cf6" sub="3 new this week" up={true} />
          <StatCard label="Rank" value="#4" icon={Trophy} color="#10b981" sub="Top 0.1%" up={true} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* XP Chart */}
          <GlassCard className="col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-white">Weekly XP Progress</h3>
              <NeonBadge color="cyan">This Week</NeonBadge>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={xpData}>
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff" }}
                  cursor={{ fill: "rgba(6,182,212,0.05)" }}
                />
                <Bar dataKey="xp" fill="url(#xpGrad)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* AI Tutor */}
          <GlassCard className="p-6" glow>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <Brain size={18} className="text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">CypAI Tutor</div>
                <div className="text-xs text-emerald-400 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                <p className="text-xs text-slate-300 leading-relaxed">"Ready to continue your Smart Contracts module? You left off at Chapter 4: Solidity Events."</p>
              </div>
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 ml-4">
                <p className="text-xs text-cyan-300 leading-relaxed">Let's continue!</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full mt-4 py-2.5 rounded-xl text-sm font-semibold text-black"
              style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
            >
              Continue Session
            </motion.button>
          </GlassCard>
        </div>

        {/* Courses */}
        <h3 className="font-bold text-white mb-4">My Learning Path</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
          {courses.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <GlassCard className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${c.color}20` }}>
                    <c.icon size={18} style={{ color: c.color }} />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{c.title}</div>
                    <div className="text-xs text-slate-400">{c.lessons} lessons</div>
                  </div>
                </div>
                <ProgressBar value={c.progress} color={c.color} />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-400">{c.progress}% complete</span>
                  <span className="text-xs font-semibold" style={{ color: c.color }}>{c.xp} XP</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full mt-3 py-2 rounded-lg text-xs font-semibold border transition-all"
                  style={{ borderColor: `${c.color}40`, color: c.color, background: `${c.color}10` }}
                >
                  {c.progress > 0 ? "Continue Learning" : "Start Course"}
                </motion.button>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Leaderboard */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">Global Leaderboard</h3>
            <NeonBadge color="amber">Weekly</NeonBadge>
          </div>
          <div className="space-y-3">
            {leaderboard.map(user => (
              <div key={user.rank} className={`flex items-center gap-4 p-3 rounded-xl ${user.isUser ? "bg-cyan-500/10 border border-cyan-500/20" : "bg-white/3"}`}>
                <div className={`text-sm font-black w-6 text-center ${user.rank === 1 ? "text-yellow-400" : user.rank === 2 ? "text-slate-300" : user.rank === 3 ? "text-orange-400" : "text-slate-500"}`}>
                  {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : user.rank === 3 ? "🥉" : `#${user.rank}`}
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{user.name} {user.isUser && <span className="text-xs text-cyan-400">(You)</span>}</div>
                  <div className="text-xs text-slate-400">{user.streak} day streak 🔥</div>
                </div>
                <div className="text-sm font-bold text-yellow-400 font-mono">{user.xp.toLocaleString()} XP</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

// ─── CYPX EXCHANGE ────────────────────────────────────────────────────────────

const ExchangePage = () => {
  const [fromAmt, setFromAmt] = useState("1.0");
  const [fromToken, setFromToken] = useState("ETH");
  const [toToken, setToToken] = useState("CYP");

  return (
    <div className="min-h-screen pt-16 p-6" style={{ background: "#050814" }}>
      <GlowOrb cx="70%" cy="20%" color="#8b5cf6" size={500} opacity={0.1} />
      <GlowOrb cx="20%" cy="70%" color="#06b6d4" size={400} opacity={0.08} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-white">CypX Exchange</h1>
            <p className="text-slate-400 text-sm mt-1">AI-Protected Decentralized Trading</p>
          </div>
          <div className="flex gap-3">
            <NeonBadge color="green">AI Shield Active</NeonBadge>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-black"
              style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
            >
              Connect Wallet
            </motion.button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="24h Volume" value="$4.2B" icon={BarChart2} color="#06b6d4" sub="8.3%" up={true} />
          <StatCard label="Total Liquidity" value="$18.7B" icon={Layers} color="#8b5cf6" sub="2.1%" up={true} />
          <StatCard label="Active Pairs" value="2,847" icon={Repeat} color="#10b981" sub="12 new today" up={true} />
          <StatCard label="Fraud Blocked" value="1,204" icon={Shield} color="#f59e0b" sub="Today" up={true} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart */}
          <GlassCard className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-white">BTC / USDT</h3>
                <span className="text-emerald-400 text-sm font-semibold">+2.4%</span>
              </div>
              <div className="flex gap-2">
                {["1H", "4H", "1D", "1W"].map(t => (
                  <button key={t} className={`px-3 py-1 rounded-lg text-xs ${t === "1D" ? "bg-cyan-500/20 text-cyan-400" : "text-slate-400 hover:text-white"}`}>{t}</button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={priceData}>
                <defs>
                  <linearGradient id="btcGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide domain={["auto", "auto"]} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff" }} />
                <Area type="monotone" dataKey="btc" stroke="#06b6d4" strokeWidth={2} fill="url(#btcGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Swap UI */}
          <GlassCard className="p-6" glow>
            <h3 className="font-bold text-white mb-5">Swap Tokens</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">From</span>
                  <span className="text-xs text-slate-400">Balance: 4.82 ETH</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    value={fromAmt}
                    onChange={e => setFromAmt(e.target.value)}
                    className="flex-1 bg-transparent text-2xl font-bold text-white outline-none"
                  />
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 text-white font-semibold text-sm">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-purple-600" />
                    {fromToken} <ChevronDown size={14} />
                  </button>
                </div>
              </div>

              <div className="flex justify-center">
                <motion.button whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}
                  className="w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400"
                  onClick={() => { const t = fromToken; setFromToken(toToken); setToToken(t); }}
                >
                  <Repeat size={16} />
                </motion.button>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">To</span>
                  <span className="text-xs text-slate-400">Balance: 2,480 CYP</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 text-2xl font-bold text-white">578.4</div>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 text-white font-semibold text-sm">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600" />
                    {toToken} <ChevronDown size={14} />
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/3 border border-white/6 space-y-1.5">
                {[["Rate", `1 ETH = 578.4 CYP`], ["Price Impact", "0.12%"], ["Network Fee", "~$4.20"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-slate-400">{k}</span>
                    <span className="text-slate-200">{v}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <Shield size={14} className="text-emerald-400" />
                <span className="text-xs text-emerald-300">AI Security: No fraud detected</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl font-bold text-black"
                style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
              >
                Swap Now
              </motion.button>
            </div>
          </GlassCard>
        </div>

        {/* Market Table + AI Alert */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <GlassCard className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-white">Market Overview</h3>
              <button className="text-xs text-slate-400 flex items-center gap-1 hover:text-white"><Filter size={12} /> Filter</button>
            </div>
            <div className="space-y-2">
              {tokens.map(tk => (
                <div key={tk.sym} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {tk.sym[0]}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">{tk.sym}</div>
                    <div className="text-xs text-slate-400">{tk.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-white font-mono">{tk.price}</div>
                    <div className={`text-xs font-semibold ${tk.up ? "text-emerald-400" : "text-red-400"}`}>{tk.chg}</div>
                  </div>
                  <div className="text-right hidden md:block">
                    <div className="text-xs text-slate-400">Vol</div>
                    <div className="text-xs text-slate-300">{tk.vol}</div>
                  </div>
                  {tk.up ? <TrendingUp size={16} className="text-emerald-400" /> : <TrendingDown size={16} className="text-red-400" />}
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="space-y-4">
            {/* Fraud Alert */}
            <GlassCard className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={16} className="text-amber-400" />
                <h4 className="font-bold text-white text-sm">AI Fraud Alerts</h4>
                <NeonBadge color="green">0 Threats</NeonBadge>
              </div>
              <div className="space-y-2">
                {["Honeypot contract detected on 0x4f...", "Rug pull pattern: $FAKE token", "Wash trading on DOGE/USDT pair"].map((alert, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-500/8 border border-amber-500/15">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    <span className="text-xs text-amber-200">{alert}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Recent Txs */}
            <GlassCard className="p-5">
              <h4 className="font-bold text-white text-sm mb-4">Recent Transactions</h4>
              <div className="space-y-2">
                {txHistory.slice(0, 3).map((tx, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${tx.type === "Received" ? "bg-emerald-500/15" : "bg-red-500/15"}`}>
                      {tx.type === "Received" ? <ArrowDownLeft size={12} className="text-emerald-400" /> : <ArrowUpRight size={12} className="text-red-400" />}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-white">{tx.asset}</div>
                      <div className="text-xs text-slate-500">{tx.time}</div>
                    </div>
                    <div className={`text-xs font-bold ${tx.type === "Received" ? "text-emerald-400" : "text-red-400"}`}>{tx.amount}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CYPWALLET ────────────────────────────────────────────────────────────────

const WalletPage = () => {
  const walletAssets = [
    { sym: "BTC", name: "Bitcoin", bal: "0.1842", usd: "$12,700", chg: "+2.4%", up: true },
    { sym: "ETH", name: "Ethereum", bal: "4.821", usd: "$17,960", chg: "+1.8%", up: true },
    { sym: "CYP", name: "Cypgorithm", bal: "2,480", usd: "$15,922", chg: "+12.7%", up: true },
    { sym: "SOL", name: "Solana", bal: "38.5", usd: "$7,199", chg: "-0.9%", up: false },
    { sym: "USDC", name: "USD Coin", bal: "5,240", usd: "$5,240", chg: "0.00%", up: true },
  ];

  return (
    <div className="min-h-screen pt-16 p-6" style={{ background: "#050814" }}>
      <GlowOrb cx="50%" cy="30%" color="#10b981" size={400} opacity={0.08} />
      <GlowOrb cx="80%" cy="70%" color="#8b5cf6" size={350} opacity={0.08} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-white">CypWallet</h1>
            <p className="text-slate-400 text-sm mt-1">AI-Secured Self-Custodial Wallet</p>
          </div>
          <div className="flex gap-2">
            <NeonBadge color="green">🔒 Secured</NeonBadge>
            <NeonBadge color="cyan">Mainnet</NeonBadge>
          </div>
        </div>

        {/* Main balance card */}
        <GlassCard className="p-8 mb-6 text-center" glow>
          <div className="text-sm text-slate-400 mb-2">Total Portfolio Value</div>
          <div className="text-5xl font-black text-white font-mono mb-1">$59,021</div>
          <div className="text-emerald-400 text-sm font-semibold">▲ +$3,204 (+5.74%) today</div>

          <div className="flex items-center justify-center gap-4 mt-8">
            {[
              { label: "Send", icon: Send, color: "#06b6d4" },
              { label: "Receive", icon: Download, color: "#8b5cf6" },
              { label: "Swap", icon: Repeat, color: "#10b981" },
              { label: "Scan QR", icon: QrCode, color: "#f59e0b" },
            ].map(action => (
              <motion.button
                key={action.label}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${action.color}20`, border: `1px solid ${action.color}30` }}>
                  <action.icon size={20} style={{ color: action.color }} />
                </div>
                <span className="text-xs text-slate-400">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Assets */}
          <GlassCard className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-white">Assets</h3>
              <NeonBadge color="cyan">5 tokens</NeonBadge>
            </div>
            <div className="space-y-3">
              {walletAssets.map(a => (
                <motion.div key={a.sym} whileHover={{ x: 4 }}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {a.sym[0]}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white text-sm">{a.sym}</div>
                    <div className="text-xs text-slate-400">{a.bal} {a.sym}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-white text-sm font-mono">{a.usd}</div>
                    <div className={`text-xs font-semibold ${a.up ? "text-emerald-400" : "text-red-400"}`}>{a.chg}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          <div className="space-y-4">
            {/* Portfolio pie */}
            <GlassCard className="p-5">
              <h4 className="font-bold text-white text-sm mb-4">Allocation</h4>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie data={portfolioData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value">
                    {portfolioData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {portfolioData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                    <span className="text-xs text-slate-300">{d.name} {d.value}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* AI Security */}
            <GlassCard className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Brain size={14} className="text-cyan-400" />
                <h4 className="font-bold text-white text-sm">AI Security</h4>
              </div>
              <div className="space-y-2">
                {[
                  { label: "Threat Level", val: "Low", color: "#10b981" },
                  { label: "Last Scan", val: "2m ago", color: "#06b6d4" },
                  { label: "Blocked Today", val: "0", color: "#10b981" },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">{item.label}</span>
                    <span className="text-xs font-bold" style={{ color: item.color }}>{item.val}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Staking */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-white text-sm">Staking</h4>
                <NeonBadge color="purple">14.2% APY</NeonBadge>
              </div>
              <div className="text-2xl font-black text-white font-mono mb-1">500 CYP</div>
              <div className="text-xs text-slate-400 mb-3">Staked • Earning rewards</div>
              <div className="text-emerald-400 text-sm font-semibold mb-3">+24.8 CYP earned</div>
              <ProgressBar value={60} color="#8b5cf6" />
              <div className="text-xs text-slate-500 mt-1">60 days until unlock</div>
            </GlassCard>
          </div>
        </div>

        {/* NFT Gallery */}
        <GlassCard className="p-6 mt-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">NFT Gallery</h3>
            <NeonBadge color="purple">4 NFTs</NeonBadge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {nfts.map(nft => (
              <motion.div key={nft.id} whileHover={{ y: -5, scale: 1.03 }}>
                <GlassCard className="overflow-hidden cursor-pointer">
                  <div className="h-28 relative overflow-hidden" style={{
                    background: `linear-gradient(135deg, ${["#06b6d4", "#8b5cf6", "#10b981", "#f59e0b"][nft.id - 1]}30, ${["#8b5cf6", "#10b981", "#f59e0b", "#06b6d4"][nft.id - 1]}30)`
                  }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Hexagon size={48} className="text-white/20" />
                    </div>
                    <div className="absolute top-2 right-2">
                      <NeonBadge color={["cyan", "purple", "green", "amber"][nft.id - 1]}>{nft.rarity}</NeonBadge>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-bold text-white">{nft.name}</div>
                    <div className="text-xs text-slate-400">{nft.type}</div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* TX History */}
        <GlassCard className="p-6 mt-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">Transaction History</h3>
            <button className="text-xs text-cyan-400 hover:text-cyan-300">View all →</button>
          </div>
          <div className="space-y-2">
            {txHistory.map((tx, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.type === "Received" ? "bg-emerald-500/15" : tx.type === "Sent" ? "bg-red-500/15" : "bg-cyan-500/15"}`}>
                  {tx.type === "Received" ? <ArrowDownLeft size={16} className="text-emerald-400" /> :
                    tx.type === "Sent" ? <ArrowUpRight size={16} className="text-red-400" /> :
                      <Repeat size={16} className="text-cyan-400" />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{tx.type} · {tx.asset}</div>
                  <div className="text-xs text-slate-400 font-mono">{tx.addr} · {tx.time}</div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold font-mono ${tx.type === "Received" ? "text-emerald-400" : tx.type === "Sent" ? "text-red-400" : "text-white"}`}>{tx.amount}</div>
                  <div className="text-xs text-slate-400">{tx.usd}</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

// ─── CYPCHAIN ─────────────────────────────────────────────────────────────────

const ChainPage = () => (
  <div className="min-h-screen pt-16 p-6" style={{ background: "#050814" }}>
    <GlowOrb cx="30%" cy="40%" color="#f59e0b" size={400} opacity={0.08} />
    <GlowOrb cx="75%" cy="20%" color="#06b6d4" size={350} opacity={0.08} />

    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">CypChain Identity</h1>
        <p className="text-slate-400 text-sm mt-1">On-chain verified credentials & reputation</p>
      </div>

      {/* Identity card */}
      <GlassCard className="p-6 mb-6" glow>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-3xl font-black text-white">
            0x
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xl font-black text-white font-mono">cypgorithm.eth</span>
              <CheckCircle size={18} className="text-emerald-400" />
              <NeonBadge color="green">Verified</NeonBadge>
            </div>
            <div className="text-sm text-slate-400 font-mono mb-3">0x3f8a...c2b1 · Joined March 2024</div>
            <div className="flex flex-wrap gap-3">
              <div className="text-center">
                <div className="text-xl font-black text-cyan-400">96</div>
                <div className="text-xs text-slate-400">Reputation</div>
              </div>
              <div className="w-px bg-white/10 hidden md:block" />
              <div className="text-center">
                <div className="text-xl font-black text-purple-400">3</div>
                <div className="text-xs text-slate-400">Certifications</div>
              </div>
              <div className="w-px bg-white/10 hidden md:block" />
              <div className="text-center">
                <div className="text-xl font-black text-emerald-400">18</div>
                <div className="text-xs text-slate-400">Badges</div>
              </div>
              <div className="w-px bg-white/10 hidden md:block" />
              <div className="text-center">
                <div className="text-xl font-black text-amber-400">12K</div>
                <div className="text-xs text-slate-400">Total XP</div>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <motion.button whileHover={{ scale: 1.05 }} className="px-4 py-2 rounded-lg text-sm font-semibold border border-white/15 text-white bg-white/5">
              <Copy size={14} className="inline mr-2" />Copy Link
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} className="px-4 py-2 rounded-lg text-sm font-semibold text-black" style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}>
              <ExternalLink size={14} className="inline mr-2" />View on Explorer
            </motion.button>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Certificates */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-white">Verified Certificates</h3>
          {certs.map((cert, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center flex-shrink-0">
                    <Award size={22} className="text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white">{cert.title}</span>
                      {cert.verified && <CheckCircle size={14} className="text-emerald-400" />}
                    </div>
                    <div className="text-xs text-slate-400">{cert.issuer} · {cert.date}</div>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex-1">
                        <ProgressBar value={cert.score} color="#f59e0b" />
                      </div>
                      <span className="text-xs font-bold text-amber-400">{cert.score}/100</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <NeonBadge color="green">NFT Minted</NeonBadge>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}

          {/* NFT Credential cards */}
          <h3 className="font-bold text-white mt-6">Credential NFTs</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {nfts.slice(0, 3).map(nft => (
              <GlassCard key={nft.id} className="p-4">
                <div className="h-20 rounded-lg mb-3 flex items-center justify-center" style={{
                  background: `linear-gradient(135deg, ${["#06b6d4", "#8b5cf6", "#10b981"][nft.id - 1]}20, transparent)`
                }}>
                  <Award size={32} style={{ color: ["#06b6d4", "#8b5cf6", "#10b981"][nft.id - 1] }} />
                </div>
                <div className="text-xs font-bold text-white mb-1">{nft.name}</div>
                <div className="text-xs text-slate-400">{nft.type}</div>
                <NeonBadge color={["cyan", "purple", "green"][nft.id - 1]}>{nft.rarity}</NeonBadge>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          {/* Reputation Score */}
          <GlassCard className="p-5" glow>
            <h4 className="font-bold text-white text-sm mb-4">Reputation Score</h4>
            <div className="text-center mb-4">
              <div className="text-5xl font-black text-cyan-400">96</div>
              <div className="text-xs text-slate-400 mt-1">Top 2% globally</div>
            </div>
            {[
              { label: "Technical Skills", val: 98 },
              { label: "Community", val: 88 },
              { label: "Security", val: 95 },
              { label: "DeFi Activity", val: 92 },
            ].map(item => (
              <div key={item.label} className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">{item.label}</span>
                  <span className="text-white font-bold">{item.val}</span>
                </div>
                <ProgressBar value={item.val} color="#06b6d4" />
              </div>
            ))}
          </GlassCard>

          {/* Employer Verification */}
          <GlassCard className="p-5">
            <h4 className="font-bold text-white text-sm mb-3">Employer Verification</h4>
            <div className="text-xs text-slate-400 mb-3">Share your verified profile with employers</div>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 mb-3">
              <span className="text-xs text-slate-300 font-mono flex-1">cyp.chain/verify/0x3f...</span>
              <button className="text-cyan-400 hover:text-cyan-300"><Copy size={12} /></button>
            </div>
            <motion.button whileHover={{ scale: 1.02 }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-black"
              style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
            >
              Generate Verification QR
            </motion.button>
          </GlassCard>

          {/* Skills */}
          <GlassCard className="p-5">
            <h4 className="font-bold text-white text-sm mb-3">Verified Skills</h4>
            <div className="flex flex-wrap gap-2">
              {["Solidity", "Rust", "Web3.js", "DeFi", "ZK Proofs", "React", "Smart Contracts", "NFTs"].map(skill => (
                <span key={skill} className="px-2 py-1 rounded-lg text-xs border border-cyan-500/30 text-cyan-300 bg-cyan-500/10">{skill}</span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  </div>
);

// ─── DAO GOVERNANCE ───────────────────────────────────────────────────────────

const DAOPage = () => {
  const [voted, setVoted] = useState({});

  const treasuryData = [
    { name: "Development", value: 35 },
    { name: "Marketing", value: 25 },
    { name: "Liquidity", value: 25 },
    { name: "Reserve", value: 15 },
  ];

  return (
    <div className="min-h-screen pt-16 p-6" style={{ background: "#050814" }}>
      <GlowOrb cx="60%" cy="30%" color="#8b5cf6" size={400} opacity={0.09} />
      <GlowOrb cx="20%" cy="70%" color="#06b6d4" size={350} opacity={0.08} />

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-white">DAO Governance</h1>
            <p className="text-slate-400 text-sm mt-1">Shape the future of Cypgorithm</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-400">Your Voting Power</div>
              <div className="text-lg font-black text-purple-400 font-mono">2,480 CYP</div>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} className="px-4 py-2 rounded-lg text-sm font-semibold text-black" style={{ background: "linear-gradient(135deg, #8b5cf6, #06b6d4)" }}>
              + New Proposal
            </motion.button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Proposals" value="124" icon={Vote} color="#8b5cf6" sub="12 active" up={true} />
          <StatCard label="Treasury" value="$48.2M" icon={DollarSign} color="#10b981" sub="CYP + USDC" up={true} />
          <StatCard label="Avg Participation" value="73%" icon={Users} color="#06b6d4" sub="+5% MoM" up={true} />
          <StatCard label="Proposals Passed" value="89" icon={CheckCircle} color="#f59e0b" sub="72% pass rate" up={true} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Proposals */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-white">Active Proposals</h3>
              <div className="flex gap-2">
                {["All", "Active", "Passed", "Pending"].map(f => (
                  <button key={f} className={`px-3 py-1 rounded-lg text-xs ${f === "All" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : "text-slate-400 hover:text-white"}`}>{f}</button>
                ))}
              </div>
            </div>

            {proposals.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <NeonBadge color={p.status === "Active" ? "green" : p.status === "Passed" ? "cyan" : "amber"}>
                          {p.status}
                        </NeonBadge>
                        <span className="text-xs text-slate-400">CIP-{p.id.toString().padStart(3, "0")}</span>
                      </div>
                      <h4 className="font-semibold text-white">{p.title}</h4>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-xs text-slate-400">Ends</div>
                      <div className="text-xs font-bold text-white">{p.ends}</div>
                    </div>
                  </div>

                  {p.status === "Active" && (
                    <>
                      <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-emerald-400">Yes {p.yes}%</span>
                          <span className="text-red-400">No {p.no}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-red-500/30 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${p.yes}%` }}
                            transition={{ duration: 1 }}
                            className="h-full rounded-full bg-emerald-500"
                          />
                        </div>
                      </div>

                      {!voted[p.id] ? (
                        <div className="flex gap-3">
                          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            onClick={() => setVoted(v => ({ ...v, [p.id]: "yes" }))}
                            className="flex-1 py-2 rounded-lg text-sm font-semibold border border-emerald-500/40 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors"
                          >
                            ✓ Vote Yes
                          </motion.button>
                          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            onClick={() => setVoted(v => ({ ...v, [p.id]: "no" }))}
                            className="flex-1 py-2 rounded-lg text-sm font-semibold border border-red-500/40 text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-colors"
                          >
                            ✗ Vote No
                          </motion.button>
                        </div>
                      ) : (
                        <div className={`py-2 rounded-lg text-center text-sm font-semibold ${voted[p.id] === "yes" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" : "bg-red-500/15 text-red-400 border border-red-500/30"}`}>
                          <CheckCircle size={14} className="inline mr-2" />
                          Voted {voted[p.id].toUpperCase()} · 2,480 CYP cast
                        </div>
                      )}
                    </>
                  )}

                  {p.status === "Passed" && (
                    <div className="py-2 rounded-lg text-center text-sm font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                      <CheckCircle size={14} className="inline mr-2" />Passed · {p.yes}% approval
                    </div>
                  )}

                  {p.status === "Pending" && (
                    <div className="py-2 rounded-lg text-center text-sm text-slate-400 border border-white/10 bg-white/3">
                      Voting not started yet
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Treasury */}
            <GlassCard className="p-5" glow>
              <h4 className="font-bold text-white text-sm mb-4">Treasury Allocation</h4>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={treasuryData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value">
                    {treasuryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {treasuryData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                    <span className="text-xs text-slate-300">{d.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/8">
                <div className="text-xs text-slate-400">Total Treasury</div>
                <div className="text-xl font-black text-white font-mono mt-1">$48.2M USDC</div>
              </div>
            </GlassCard>

            {/* Community stats */}
            <GlassCard className="p-5">
              <h4 className="font-bold text-white text-sm mb-4">Community Metrics</h4>
              <div className="space-y-4">
                {[
                  { label: "Token Holders", val: "284,912", icon: Users, color: "#06b6d4" },
                  { label: "Active Voters", val: "47,200", icon: Vote, color: "#8b5cf6" },
                  { label: "Delegates", val: "1,204", icon: Globe, color: "#10b981" },
                ].map(m => (
                  <div key={m.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${m.color}18` }}>
                      <m.icon size={14} style={{ color: m.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-slate-400">{m.label}</div>
                      <div className="text-sm font-bold text-white">{m.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Participation chart */}
            <GlassCard className="p-5">
              <h4 className="font-bold text-white text-sm mb-4">Participation Rate</h4>
              <ResponsiveContainer width="100%" height={100}>
                <AreaChart data={priceData.map((d, i) => ({ t: d.t, rate: 60 + i * 3 }))}>
                  <defs>
                    <linearGradient id="daoGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="rate" stroke="#8b5cf6" strokeWidth={2} fill="url(#daoGrad)" />
                  <XAxis dataKey="t" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", fontSize: 11 }} formatter={(v) => [`${v}%`, "Rate"]} />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── APP SHELL ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("landing");

  const pages = {
    landing: LandingPage,
    learn: LearnPage,
    exchange: ExchangePage,
    wallet: WalletPage,
    chain: ChainPage,
    dao: DAOPage,
  };

  const PageComponent = pages[page] || LandingPage;

  return (
    <div style={{ fontFamily: "'Syne', 'Space Grotesk', system-ui, sans-serif", background: "#050814", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #050814; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 2px; }
        input { color: white; }
        input::placeholder { color: #64748b; }
      `}</style>

      <TopNav page={page} setPage={setPage} />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <PageComponent setPage={setPage} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
