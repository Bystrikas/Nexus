import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from "framer-motion";
import {
  Home, Search, Bell, User, MessageCircle, Heart, Repeat2, Share2,
  Lock, Shield, Eye, EyeOff, Zap, Star, Crown, TrendingUp, BarChart2,
  Wallet, Gift, Sparkles, Brain, Ghost, ChevronRight, ChevronDown,
  Play, Image as ImageIcon, Video, Hash, Settings, LogOut, X, Plus,
  Check, AlertCircle, Flame, Globe, Users, BookOpen, Camera, Mic,
  Send, Smile, MoreHorizontal, ArrowUp, ArrowDown, Layers, Activity,
  DollarSign, RefreshCw, Clock, Filter, ChevronUp, Menu, Compass,
  PieChart, Award, Target, Bookmark, Volume2, VolumeX, ShieldCheck,
  Radio, Rss, Cpu, Key, Fingerprint, Wifi, WifiOff, ToggleLeft,
  ToggleRight, Trash2, Download, Upload, Link2, Copy, ExternalLink,
  AlertTriangle, Info, CheckCircle, XCircle, HelpCircle, Mail,
  MapPin, Calendar, Edit3, Maximize2, Minimize2, SlidersHorizontal
} from "lucide-react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const USERS = [
  { id: 1, name: "Aria Voss", handle: "@ariavoss", avatar: "AV", verified: true, premium: true, followers: 284700, following: 891, bio: "Futurist. Builder of tomorrow. AI/Crypto/Tech. Co-founder @NexusLabs. Views are my own 🌐", location: "San Francisco, CA", joined: "March 2021", earnings: 48200, tokens: 1240, subscriptionPrice: 9.99, coverGradient: "from-violet-900 via-fuchsia-900 to-purple-950" },
  { id: 2, name: "Kai Nakamura", handle: "@kainakamura", avatar: "KN", verified: true, premium: true, followers: 156300, following: 423, bio: "Designer & Creative Director. Making pixels meaningful. Open to collab 🎨", location: "Tokyo, Japan", joined: "June 2020", earnings: 31500, tokens: 890, subscriptionPrice: 7.99, coverGradient: "from-cyan-900 via-blue-900 to-indigo-950" },
  { id: 3, name: "Zara Phoenix", handle: "@zphoenix", avatar: "ZP", verified: false, premium: true, followers: 89200, following: 1204, bio: "Crypto analyst | DeFi researcher | Building @PhoenixDAO 🔥 Daily alpha threads", location: "Dubai, UAE", joined: "January 2022", earnings: 22100, tokens: 567, subscriptionPrice: 4.99, coverGradient: "from-orange-900 via-red-900 to-rose-950" },
  { id: 4, name: "Luca Ferri", handle: "@lucaferri", avatar: "LF", verified: true, premium: false, followers: 45600, following: 2103, bio: "Full-stack dev. OSS contributor. Writing about distributed systems and the future of the web.", location: "Milan, Italy", joined: "September 2021", earnings: 8900, tokens: 234, subscriptionPrice: 0, coverGradient: "from-emerald-900 via-teal-900 to-green-950" },
  { id: 5, name: "Nova Chen", handle: "@novachen", avatar: "NC", verified: true, premium: true, followers: 312000, following: 156, bio: "AI researcher @DeepMind. Writing about consciousness, intelligence & the singularity 🧠", location: "London, UK", joined: "November 2020", earnings: 67800, tokens: 2100, subscriptionPrice: 14.99, coverGradient: "from-pink-900 via-rose-900 to-fuchsia-950" },
];

const ME = USERS[0];

const POSTS = [
  {
    id: 1, userId: 2, text: "Just shipped the most insane UI I've ever designed. 48 hours. Zero sleep. Pure flow state. Sometimes the best work happens when you stop thinking and just CREATE. The glassmorphism trend is dying — long live brutalist minimalism with intentional chaos 🔥", timestamp: "2m ago", likes: 2847, comments: 183, reposts: 421, views: 48200, isPremium: false, hasImage: true, imageGradient: "from-cyan-500 via-blue-600 to-violet-700", hashtags: ["#Design", "#UI", "#Creative"], tips: 89, tipped: false, liked: false, reposted: false, bookmarked: false
  },
  {
    id: 2, userId: 5, text: "🧵 Thread: Why GPT-5 changes EVERYTHING about how we think about intelligence. Not just language. Not just reasoning. We're witnessing emergence at scale. Here's what nobody is talking about:", timestamp: "12m ago", likes: 8934, comments: 892, reposts: 2341, views: 234100, isPremium: false, hasImage: false, hashtags: ["#AI", "#GPT5", "#Intelligence"], tips: 234, tipped: false, liked: true, reposted: false, bookmarked: true
  },
  {
    id: 3, userId: 3, text: "🔒 PREMIUM ALPHA: The next 3 tokens that will 10x before Q2. Full analysis, on-chain data, whale wallet tracking included. This is the content that paid for my Lambo. Unlock for 5 tokens.", timestamp: "28m ago", likes: 1203, comments: 67, reposts: 89, views: 12400, isPremium: true, price: 5, hasImage: true, imageGradient: "from-orange-500 via-red-500 to-pink-600", hashtags: ["#Crypto", "#DeFi", "#Alpha"], tips: 156, tipped: true, liked: false, reposted: false, bookmarked: false
  },
  {
    id: 4, userId: 4, text: "Hot take: Most 'microservices' architectures are just distributed monoliths with extra networking overhead. The industry pendulum is swinging back to modular monoliths, and honestly? Good. Complexity for complexity's sake has to die.", timestamp: "1h ago", likes: 4521, comments: 341, reposts: 789, views: 89300, isPremium: false, hasImage: false, hashtags: ["#Engineering", "#Architecture", "#Microservices"], tips: 45, tipped: false, liked: false, reposted: true, bookmarked: false
  },
  {
    id: 5, userId: 1, text: "The future of social media isn't about MORE content. It's about BETTER signal-to-noise ratio. AI curation + user-controlled feeds + privacy-first architecture = the only model that survives the next decade. We're building it. Watch this space. 🌐", timestamp: "2h ago", likes: 6782, comments: 512, reposts: 1234, views: 156000, isPremium: false, hasImage: true, imageGradient: "from-violet-500 via-purple-600 to-fuchsia-700", hashtags: ["#NexusAI", "#Future", "#Privacy"], tips: 312, tipped: false, liked: true, reposted: false, bookmarked: true
  },
  {
    id: 6, userId: 5, text: "NEW RESEARCH: We trained a model that can predict protein folding AND drug interaction simultaneously. Manuscript dropping next week. This could accelerate drug discovery by 10-100x. Science is the best thing humans do.", timestamp: "3h ago", likes: 12400, comments: 1203, reposts: 3421, views: 412000, isPremium: false, hasImage: false, hashtags: ["#Science", "#AI", "#Medicine"], tips: 567, tipped: false, liked: false, reposted: false, bookmarked: false
  },
  {
    id: 7, userId: 2, text: "🎨 NEW DROP: Generative art collection #47 — 'Recursive Dreams'. Each piece is unique, never repeatable. Minting live now. 0.08 ETH. I spent 3 months fine-tuning this aesthetic. The detail work is insane.", timestamp: "4h ago", likes: 3201, comments: 287, reposts: 542, views: 67400, isPremium: true, price: 1, hasImage: true, imageGradient: "from-teal-500 via-cyan-600 to-blue-700", hashtags: ["#NFT", "#Art", "#GenerativeArt"], tips: 198, tipped: false, liked: true, reposted: false, bookmarked: false
  },
];

// ... (continua con il resto del codice)
