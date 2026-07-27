import React, { useRef, useState, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OpalPointCloud } from './OpalPointCloud';
import { downloadWhitepaper } from '../lib/generateDocument';
import { ArrowLeft, Box } from 'lucide-react';

interface ProvidenceOSOverlayProps {
  onClose: () => void;
}

export default function ProvidenceOSOverlay({ onClose }: ProvidenceOSOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      await downloadWhitepaper();
    } catch (error) {
      console.error("Failed to generate document", error);
    } finally {
      setIsDownloading(false);
    }
  };

  // Track scroll position within Providence OS container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ["#121212", "#242220", "#0B1418", "#0a0f12", "#F7F4EF"]
  );

  const textColor = useTransform(
    scrollYProgress,
    [0, 0.75, 0.85, 1],
    ["#F7F4EF", "#F7F4EF", "#121212", "#121212"]
  );

  const objectScale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [1, 1.5, 2, 3, 0]);
  const objectOpacity = useTransform(scrollYProgress, [0, 0.75, 0.9, 1], [1, 0.8, 0, 0]);
  const objectBlur = useTransform(scrollYProgress, [0, 0.25, 0.5], ["blur(0px)", "blur(2px)", "blur(8px)"]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8], [0, 0.3, 0.3, 0]);

  // Strata Layer Opacities
  const surfaceOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const discoveryOpacity = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [0, 1, 0]);
  const structureOpacity = useTransform(scrollYProgress, [0.35, 0.45, 0.55], [0, 1, 0]);
  const originOpacity = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
  const truthOpacity = useTransform(scrollYProgress, [0.8, 0.95], [0, 1]);

  // Strata Layer Positions Y
  const surfaceY = useTransform(scrollYProgress, [0, 0.15], [0, -100]);
  const discoveryY = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [100, 0, -100]);
  const structureY = useTransform(scrollYProgress, [0.35, 0.45, 0.55], [100, 0, -100]);
  const originY = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [100, 0, -100]);
  const truthY = useTransform(scrollYProgress, [0.8, 0.95], [100, 0]);

  return (
    <motion.div
      key="providence-os"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#121212]"
    >
      {/* Top Return Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between bg-[#121212]/90 backdrop-blur-md border-b border-white/10">
        <button
          onClick={onClose}
          className="flex items-center gap-3 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-sans text-xs uppercase tracking-widest transition-colors rounded cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Web Experience</span>
        </button>
        
        <div className="flex items-center gap-3 text-white/70 font-serif text-sm tracking-widest uppercase">
          <Box className="w-4 h-4 text-[#B8734A]" />
          <span>Providence OS Demonstration</span>
        </div>
      </div>

      {/* Providence OS 3D Artifact Scroll Story */}
      <motion.div 
        ref={containerRef} 
        className="relative w-full h-[600vh] selection:bg-black/10 font-sans pt-16"
        style={{ backgroundColor, color: textColor }}
      >
        {/* Fixed Viewport */}
        <div className="fixed inset-0 w-full h-screen overflow-hidden flex items-center justify-center pointer-events-none">
          
          {/* Central Artifact Point Cloud */}
          <motion.div 
            className="absolute z-10 w-96 h-96 md:w-[600px] md:h-[600px] flex items-center justify-center pointer-events-none"
            style={{ 
              scale: objectScale, 
              opacity: objectOpacity,
              filter: objectBlur,
            }}
          >
            <div className="w-full h-full rounded-full overflow-hidden" style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 0 40px rgba(255,255,255,0.05)", background: "radial-gradient(circle at center, rgba(30, 34, 36, 0.4), transparent)" }}>
              <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
                <ambientLight intensity={1} />
                <Suspense fallback={null}>
                  <OpalPointCloud url="/City of Onkaparinga.ply" />
                </Suspense>
              </Canvas>
            </div>
          </motion.div>

          {/* Data Grid Overlay */}
          <motion.div 
            className="absolute inset-0 z-0"
            style={{ 
              opacity: gridOpacity,
              backgroundImage: "linear-gradient(rgba(242, 235, 221, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(242, 235, 221, 0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />

          {/* --- STRATA LAYERS --- */}
          {/* 1. Surface */}
          <motion.div 
            className="absolute z-20 flex flex-col items-center text-center max-w-xl px-6"
            style={{ opacity: surfaceOpacity, y: surfaceY }}
          >
            <p className="tracking-[0.2em] text-xs uppercase text-[#B8734A] mb-4 font-semibold">Artifact 042</p>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Andamooka Matrix</h1>
            <p className="text-lg opacity-80 font-light">Scroll to excavate</p>
            <div className="w-[1px] h-16 bg-[#B8734A] mx-auto mt-8 opacity-50" />
          </motion.div>

          {/* 2. Discovery */}
          <motion.div 
            className="absolute z-20 flex flex-col items-center text-center max-w-xl px-6"
            style={{ opacity: discoveryOpacity, y: discoveryY }}
          >
            <p className="tracking-[0.2em] text-xs uppercase text-[#B8734A] mb-4 font-semibold">The Extraction</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-12 leading-tight">14 Meters Below</h2>
            <div className="flex space-x-16 opacity-90 text-sm">
              <div className="flex flex-col items-center">
                <span className="uppercase text-[10px] tracking-widest mb-2 opacity-50">Miner</span>
                <span className="font-serif italic text-lg">Cozza</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="uppercase text-[10px] tracking-widest mb-2 opacity-50">Claim</span>
                <span className="font-serif italic text-lg">Lunatic Hill</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="uppercase text-[10px] tracking-widest mb-2 opacity-50">Tool</span>
                <span className="font-serif italic text-lg">Jackhammer</span>
              </div>
            </div>
          </motion.div>

          {/* 3. Structure */}
          <motion.div 
            className="absolute z-20 flex flex-col items-center text-center max-w-xl px-6"
            style={{ opacity: structureOpacity, y: structureY }}
          >
            <p className="tracking-[0.2em] text-xs uppercase text-[#4FD1C5] mb-4 font-semibold">The Anatomy</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Carbon & Silica</h2>
            <p className="text-lg opacity-80 font-light max-w-md leading-relaxed">
              Not a stone, but a sponge. Millions of microscopic spheres stacked in perfect alignment, bending light itself.
            </p>
          </motion.div>

          {/* 4. Origin */}
          <motion.div 
            className="absolute z-20 flex flex-col items-center text-center max-w-xl px-6"
            style={{ opacity: originOpacity, y: originY }}
          >
            <p className="tracking-[0.2em] text-xs uppercase text-[#5C6958] mb-4 font-semibold">The Genesis</p>
            <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">110 Million Years</h2>
            <p className="text-lg opacity-80 font-light max-w-md leading-relaxed">
              Before it was stone, it was water. The shallow Eromanga Sea, slowly retreating, leaving the memory of the ocean locked in the earth.
            </p>
          </motion.div>

          {/* 5. Truth */}
          <motion.div 
            className="absolute z-20 flex flex-col items-center text-center max-w-2xl px-6"
            style={{ opacity: truthOpacity, y: truthY }}
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight text-[#121212]">
              You are not buying a gemstone.
              <br />
              <span className="text-2xl md:text-4xl italic font-light mt-6 block opacity-70">
                You are acquiring a chapter of time.
              </span>
            </h2>
            <button 
              onClick={onClose}
              className="pointer-events-auto mt-12 px-10 py-5 border border-[#121212] text-[#121212] uppercase tracking-widest text-xs font-semibold hover:bg-[#121212] hover:text-[#F7F4EF] transition-colors duration-500 cursor-pointer"
            >
              Return To Experience
            </button>
          </motion.div>

          {/* Depth Indicator */}
          <div className="absolute left-8 bottom-8 flex flex-col items-center opacity-40 mix-blend-difference text-white">
            <motion.div 
              className="w-[1px] bg-white mb-4 origin-bottom"
              style={{ height: 100, scaleY: scrollYProgress }}
            />
            <span className="text-[10px] tracking-widest uppercase rotate-180 font-semibold" style={{ writingMode: 'vertical-rl' }}>Depth</span>
          </div>

          {/* Download Whitepaper */}
          <div className="absolute right-8 bottom-8 z-50 pointer-events-auto mix-blend-difference">
            <button 
              onClick={handleDownload}
              disabled={isDownloading}
              className="text-white opacity-40 hover:opacity-100 transition-opacity duration-300 text-[10px] tracking-widest uppercase font-semibold flex items-center space-x-2 disabled:opacity-20 cursor-pointer"
            >
              <span>{isDownloading ? 'Generating...' : 'Read Whitepaper'}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
}
