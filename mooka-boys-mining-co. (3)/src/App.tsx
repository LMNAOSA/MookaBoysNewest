import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MINING_NODES, PRODUCTS, Product, MiningNode } from "./data/miningData";
import MapCanvas from "./components/MapCanvas";
import JournalOverlay from "./components/JournalOverlay";
import SatchelCart from "./components/SatchelCart";

import mbmcLogo from "./assets/images/MBMCLogoWhite.svg";
import cozzaImg from "./assets/images/Cozza.jpg";
import mattImg from "./assets/images/Matt.jpg";
import matt2Img from "./assets/images/Matt2.jpg";
import minersImg from "./assets/images/LeeMatt-9.jpg";
import peopleImg from "./assets/images/LeeMatt-38.jpg";
import stoneImg from "./assets/images/MookaBoysWallet.png";
import minerHutImg from "./assets/images/Minerhut1.jpg";
import matrixImg from "./assets/images/DigitalMine.png";
import heroBg from "./assets/images/EromangaAnda.png";
import vehicleImg from "./assets/images/DigitalMine.png";

import { 
  ArrowLeft, 
  Box, 
  ShoppingBag, 
  Compass, 
  MapPin, 
  ShieldCheck, 
  Pickaxe, 
  Users, 
  BookOpen, 
  Globe, 
  Gem, 
  HeartHandshake, 
  Feather, 
  Layers, 
  ArrowRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react';

export default function App() {
  const [selectedNode, setSelectedNode] = useState<MiningNode | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSatchelOpen, setIsSatchelOpen] = useState(false);
  const [claimedIds, setClaimedIds] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Email subscription state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Navigation section refs
  const mapSectionRef = useRef<HTMLDivElement>(null);
  const storiesSectionRef = useRef<HTMLDivElement>(null);
  const fieldsSectionRef = useRef<HTMLDivElement>(null);
  const provenanceSectionRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    setMobileMenuOpen(false);
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNodeSelect = (node: MiningNode) => {
    setSelectedNode(node);
    setSelectedProduct(null);
  };

  const handleSelectNodeById = (id: string) => {
    const node = MINING_NODES.find(n => n.id === id);
    if (node) {
      setSelectedNode(node);
      setSelectedProduct(null);
    }
  };

  const handleClaimItem = (product: Product) => {
    if (!claimedIds.includes(product.id)) {
      setClaimedIds([...claimedIds, product.id]);
    }
  };

  const handleRemoveItem = (id: string) => {
    setClaimedIds(claimedIds.filter((itemId) => itemId !== id));
  };

  const handleClearSatchel = () => {
    setClaimedIds([]);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  const claimedProducts = claimedIds
    .map((id) => PRODUCTS[id])
    .filter(Boolean) as Product[];

  return (
    <div className="w-full min-h-screen bg-[#121212] font-sans text-[#F7F4EF] selection:bg-[#B8734A] selection:text-white">
      {/* ==========================================
          01. MAIN TOP NAVIGATION HEADER BAR
         ========================================== */}
      <header className="sticky top-0 z-40 w-full bg-[#121212]/95 backdrop-blur-md border-b border-[#B8734A]/30 transition-all">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          
          {/* Logo & Emblem */}
          <div 
            onClick={() => scrollToSection(mapSectionRef)}
            className="flex items-center gap-4 cursor-pointer group"
          >
            {/* Custom Rustic M Icon */}
            <div className="w-9 h-9 border border-[#B8734A] flex items-center justify-center bg-[#121212] group-hover:bg-[#B8734A] transition-colors">
              <span className="font-serif font-black text-xl text-[#B8734A] group-hover:text-[#121212] transition-colors">M</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg tracking-widest text-[#F7F4EF] uppercase leading-none">
                Mooka Boys
              </span>
              <span className="font-sans text-[10px] tracking-[0.25em] text-[#B8734A] uppercase mt-1">
                Mining Co.
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs tracking-[0.2em] uppercase font-medium">
            <button 
              onClick={() => scrollToSection(storiesSectionRef)} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              Stories
            </button>
            <button 
              onClick={() => scrollToSection(fieldsSectionRef)} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              Fields
            </button>
            <button 
              onClick={() => handleSelectNodeById("library")} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              Library
            </button>
            <button 
              onClick={() => handleSelectNodeById("trading-post")} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              Trading Post
            </button>
            <button 
              onClick={() => handleSelectNodeById("outfitters")} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              Outfitters
            </button>
            <button 
              onClick={() => handleSelectNodeById("partners")} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              Partners
            </button>
            <button 
              onClick={() => handleSelectNodeById("post-office")} 
              className="text-[#E7E1D6] hover:text-[#B8734A] transition-colors cursor-pointer"
            >
              About
            </button>
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSatchelOpen(true)}
              className="relative flex items-center gap-2.5 px-5 py-2.5 bg-[#A4683D] text-[#F2EBDD] hover:bg-[#D8C6A4] hover:text-[#1E2224] transition-all text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer shadow-sm rounded-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Satchel</span>
              {claimedIds.length > 0 && (
                <span className="w-5 h-5 bg-[#1E2224] text-[#F2EBDD] rounded-full text-[10px] flex items-center justify-center font-bold">
                  {claimedIds.length}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#F7F4EF] hover:text-[#B8734A] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#121212] border-b border-[#B8734A]/30 px-6 py-6 flex flex-col gap-4 text-xs tracking-widest uppercase font-medium"
            >
              <button 
                onClick={() => scrollToSection(storiesSectionRef)} 
                className="text-left py-2 border-b border-white/5 text-[#E7E1D6]"
              >
                Stories
              </button>
              <button 
                onClick={() => scrollToSection(fieldsSectionRef)} 
                className="text-left py-2 border-b border-white/5 text-[#E7E1D6]"
              >
                Fields
              </button>
              <button 
                onClick={() => { handleSelectNodeById("library"); setMobileMenuOpen(false); }} 
                className="text-left py-2 border-b border-white/5 text-[#E7E1D6]"
              >
                Library
              </button>
              <button 
                onClick={() => { handleSelectNodeById("trading-post"); setMobileMenuOpen(false); }} 
                className="text-left py-2 border-b border-white/5 text-[#E7E1D6]"
              >
                Trading Post
              </button>
              <button 
                onClick={() => { handleSelectNodeById("outfitters"); setMobileMenuOpen(false); }} 
                className="text-left py-2 border-b border-white/5 text-[#E7E1D6]"
              >
                Outfitters
              </button>
              <button 
                onClick={() => { handleSelectNodeById("partners"); setMobileMenuOpen(false); }} 
                className="text-left py-2 border-b border-white/5 text-[#E7E1D6]"
              >
                Partners
              </button>
              <button 
                onClick={() => { handleSelectNodeById("post-office"); setMobileMenuOpen(false); }} 
                className="text-left py-2 text-[#E7E1D6]"
              >
                About
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==========================================
          02. HERO / EXPLORABLE TOWN MAP SECTION
         ========================================== */}
      <section ref={mapSectionRef} className="relative w-full h-[78vh] md:h-[88vh] bg-survey-texture border-b border-[#A4683D]/30 overflow-hidden">
        {/* Interactive Map Canvas */}
        <MapCanvas
          onNodeSelect={handleNodeSelect}
          selectedNode={selectedNode}
        />

        {/* Sleek Survey Chart Title Badge (No bulky background box) */}
        <div className="absolute top-6 left-6 z-10 pointer-events-none">
          <div className="bg-[#1E2224]/90 backdrop-blur-md px-3.5 py-2 rounded-xs border border-[#A4683D]/40 shadow-lg flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#A4683D] animate-pulse" />
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A4683D] block font-bold leading-none mb-0.5">
                Andamooka // Survey Chart
              </span>
              <span className="font-serif text-sm font-extrabold uppercase text-[#F2EBDD] tracking-wider leading-none">
                Welcome to Andamooka
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sleek Horizontal Town Index Strip (Below Map, Unobtrusive) */}
      <div className="bg-[#1E2224] border-b border-[#A4683D]/40 px-6 py-2.5 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 min-w-max">
          <span className="font-mono text-[10px] text-[#A4683D] uppercase tracking-widest font-bold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A4683D]" />
            Town Index //
          </span>
          <div className="flex items-center gap-1.5">
            {MINING_NODES.map((node, i) => (
              <button
                key={node.id}
                onClick={() => handleSelectNodeById(node.id)}
                className="px-2.5 py-1 bg-white/5 border border-white/10 text-[#F2EBDD]/80 hover:bg-[#A4683D] hover:text-[#1E2224] hover:border-[#A4683D] transition-all text-[9px] uppercase tracking-widest font-bold cursor-pointer rounded-xs flex items-center gap-1.5"
              >
                <span className="text-[#A4683D] group-hover:text-[#1E2224] font-mono">{i + 1 < 10 ? `0${i+1}` : i+1}</span>
                <span>{node.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ==========================================
          03. EDITORIAL HERO BANNER WITH TORN EDGES & TEXTURE
         ========================================== */}
      <section className="relative w-full bg-[#1E2224] bg-charcoal-texture border-b border-[#A4683D]/30 overflow-hidden min-h-[550px] flex items-center torn-iron-edge-top">
        <div className="absolute inset-0 z-0 opacity-45">
          <img 
            src={heroBg} 
            alt="Andamooka Outback" 
            className="w-full h-full object-cover filter contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E2224] via-[#1E2224]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="font-mono text-xs text-[#A4683D] uppercase tracking-[0.3em] font-semibold">
              Provenance & Craftsmanship
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-extrabold text-[#F2EBDD] leading-[1.02] tracking-tight">
              Real people.<br />
              Real stories.<br />
              <span className="text-[#A4683D] italic font-normal">Real opal.</span>
            </h1>
            <p className="font-sans text-base md:text-lg text-[#D8C6A4]/90 max-w-xl font-light leading-relaxed">
              From Andamooka to the world. Honouring the land, the legacy and every stone extracted with sweat and integrity.
            </p>
            <div className="pt-4">
              <button
                onClick={() => scrollToSection(mapSectionRef)}
                className="px-8 py-4 bg-[#A4683D] text-[#1E2224] hover:bg-[#F2EBDD] transition-all text-xs font-bold uppercase tracking-[0.25em] flex items-center gap-3 cursor-pointer shadow-lg rounded-xs tactile-btn"
              >
                <span>Explore The Town Map</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stamped Provenance Seal Badge */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-48 h-48 md:w-60 md:h-60 rounded-full border-2 border-dashed border-[#A4683D]/60 flex flex-col items-center justify-center p-6 text-center rotate-6 hover:rotate-0 transition-transform duration-700 bg-[#1E2224]/80 backdrop-blur-md shadow-2xl">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#A4683D] mb-1 font-bold">Authentic</span>
              <span className="font-serif font-extrabold text-2xl text-[#F2EBDD] tracking-widest uppercase">ANDAMOOKA</span>
              <span className="font-mono text-[10px] text-[#3E7D91] tracking-widest my-1 font-semibold">MB • SA</span>
              <span className="font-sans text-[8px] uppercase tracking-[0.25em] text-[#D8C6A4]/70">South Australia</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          04. EDITORIAL STORIES & ICONOGRAPHY GRID WITH SURVEY TEXTURES
         ========================================== */}
      <section ref={storiesSectionRef} className="w-full bg-[#D8C6A4] bg-sandstone-texture text-[#1E2224] py-24 md:py-32 border-b border-[#1E2224]/15 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#1E2224]/20 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#A4683D] block mb-2 font-bold">
                Archives & Field Chronicles
              </span>
              <h2 className="font-serif text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#1E2224]">
                The Chapters
              </h2>
            </div>
            <p className="font-sans text-sm text-[#35312D] max-w-md leading-relaxed font-medium">
              Every card connects directly to a real location, person, or geological discovery in Andamooka.
            </p>
          </div>

          {/* 3 Story Cards + Iconography Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Card 1: The Miners */}
            <div 
              onClick={() => handleSelectNodeById("library")}
              className="lg:col-span-3 rugged-paper-card p-6 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-full aspect-[4/3] bg-[#1E2224] overflow-hidden mb-6 rounded-xs relative">
                  <img src={minersImg} alt="Stories" className="w-full h-full object-cover filter contrast-115 group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 bg-[#1E2224]/90 text-[#F2EBDD] font-mono text-[8px] uppercase tracking-widest px-2.5 py-1">
                    Chronicle // 01
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold uppercase mb-2 group-hover:text-[#A4683D] transition-colors text-[#1E2224]">
                  Stories
                </h3>
                <p className="font-sans text-xs text-[#35312D] leading-relaxed mb-6">
                  The backbone of Andamooka. Men and women working underground in blistering heat.
                </p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A4683D] group-hover:translate-x-1.5 transition-transform">
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2: The People */}
            <div 
              onClick={() => handleSelectNodeById("library")}
              className="lg:col-span-3 rugged-paper-card p-6 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-full aspect-[4/3] bg-[#1E2224] overflow-hidden mb-6 rounded-xs relative">
                  <img src={peopleImg} alt="The People" className="w-full h-full object-cover filter contrast-115 group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 bg-[#1E2224]/90 text-[#F2EBDD] font-mono text-[8px] uppercase tracking-widest px-2.5 py-1">
                    Chronicle // 02
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold uppercase mb-2 group-hover:text-[#A4683D] transition-colors text-[#1E2224]">
                  The People
                </h3>
                <p className="font-sans text-xs text-[#35312D] leading-relaxed mb-6">
                  Families. Pioneers. Generations bound by a shared sense of independence and soil.
                </p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A4683D] group-hover:translate-x-1.5 transition-transform">
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 3: The History */}
            <div 
              onClick={() => handleSelectNodeById("library")}
              className="lg:col-span-3 rugged-paper-card p-6 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-full aspect-[4/3] bg-[#1E2224] overflow-hidden mb-6 rounded-xs relative">
                  <img src={minerHutImg} alt="The History" className="w-full h-full object-cover filter contrast-115 group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 bg-[#1E2224]/90 text-[#F2EBDD] font-mono text-[8px] uppercase tracking-widest px-2.5 py-1">
                    Chronicle // 03
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold uppercase mb-2 group-hover:text-[#A4683D] transition-colors text-[#1E2224]">
                  The History
                </h3>
                <p className="font-sans text-xs text-[#35312D] leading-relaxed mb-6">
                  Over a century of Outback mining heritage, hand-staked claims, and legendary discoveries in the South Australian dirt.
                </p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A4683D] group-hover:translate-x-1.5 transition-transform">
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Iconography Heritage Panel */}
            <div className="lg:col-span-3 bg-[#1E2224] bg-iron-ore-texture text-[#F2EBDD] p-6 flex flex-col justify-between border border-[#A4683D]/40 shadow-xl rounded-xs">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#A4683D] block mb-4 font-bold">
                  Iconography
                </span>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <Compass className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Provenance</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <MapPin className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Location</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <BookOpen className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">History</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <Pickaxe className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Mining</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <ShieldCheck className="w-5 h-5 text-[#3E7D91] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Authenticity</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <Users className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">People</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <Globe className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Maps</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <Gem className="w-5 h-5 text-[#3E7D91] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Stones</span>
                  </div>
                  <div className="p-2.5 border border-white/10 bg-[#121212]/40 flex flex-col items-center hover:border-[#A4683D] transition-colors">
                    <Feather className="w-5 h-5 text-[#A4683D] mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-[#D8C6A4]">Stories</span>
                  </div>
                </div>
              </div>
              <p className="font-sans text-[10px] text-[#D8C6A4]/70 leading-relaxed mt-6 border-t border-white/10 pt-4">
                Hand-crafted icons with an enduring Outback industrial feel.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================
          05. PROVENANCE RECORD SYSTEM WITH RUGGED BORDERS
         ========================================== */}
      <section ref={provenanceSectionRef} className="w-full bg-[#1E2224] bg-charcoal-texture text-[#F2EBDD] py-24 md:py-32 border-b border-white/10 relative torn-paper-edge-top">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Provenance Story */}
          <div className="lg:col-span-7 bg-[#F2EBDD] bg-survey-texture text-[#1E2224] p-8 md:p-14 relative overflow-hidden rugged-border shadow-2xl rounded-xs">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#A4683D] block mb-2 font-bold">
              Provenance Ledger // Verified Blueprint
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-extrabold uppercase mb-6 leading-tight tracking-tight">
              Every stone<br />has a story.
            </h2>
            <p className="font-sans text-base text-[#35312D] leading-relaxed mb-8 max-w-lg font-medium">
              From the moment it's found, every opal is tracked, recorded and respected. Our provenance system ensures authenticity, transparency and trust.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-6 border-t border-[#1E2224]/15">
              <button
                onClick={() => handleSelectNodeById("library")}
                className="px-6 py-3.5 bg-[#1E2224] text-[#F2EBDD] hover:bg-[#A4683D] hover:text-[#1E2224] transition-all text-xs font-bold uppercase tracking-widest cursor-pointer shadow-md rounded-xs tactile-btn"
              >
                Learn About Our System →
              </button>

              {/* Stamped Provenance Seal */}
              <div className="flex items-center gap-3 bg-[#D8C6A4] px-4 py-2.5 border border-[#1E2224]/30 shadow-inner">
                <div className="w-11 h-11 rounded-full bg-[#1E2224] overflow-hidden p-0.5 flex-shrink-0 border border-[#A4683D]">
                  <img src={matrixImg} alt="Verified Opal" className="w-full h-full object-cover rounded-full" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#A4683D] font-bold">PROVENANCE</span>
                  <span className="font-serif font-extrabold text-xs uppercase text-[#1E2224]">MOOKA BOYS VERIFIED</span>
                  <span className="font-sans text-[8px] text-[#35312D] font-semibold">ANDAMOOKA SA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Provenance Record Timeline */}
          <div className="lg:col-span-5 bg-[#121212] bg-iron-ore-texture border border-[#A4683D]/40 p-8 md:p-12 space-y-8 shadow-2xl rounded-xs relative">
            <h3 className="font-serif font-extrabold text-lg uppercase tracking-widest text-[#F2EBDD] pb-4 border-b border-white/10 flex items-center justify-between">
              <span>Provenance Record</span>
              <span className="font-mono text-[10px] text-[#3E7D91]">ID // AM-00247</span>
            </h3>

            <div className="space-y-6 relative pl-6 border-l-2 border-[#A4683D]">
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#A4683D] border-2 border-[#121212]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A4683D] block font-bold">Found</span>
                <p className="font-serif text-lg font-bold text-[#F2EBDD]">Andamooka, 1970s</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#A4683D] border-2 border-[#121212]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A4683D] block font-bold">Mined By</span>
                <p className="font-serif text-lg font-bold text-[#F2EBDD]">Colin 'Cosser' Kathagen</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#A4683D] border-2 border-[#121212]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A4683D] block font-bold">Owned By</span>
                <p className="font-serif text-lg font-bold text-[#F2EBDD]">The Kathagen Family</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#3E7D91] border-2 border-[#121212]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#3E7D91] block font-bold">Authenticated</span>
                <p className="font-serif text-lg font-bold text-[#F2EBDD]">Mooka Boys Mining Co. 2024</p>
              </div>
            </div>

            <button
              onClick={() => handleSelectNodeById("trading-post")}
              className="w-full py-4 border-2 border-[#A4683D] text-[#A4683D] hover:bg-[#A4683D] hover:text-[#1E2224] transition-all text-xs font-bold uppercase tracking-[0.25em] cursor-pointer shadow-lg rounded-xs tactile-btn"
            >
              View Full Record →
            </button>
          </div>

        </div>
      </section>

      {/* ==========================================
          06. OPAL FIELDS MAP STRIP WITH SURVEY GRID
         ========================================== */}
      <section ref={fieldsSectionRef} className="w-full bg-[#1E2224] bg-charcoal-texture py-24 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#A4683D] block mb-2 font-bold">
                Opal Fields // Survey Coordinates
              </span>
              <h2 className="font-serif text-4xl md:text-6xl font-extrabold uppercase text-[#F2EBDD] tracking-tight">
                Explore the opal fields.
              </h2>
            </div>
            <p className="font-sans text-xs text-[#D8C6A4]/80 max-w-md font-medium">
              Discover the unique character of each historic field around Andamooka. Hand-staked claims dating back generations.
            </p>
          </div>

          {/* Interactive Field Coordinates Strip */}
          <div className="bg-[#121212] bg-iron-ore-texture border border-[#A4683D]/30 p-8 relative overflow-hidden shadow-2xl rounded-xs">
            {/* Background Survey Grid Pattern */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#A4683D_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { name: "GERMAN GULLY", coords: "30.432° S, 137.151° E" },
                { name: "HARD HILL", coords: "30.441° S, 137.168° E" },
                { name: "MONARCH", coords: "30.458° S, 137.180° E" },
                { name: "NORTH RIDGE", coords: "30.420° S, 137.142° E" },
                { name: "TOM'S WORKING", coords: "30.465° S, 137.155° E" },
                { name: "RAINBOW VALLEY", coords: "30.478° S, 137.192° E" },
              ].map((field, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelectNodeById("cozzas-place")}
                  className="p-4 bg-[#1E2224]/80 border border-white/10 hover:border-[#A4683D] transition-all cursor-pointer group flex flex-col justify-between shadow-md hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#A4683D] group-hover:bg-[#3E7D91] transition-colors" />
                    <span className="font-mono text-[9px] text-white/50 font-bold">0{idx + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-serif font-extrabold text-sm uppercase group-hover:text-[#A4683D] transition-colors mb-1 text-[#F2EBDD]">
                      {field.name}
                    </h4>
                    <span className="font-mono text-[9px] text-[#D8C6A4]/60 block font-medium">
                      {field.coords}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          07. BRAND PILLARS / VALUES STRIP WITH TORN EDGES
         ========================================== */}
      <section className="w-full bg-[#F2EBDD] bg-survey-texture text-[#1E2224] py-24 border-b border-[#1E2224]/15 relative torn-paper-edge-top">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <div className="w-12 h-12 border border-[#1E2224]/30 flex items-center justify-center bg-[#D8C6A4] shadow-sm">
              <Layers className="w-6 h-6 text-[#A4683D]" />
            </div>
            <h3 className="font-serif text-lg font-extrabold uppercase text-[#1E2224]">Respect The Land</h3>
            <p className="font-sans text-xs text-[#35312D] leading-relaxed font-medium">
              We give back more than we take. Restoring field sites with environmental care and deep reverence.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 border border-[#1E2224]/30 flex items-center justify-center bg-[#D8C6A4] shadow-sm">
              <BookOpen className="w-6 h-6 text-[#A4683D]" />
            </div>
            <h3 className="font-serif text-lg font-extrabold uppercase text-[#1E2224]">Honour The People</h3>
            <p className="font-sans text-xs text-[#35312D] leading-relaxed font-medium">
              We keep their stories alive. Recording the oral histories and legacy of Outback pioneers.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 border border-[#1E2224]/30 flex items-center justify-center bg-[#D8C6A4] shadow-sm">
              <HeartHandshake className="w-6 h-6 text-[#A4683D]" />
            </div>
            <h3 className="font-serif text-lg font-extrabold uppercase text-[#1E2224]">Build The Future</h3>
            <p className="font-sans text-xs text-[#35312D] leading-relaxed font-medium">
              Creating value for generations. Supporting local Andamooka infrastructure and community.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 border border-[#1E2224]/30 flex items-center justify-center bg-[#D8C6A4] shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#3E7D91]" />
            </div>
            <h3 className="font-serif text-lg font-extrabold uppercase text-[#1E2224]">Authenticity Always</h3>
            <p className="font-sans text-xs text-[#35312D] leading-relaxed font-medium">
              Real provenance. Real trust. Verified directly from mine shaft to collector with scientific integrity.
            </p>
          </div>

        </div>
      </section>

      {/* ==========================================
          08. COZZA'S PLACE & MATT'S PLACE SPLIT SHOWCASE
         ========================================== */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 border-b border-white/10">
        {/* Cozza's Place Card */}
        <div 
          onClick={() => handleSelectNodeById("cozzas-place")}
          className="relative min-h-[450px] md:min-h-[550px] flex items-end p-8 md:p-14 group cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-white/15"
        >
          <img 
            src={cozzaImg} 
            alt="Cozza's Place" 
            className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E2224] via-[#1E2224]/50 to-transparent" />
          <div className="relative z-10 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#A4683D] block font-bold">
              Mining & Knowledge // Chapter 01
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-extrabold uppercase text-[#F2EBDD] group-hover:text-[#A4683D] transition-colors">
              Cozza's Place
            </h2>
          </div>
        </div>

        {/* Matt's Place Card */}
        <div 
          onClick={() => handleSelectNodeById("matts-place")}
          className="relative min-h-[450px] md:min-h-[550px] flex items-end p-8 md:p-14 group cursor-pointer overflow-hidden"
        >
          <img 
            src={mattImg} 
            alt="Matt's Place" 
            className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E2224] via-[#1E2224]/50 to-transparent" />
          <div className="relative z-10 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#A4683D] block font-bold">
              Founder // Chapter 02
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-extrabold uppercase text-[#F2EBDD] group-hover:text-[#A4683D] transition-colors">
              Matt's Place
            </h2>
          </div>
        </div>
      </section>

      {/* ==========================================
          09. AUTHENTIC TACTILE FOOTER SECTION
         ========================================== */}
      <footer className="w-full relative overflow-hidden">
        
        {/* TOP DARK LEATHER & IRON ORE SECTION WITH SURVEY MAP LINES */}
        <div className="w-full bg-[#1A1816] bg-iron-ore-texture bg-survey-map-lines text-[#F7F4EF] py-14 px-6 md:px-12 relative border-t border-[#A4683D]/30">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            
            {/* Pillar 1: Respect The Land */}
            <div className="flex flex-col items-center text-center p-6 lg:px-8 space-y-3">
              <div className="w-12 h-12 rounded-full border border-[#A4683D]/50 flex items-center justify-center text-[#A4683D] bg-[#121212]/40 mb-1">
                {/* Custom Tree Icon */}
                <svg className="w-6 h-6 stroke-[#A4683D]" viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 18V10M12 10L9 7M12 10L15 7M12 14L8 11M12 14L16 11" strokeLinecap="round" />
                </svg>
              </div>
              <h4 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#A4683D]">
                Respect The Land
              </h4>
              <p className="font-sans text-xs text-[#F2EBDD]/80 max-w-[22ch]">
                We give back more than we take.
              </p>
            </div>

            {/* Pillar 2: Honour The People */}
            <div className="flex flex-col items-center text-center p-6 lg:px-8 space-y-3">
              <div className="w-12 h-12 rounded-full border border-[#A4683D]/50 flex items-center justify-center text-[#A4683D] bg-[#121212]/40 mb-1">
                <BookOpen className="w-5 h-5 text-[#A4683D]" />
              </div>
              <h4 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#A4683D]">
                Honour The People
              </h4>
              <p className="font-sans text-xs text-[#F2EBDD]/80 max-w-[22ch]">
                We keep their stories alive.
              </p>
            </div>

            {/* Pillar 3: Build The Future */}
            <div className="flex flex-col items-center text-center p-6 lg:px-8 space-y-3">
              <div className="w-12 h-12 rounded-full border border-[#A4683D]/50 flex items-center justify-center text-[#A4683D] bg-[#121212]/40 mb-1">
                <ShieldCheck className="w-5 h-5 text-[#A4683D]" />
              </div>
              <h4 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#A4683D]">
                Build The Future
              </h4>
              <p className="font-sans text-xs text-[#F2EBDD]/80 max-w-[22ch]">
                Creating value for generations.
              </p>
            </div>

            {/* Pillar 4: Authenticity Always */}
            <div className="flex flex-col items-center text-center p-6 lg:px-8 space-y-3">
              <div className="w-12 h-12 rounded-full border border-[#A4683D]/50 flex items-center justify-center text-[#A4683D] bg-[#121212]/40 mb-1">
                <Pickaxe className="w-5 h-5 text-[#A4683D]" />
              </div>
              <h4 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#A4683D]">
                Authenticity Always
              </h4>
              <p className="font-sans text-xs text-[#F2EBDD]/80 max-w-[22ch]">
                Real provenance. Real trust.
              </p>
            </div>

          </div>
        </div>

        {/* TORN DECKLE PAPER EDGE TRANSITION */}
        <div className="w-full h-8 bg-survey-texture relative z-10 -mt-1 overflow-hidden pointer-events-none">
          <svg className="w-full h-10 -mt-2" viewBox="0 0 1200 30" preserveAspectRatio="none" fill="#F2EBDD">
            <path d="M0 0 L0 18 Q 30 25, 60 12 T 120 20 T 180 10 T 240 24 T 300 14 T 360 27 T 420 16 T 480 22 T 540 12 T 600 26 T 660 14 T 720 24 T 780 17 T 840 27 T 900 13 T 960 22 T 1020 10 T 1080 26 T 1140 14 L 1200 28 L 1200 0 Z" />
          </svg>
        </div>

        {/* BOTTOM AGED SURVEY PAPER PARCHMENT FOOTER */}
        <div className="w-full bg-survey-texture text-[#1E2224] pt-4 pb-16 px-6 md:px-12 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Join The Journey Email Form */}
            <div className="lg:col-span-4 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold text-[#35312D] block">
                JOIN THE JOURNEY
              </span>
              <p className="font-sans text-xs text-[#35312D]/80 font-medium">
                Get stories, early access and updates.
              </p>

              {subscribed ? (
                <div className="p-3 border border-[#1E2224] bg-white/40 font-mono text-[10px] uppercase tracking-widest text-[#1E2224]">
                  ✓ Subscribed to Andamooka Dispatches.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center pt-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-4 py-2.5 bg-white/50 border border-[#1E2224] border-r-0 text-[#1E2224] placeholder-[#35312D]/50 text-xs font-sans focus:outline-none w-full max-w-[220px]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 border border-[#1E2224] bg-transparent text-[#1E2224] hover:bg-[#1E2224] hover:text-[#F2EBDD] transition-colors text-xs font-sans font-bold uppercase tracking-widest cursor-pointer whitespace-nowrap"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              )}
            </div>

            {/* Center: Expedition Vehicle Sketch Illustration */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-64 md:w-80 h-auto filter contrast-125 sepia-[0.15] opacity-90">
                <img src={vehicleImg} alt="Mooka Boys Outback Land Rover" className="w-full h-auto object-contain mix-blend-multiply" />
              </div>
            </div>

            {/* Right: Brand Title & Social Icons */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between space-y-4 text-left lg:text-right">
              <div>
                <h3 className="font-serif font-extrabold text-xl md:text-2xl uppercase tracking-widest text-[#1E2224] leading-tight">
                  MOOKA BOYS
                </h3>
                <h4 className="font-serif font-bold text-sm uppercase tracking-widest text-[#35312D] opacity-90">
                  MINING CO.
                </h4>
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#35312D]/70 mt-2">
                  ANDAMOOKA, SOUTH AUSTRALIA
                </p>
              </div>

              {/* Social Media Links */}
              <div className="flex items-center space-x-4 pt-2">
                <a href="#" className="w-8 h-8 rounded-full border border-[#1E2224]/30 hover:border-[#1E2224] flex items-center justify-center text-[#1E2224] hover:text-[#A4683D] transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-[#1E2224]/30 hover:border-[#1E2224] flex items-center justify-center text-[#1E2224] hover:text-[#A4683D] transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-[#1E2224]/30 hover:border-[#1E2224] flex items-center justify-center text-[#1E2224] hover:text-[#A4683D] transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>

      </footer>

      {/* ==========================================
          10. MODALS & OVERLAYS (SATCHEL & JOURNALS)
         ========================================== */}

      {/* Selected Location Journal Overlay Drawer */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 w-full h-full bg-survey-texture"
          >
            <JournalOverlay
              node={selectedNode}
              onClose={() => {
                setSelectedNode(null);
                setSelectedProduct(null);
              }}
              onClaimItem={handleClaimItem}
              claimedIds={claimedIds}
              selectedProduct={selectedProduct}
              setSelectedProduct={setSelectedProduct}
              onProductSelectDirect={setSelectedProduct}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Satchel Cart Drawer */}
      <AnimatePresence>
        {isSatchelOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md h-full shadow-2xl"
          >
            <SatchelCart
              isOpen={isSatchelOpen}
              onClose={() => setIsSatchelOpen(false)}
              claimedItems={claimedProducts}
              onRemoveItem={handleRemoveItem}
              onClearSatchel={handleClearSatchel}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

