import React, { useRef, useEffect, useState, useCallback } from "react";
import { MINING_NODES, MiningNode } from "../data/miningData";
import { 
  Compass, ZoomIn, ZoomOut, Maximize2, Navigation, MapPin, Layers, Pickaxe, 
  ShieldCheck, ArrowRight, Sparkles, Globe, Tag, Landmark, Gem, Home, 
  Shirt, BookOpen, Mail, Users, PenTool, Award 
} from "lucide-react";

import aerialMapImg from "../assets/images/Mooka High 45 3D.png";
import eromangaMapImg from "../assets/images/EromangaAnda.png";
import digitalMineImg from "../assets/images/DigitalMine.png";
import xIconSvg from "../assets/images/X.svg";

const Building3D = ({ id, isHovered, isSelected }: { id: string; isHovered: boolean; isSelected: boolean }) => {
  const glowClass = isHovered || isSelected 
    ? "filter drop-shadow-[0_0_16px_rgba(164,104,61,0.95)] scale-110 -translate-y-1 z-30" 
    : "filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)] hover:-translate-y-0.5";

  // Base architectural drafting style: Thin, precise, blackened steel & burnished copper wireframe on survey paper
  switch (id) {
    case "matts-place":
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 md:w-16 md:h-16 transition-all duration-300 ${glowClass}`}>
          {/* Ground datum shadow & survey ring */}
          <ellipse cx="32" cy="54" rx="20" ry="8" fill="rgba(0,0,0,0.6)" />
          <ellipse cx="32" cy="54" rx="18" ry="7" fill="none" stroke="#A4683D" strokeWidth="0.5" strokeDasharray="2,2" />
          {/* Architectural isometric studio structure */}
          <polygon points="32,20 12,32 12,48 32,36" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,20 52,32 52,48 32,36" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,10 52,22 32,34 12,22" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Technical drafting louvers & glass */}
          <line x1="20" y1="36" x2="20" y2="44" stroke="#D8C6A4" strokeWidth="0.75" />
          <line x1="26" y1="33" x2="26" y2="41" stroke="#D8C6A4" strokeWidth="0.75" />
          <polygon points="36,28 48,35 48,43 36,36" fill="#A4683D" opacity="0.8" />
          {/* Survey mast & crosshairs */}
          <line x1="32" y1="10" x2="32" y2="2" stroke="#1E2224" strokeWidth="1.5" />
          <circle cx="32" cy="2" r="1.5" fill="#A4683D" />
          <line x1="12" y1="54" x2="52" y2="54" stroke="#A4683D" strokeWidth="0.5" opacity="0.5" />
        </svg>
      );
    case "cozzas-place":
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 md:w-16 md:h-16 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="22" ry="8" fill="rgba(0,0,0,0.6)" />
          <ellipse cx="32" cy="54" rx="20" ry="7" fill="none" stroke="#A4683D" strokeWidth="0.5" strokeDasharray="3,1" />
          {/* Industrial mining poppet head & winch rig */}
          <polygon points="22,34 10,42 10,52 22,44" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="22,34 42,46 42,56 22,44" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          {/* Poppet head A-frame timber structure */}
          <line x1="22" y1="44" x2="36" y2="10" stroke="#F2EBDD" strokeWidth="2" />
          <line x1="42" y1="46" x2="36" y2="10" stroke="#A4683D" strokeWidth="2" />
          <line x1="12" y1="48" x2="36" y2="10" stroke="#7A5740" strokeWidth="1.5" />
          {/* Cross braces & winch pulley */}
          <line x1="24" y1="32" x2="40" y2="34" stroke="#A4683D" strokeWidth="1" />
          <line x1="28" y1="22" x2="38" y2="23" stroke="#A4683D" strokeWidth="1" />
          <circle cx="36" cy="10" r="4" fill="#1E2224" stroke="#F2EBDD" strokeWidth="1.5" />
          <circle cx="36" cy="10" r="1.5" fill="#A4683D" />
        </svg>
      );
    case "brewery":
      return (
        <svg viewBox="0 0 64 64" className={`w-16 h-16 md:w-18 md:h-18 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="24" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Outback Brewery shed structure */}
          <polygon points="26,24 8,34 8,50 26,40" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="26,24 46,36 46,52 26,40" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="26,14 46,26 26,36 8,26" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Stainless fermentation vessels (isometric cylinders) */}
          <ellipse cx="48" cy="38" rx="6" ry="3" fill="#F2EBDD" stroke="#1E2224" strokeWidth="0.75" />
          <rect x="42" y="38" width="12" height="14" fill="#D8C6A4" stroke="#1E2224" strokeWidth="0.75" />
          <ellipse cx="48" cy="52" rx="6" ry="3" fill="#A4683D" stroke="#1E2224" strokeWidth="0.75" />
          {/* Ventilation louver cowl */}
          <rect x="22" y="10" width="8" height="6" fill="#A4683D" stroke="#1E2224" strokeWidth="0.75" />
          <line x1="16" y1="44" x2="22" y2="47" stroke="#D8C6A4" strokeWidth="1.5" />
        </svg>
      );
    case "opal-workshop":
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 md:w-16 md:h-16 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="22" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Workshop building */}
          <polygon points="28,26 10,36 10,50 28,40" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="28,26 48,38 48,52 28,40" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="28,16 48,28 28,40 10,28" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Faceted opal specimen projection floating above roof */}
          <polygon points="28,4 36,10 28,16 20,10" fill="#3E7D91" stroke="#F2EBDD" strokeWidth="1" />
          <polygon points="28,16 36,10 36,12 28,18" fill="#0F1C24" />
          <line x1="28" y1="4" x2="28" y2="16" stroke="#F2EBDD" strokeWidth="0.5" />
          <line x1="20" y1="10" x2="36" y2="10" stroke="#F2EBDD" strokeWidth="0.5" />
        </svg>
      );
    case "marys-place":
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 md:w-16 md:h-16 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="30" cy="54" rx="20" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Corrugated iron roof */}
          <polygon points="30,12 50,24 30,36 10,24" fill="#35312D" stroke="#1E2224" strokeWidth="1" />
          <line x1="20" y1="18" x2="40" y2="30" stroke="#1E2224" strokeWidth="0.5" />
          <line x1="30" y1="12" x2="30" y2="36" stroke="#1E2224" strokeWidth="0.5" />
          
          {/* Shaded Old Brick Right Wall */}
          <polygon points="30,24 50,36 50,52 30,40" fill="#5C3A21" stroke="#1E2224" strokeWidth="1" />
          <line x1="30" y1="30" x2="50" y2="42" stroke="#35312D" strokeWidth="0.5" />
          <line x1="30" y1="35" x2="50" y2="47" stroke="#35312D" strokeWidth="0.5" />
          
          {/* Old Brick Bottom Section of Left Wall (Shopfront) */}
          <polygon points="30,32 10,42 10,50 30,40" fill="#7A5740" />
          <line x1="10" y1="45" x2="30" y2="35" stroke="#5C3A21" strokeWidth="0.5" />
          <line x1="10" y1="48" x2="30" y2="38" stroke="#5C3A21" strokeWidth="0.5" />
          
          {/* Shop Doorway & Window */}
          <polygon points="21,44.5 15,47.5 15,50 21,47" fill="#1E2224" stroke="#D8C6A4" strokeWidth="0.5" />
          <polygon points="28,40 24,42 24,45 28,43" fill="#D8C6A4" opacity="0.8" />

          {/* Rainbow Colours Above The Door To The Roof (Hippie Shop Facade/Parapet) */}
          <polygon points="30,24 10,34 10,35.3 30,25.3" fill="#E63946" /> {/* Red */}
          <polygon points="30,25.3 10,35.3 10,36.6 30,26.6" fill="#F4A261" /> {/* Orange */}
          <polygon points="30,26.6 10,36.6 10,38 30,28" fill="#E9C46A" /> {/* Yellow */}
          <polygon points="30,28 10,38 10,39.3 30,29.3" fill="#2A9D8F" /> {/* Green */}
          <polygon points="30,29.3 10,39.3 10,40.6 30,30.6" fill="#3E7D91" /> {/* Opal Blue */}
          <polygon points="30,30.6 10,40.6 10,42 30,32" fill="#9B5DE5" /> {/* Purple */}

          {/* Hippie Sun / Peace Emblem on the Rainbow Facade */}
          <circle cx="20" cy="33" r="2" fill="#F2EBDD" stroke="#1E2224" strokeWidth="0.5" />
          <circle cx="20" cy="33" r="0.8" fill="#E63946" />

          {/* Left Wall Structural Outline */}
          <polygon points="30,24 10,34 10,50 30,40" fill="none" stroke="#1E2224" strokeWidth="1" />
        </svg>
      );
    case "trading-post":
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 md:w-16 md:h-16 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="22" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Historic merchant depot */}
          <polygon points="28,24 10,34 10,50 28,40" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="28,24 48,36 48,52 28,40" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="28,12 48,24 28,36 10,24" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Timber loading dock & scales emblem */}
          <polygon points="48,44 56,48 38,58 30,54" fill="#7A5740" stroke="#1E2224" strokeWidth="0.75" />
          <line x1="36" y1="30" x2="40" y2="32" stroke="#A4683D" strokeWidth="2" />
          <circle cx="38" cy="31" r="3" fill="none" stroke="#F2EBDD" strokeWidth="1" />
        </svg>
      );
    case "outfitters":
      return (
        <svg viewBox="0 0 64 64" className={`w-16 h-16 md:w-18 md:h-18 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="22" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Saw-tooth industrial outfitting shed */}
          <polygon points="32,20 12,32 12,50 32,38" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,20 52,32 52,50 32,38" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          {/* Sawtooth roof profiles */}
          <polygon points="22,14 32,20 22,26 12,20" fill="#F2EBDD" stroke="#1E2224" strokeWidth="0.75" />
          <polygon points="32,8 52,20 42,26 22,14" fill="#D8C6A4" stroke="#1E2224" strokeWidth="0.75" />
          {/* Rigging rack detail */}
          <line x1="38" y1="36" x2="46" y2="41" stroke="#A4683D" strokeWidth="1.5" />
          <line x1="38" y1="42" x2="46" y2="47" stroke="#A4683D" strokeWidth="1.5" />
        </svg>
      );
    case "library":
    case "school":
      return (
        <svg viewBox="0 0 64 64" className={`w-16 h-16 md:w-18 md:h-18 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="24" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Classic Outback Library & Archive building */}
          <polygon points="32,26 10,38 10,50 32,38" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,26 54,38 54,50 32,38" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,14 54,26 32,38 10,26" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Vertical archive bookshelf slits / stone columns on left facade */}
          <line x1="16" y1="38" x2="16" y2="46" stroke="#A4683D" strokeWidth="1.5" />
          <line x1="21" y1="36" x2="21" y2="44" stroke="#A4683D" strokeWidth="1.5" />
          <line x1="26" y1="34" x2="26" y2="42" stroke="#A4683D" strokeWidth="1.5" />
          {/* Right facade bookshelf slits */}
          <line x1="38" y1="34" x2="38" y2="42" stroke="#D8C6A4" strokeWidth="1.5" />
          <line x1="43" y1="36" x2="43" y2="44" stroke="#D8C6A4" strokeWidth="1.5" />
          <line x1="48" y1="38" x2="48" y2="46" stroke="#D8C6A4" strokeWidth="1.5" />
          {/* Archive Pediment / Cupola */}
          <polygon points="32,4 40,10 32,16 24,10" fill="#A4683D" stroke="#1E2224" strokeWidth="0.75" />
          <polygon points="24,10 32,16 32,24 24,18" fill="#1E2224" />
          <polygon points="40,10 32,16 32,24 40,18" fill="#35312D" />
          {/* Open Book / Survey Ledger emblem on cupola */}
          <path d="M28,10 L32,11.5 L36,10 L36,13.5 L32,15 L28,13.5 Z" fill="#F2EBDD" stroke="#1E2224" strokeWidth="0.5" />
        </svg>
      );
    case "post-office":
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 md:w-16 md:h-16 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="20" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Historic telegraph post office */}
          <polygon points="30,24 12,34 12,48 30,38" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="30,24 48,34 48,48 30,38" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="30,14 48,24 30,34 12,24" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Telegraph mast & standard */}
          <line x1="30" y1="14" x2="30" y2="2" stroke="#1E2224" strokeWidth="1.5" />
          <polygon points="30,2 38,5 30,8" fill="#A4683D" />
          {/* Mail dispatch box */}
          <rect x="44" y="42" width="5" height="8" rx="1" fill="#A4683D" stroke="#1E2224" strokeWidth="0.75" />
        </svg>
      );
    case "partners":
      return (
        <svg viewBox="0 0 64 64" className={`w-16 h-16 md:w-18 md:h-18 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="24" ry="8" fill="rgba(0,0,0,0.6)" />
          {/* Collaborative compound: dual pavilions with connector */}
          <polygon points="22,26 8,34 8,48 22,40" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="22,26 36,34 36,48 22,40" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="22,16 36,24 22,32 8,24" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
          {/* Second pavilion */}
          <polygon points="42,28 28,36 28,50 42,42" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="42,28 56,36 56,50 42,42" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="42,18 56,26 42,34 28,26" fill="#A4683D" stroke="#1E2224" strokeWidth="1" />
          {/* Survey benchmark circle */}
          <circle cx="48" cy="48" r="4" fill="none" stroke="#F2EBDD" strokeWidth="1" strokeDasharray="2,2" />
          <circle cx="48" cy="48" r="1.5" fill="#A4683D" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className={`w-14 h-14 transition-all duration-300 ${glowClass}`}>
          <ellipse cx="32" cy="54" rx="18" ry="7" fill="rgba(0,0,0,0.6)" />
          <polygon points="32,24 14,34 14,48 32,38" fill="#1E2224" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,24 50,34 50,48 32,38" fill="#35312D" stroke="#A4683D" strokeWidth="1" />
          <polygon points="32,14 50,24 32,34 14,24" fill="#F2EBDD" stroke="#1E2224" strokeWidth="1" />
        </svg>
      );
  }
};

interface MapCanvasProps {
  onNodeSelect: (node: MiningNode) => void;
  selectedNode: MiningNode | null;
  zoomToTrigger?: { x: number; y: number; zoom: number; id: string } | null;
}

export default function MapCanvas({
  onNodeSelect,
  selectedNode,
  zoomToTrigger,
}: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [mouseCoords, setMouseCoords] = useState({ lat: "27.3552° S", lng: "136.3861° E", elev: "165M" });
  
  // Default to the Original Aerial Map (Mooka High 45 3D.png attached by user)
  const [mapLayer, setMapLayer] = useState<"aerial" | "eromanga" | "digital" | "survey">("aerial");
  const [showTags, setShowTags] = useState<boolean>(true); // Default to true for pitching so people see which node is which
  const [imagesLoaded, setImagesLoaded] = useState<Record<string, boolean>>({});
  const imgRefs = useRef<Record<string, HTMLImageElement | null>>({
    aerial: null,
    eromanga: null,
    digital: null,
  });

  const mapCenter = { x: 50, y: 50 }; // Logical map center

  // Preload all aerial map images
  useEffect(() => {
    const sources = {
      aerial: aerialMapImg,
      eromanga: eromangaMapImg,
      digital: digitalMineImg,
    };

    Object.entries(sources).forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        imgRefs.current[key] = img;
        setImagesLoaded((prev) => ({ ...prev, [key]: true }));
      };
    });
  }, []);

  // Initial centering and responsive scale calculation
  const centerMap = useCallback(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      const initialScale = Math.min(width, height) / 85;
      const targetScale = initialScale * 1.6;
      setScale(targetScale);
      setPan({
        x: width / 2 - mapCenter.x * targetScale,
        y: height / 2 - mapCenter.y * targetScale,
      });
    }
  }, [mapCenter.x, mapCenter.y]);

  useEffect(() => {
    centerMap();
  }, [centerMap]);

  // Main render loop for aerial map & topographic overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const { width, height } = canvas;
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Background Fill based on theme
      if (mapLayer === "survey") {
        ctx.fillStyle = "#F2EBDD"; // Survey Paper
      } else {
        ctx.fillStyle = "#1E2224"; // Blackened Steel Night
      }
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(pan.x, pan.y);
      ctx.scale(scale, scale);

      const isDark = mapLayer !== "survey";
      const activeImg = imgRefs.current[mapLayer];
      const isImgLoaded = imagesLoaded[mapLayer];

      // DRAW AERIAL HIGH-RESOLUTION MAP PHOTOGRAPH
      if (isDark && activeImg && isImgLoaded) {
        // Draw image covering [-25, 4, 154, 86.625] (proportional 16:9 box centered around town coords)
        ctx.drawImage(activeImg, -25, 4, 154, 86.625);

        // Subtle atmospheric vignette over image to unify with brand palette and ensure label contrast
        ctx.fillStyle = "rgba(30, 34, 36, 0.15)";
        ctx.fillRect(-25, 4, 154, 86.625);
      } else if (isDark && (!activeImg || !isImgLoaded)) {
        // Loading placeholder while 19MB image decodes
        ctx.save();
        ctx.scale(1 / scale, 1 / scale);
        ctx.fillStyle = "#A4683D";
        ctx.font = "bold 14px monospace";
        ctx.textAlign = "center";
        ctx.fillText("LOADING ANDAMOOKA AERIAL SURVEY MAP...", (width / 2), (height / 2));
        ctx.restore();
      }

      const primaryLine = isDark ? "rgba(242, 235, 221, 0.25)" : "rgba(53, 49, 45, 0.15)";
      const secondaryLine = isDark ? "rgba(242, 235, 221, 0.08)" : "rgba(53, 49, 45, 0.06)";
      const copperLine = isDark ? "rgba(164, 104, 61, 0.55)" : "rgba(164, 104, 61, 0.35)";
      const textColor = isDark ? "rgba(242, 235, 221, 0.7)" : "rgba(53, 49, 45, 0.4)";

      // 1. SURVEY CARTOGRAPHIC GRID & DEGREE MARKERS
      ctx.strokeStyle = secondaryLine;
      ctx.lineWidth = 1 / scale;
      const gridStep = 10;
      for (let x = -100; x <= 200; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, -100);
        ctx.lineTo(x, 200);
        ctx.stroke();

        if (x % 20 === 0) {
          ctx.save();
          ctx.scale(1 / scale, 1 / scale);
          ctx.fillStyle = textColor;
          ctx.font = "8px monospace";
          ctx.fillText(`136°${30 + x / 5}'E`, x * scale + 4, -90 * scale);
          ctx.restore();
        }
      }
      for (let y = -100; y <= 200; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(-100, y);
        ctx.lineTo(200, y);
        ctx.stroke();

        if (y % 20 === 0) {
          ctx.save();
          ctx.scale(1 / scale, 1 / scale);
          ctx.fillStyle = textColor;
          ctx.font = "8px monospace";
          ctx.fillText(`27°${20 + y / 5}'S`, -90 * scale, y * scale - 4);
          ctx.restore();
        }
      }

      // 2. STAKED MINING CLAIMS (Shaded Polygons)
      ctx.fillStyle = isDark ? "rgba(164, 104, 61, 0.12)" : "rgba(164, 104, 61, 0.12)";
      ctx.strokeStyle = copperLine;
      ctx.lineWidth = 1.2 / scale;
      ctx.setLineDash([4 / scale, 4 / scale]);

      // Kathagen Family Claim (around Cozza's Place)
      ctx.beginPath();
      ctx.moveTo(26, 42);
      ctx.lineTo(38, 40);
      ctx.lineTo(40, 52);
      ctx.lineTo(28, 54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lunatic Hill Seam Claim (around Trading Post)
      ctx.beginPath();
      ctx.moveTo(62, 52);
      ctx.lineTo(76, 50);
      ctx.lineTo(74, 64);
      ctx.lineTo(60, 66);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.setLineDash([]); // Reset dash

      // 3. TOPOGRAPHIC ELEVATION CONTOUR LINES (Only prominent in Survey Grid mode)
      if (mapLayer === "survey") {
        ctx.strokeStyle = primaryLine;
        ctx.lineWidth = 1.5 / scale;

        // Peak 1: Lunatic Ridge (around 35, 50)
        for (let r = 8; r <= 28; r += 6) {
          ctx.beginPath();
          ctx.arc(35, 50, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Peak 2: Eromanga Ancient Seabed Ridge (around 65, 45)
        for (let r = 10; r <= 35; r += 7) {
          ctx.beginPath();
          ctx.ellipse(65, 45, r * 1.3, r * 0.8, Math.PI / 6, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Elevation Text Stamps
      ctx.save();
      ctx.scale(1 / scale, 1 / scale);
      ctx.fillStyle = isDark ? "#A4683D" : "#7A5740";
      ctx.font = "bold 9px serif";
      ctx.fillText("LUNATIC RIDGE • ELEV 185M", 30 * scale, 40 * scale);
      ctx.fillText("EROMANGA ANCIENT SEABED • ELEV 210M", 55 * scale, 32 * scale);
      ctx.fillText("HISTORIC DIG SEAM", 40 * scale, 75 * scale);
      ctx.restore();

      // 4. OUTBACK DIRT TRACKS & MINERS' ROADS (Connecting the Town Buildings)
      ctx.strokeStyle = isDark ? "rgba(164, 104, 61, 0.85)" : "#7A5740";
      ctx.lineWidth = 2.2 / scale;
      ctx.setLineDash([8 / scale, 5 / scale]);

      // Main Road Network
      ctx.beginPath();
      ctx.moveTo(22, 28); // Library
      ctx.lineTo(32, 48); // Cozza's
      ctx.lineTo(48, 54); // Matt's
      ctx.lineTo(68, 58); // Trading Post
      ctx.lineTo(78, 62); // Partners
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(48, 54); // Matt's
      ctx.lineTo(60, 38); // Brewery
      ctx.lineTo(52, 28); // Outfitters
      ctx.lineTo(82, 20); // Post Office
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(32, 48); // Cozza's
      ctx.lineTo(25, 65); // Mary's
      ctx.lineTo(42, 68); // Workshop
      ctx.lineTo(68, 58); // Trading Post
      ctx.stroke();

      ctx.setLineDash([]); // Reset dash

      // Road Labels
      ctx.save();
      ctx.scale(1 / scale, 1 / scale);
      ctx.fillStyle = isDark ? "rgba(242, 235, 221, 0.8)" : "rgba(53, 49, 45, 0.7)";
      ctx.font = "italic 8px serif";
      ctx.fillText("← OLD MINE TRACK →", 35 * scale, 58 * scale);
      ctx.fillText("← STUART HIGHWAY SPUR →", 55 * scale, 45 * scale);
      ctx.restore();

      // 5. SUBTLE GROUND RADAR RINGS ON CANVAS (Underneath DOM Glowing Icons)
      const time = Date.now() / 400;
      MINING_NODES.forEach((node) => {
        const isHovered = hoveredNodeId === node.id;
        const isSelected = selectedNode?.id === node.id;
        const nx = node.x;
        const ny = node.y;

        ctx.save();
        ctx.translate(nx, ny);

        // Ground pulse ring under the glowing icon
        const pulseRadius = (16 + Math.sin(time + nx) * 3) / scale;
        ctx.strokeStyle = isHovered || isSelected ? "rgba(164, 104, 61, 0.9)" : "rgba(164, 104, 61, 0.4)";
        ctx.lineWidth = (isHovered || isSelected ? 2 : 1) / scale;
        ctx.beginPath();
        ctx.arc(0, 0, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      });

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [pan, scale, hoveredNodeId, selectedNode, mapLayer, imagesLoaded]);

  // Window Resize Listener
  useEffect(() => {
    const resize = () => {
      if (containerRef.current && canvasRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = width;
        canvasRef.current.height = height;
      }
    };
    window.addEventListener("resize", resize);
    resize();
    return () => window.removeEventListener("resize", resize);
  }, []);

  const stateRef = useRef({ pan, scale });
  useEffect(() => {
    stateRef.current = { pan, scale };
  }, [pan, scale]);

  // Non-passive wheel listener to prevent page scrolling when scrolling over the map
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomSensitivity = 0.0018;
      const delta = -e.deltaY * zoomSensitivity;

      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const currentScale = stateRef.current.scale;
      const currentPan = stateRef.current.pan;

      const newScale = Math.min(Math.max(currentScale * (1 + delta), Math.min(rect.width, rect.height) / 100), 25);
      const newPanX = mouseX - (mouseX - currentPan.x) * (newScale / currentScale);
      const newPanY = mouseY - (mouseY - currentPan.y) * (newScale / currentScale);

      setScale(newScale);
      setPan({ x: newPanX, y: newPanY });
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clickX = (e.clientX - rect.left - pan.x) / scale;
      const clickY = (e.clientY - rect.top - pan.y) / scale;

      let hit = null;
      for (const node of MINING_NODES) {
        const dx = node.x - clickX;
        const dy = node.y - clickY;
        if (Math.sqrt(dx * dx + dy * dy) < 6 / scale) {
          hit = node;
          break;
        }
      }

      if (hit) {
        onNodeSelect(hit);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - pan.x) / scale;
      const mouseY = (e.clientY - rect.top - pan.y) / scale;

      // Update telemetry coordinates simulation
      const latVal = (27.3552 + (mouseY - 50) * 0.0015).toFixed(4);
      const lngVal = (136.3861 + (mouseX - 50) * 0.0015).toFixed(4);
      const elevVal = Math.max(120, Math.floor(185 - Math.sqrt(Math.pow(mouseX - 35, 2) + Math.pow(mouseY - 50, 2)) * 1.5));
      setMouseCoords({ lat: `${latVal}° S`, lng: `${lngVal}° E`, elev: `${elevVal}M` });

      let hovered = null;
      for (const node of MINING_NODES) {
        const dx = node.x - mouseX;
        const dy = node.y - mouseY;
        if (Math.sqrt(dx * dx + dy * dy) < 6 / scale) {
          hovered = node;
          break;
        }
      }

      setHoveredNodeId(hovered ? hovered.id : null);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const newScale = Math.min(scale * 1.3, 25);
      setPan({ x: cx - (cx - pan.x) * (newScale / scale), y: cy - (cy - pan.y) * (newScale / scale) });
      setScale(newScale);
    }
  };

  const handleZoomOut = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const newScale = Math.max(scale / 1.3, 5);
      setPan({ x: cx - (cx - pan.x) * (newScale / scale), y: cy - (cy - pan.y) * (newScale / scale) });
      setScale(newScale);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 map-canvas-container select-none overflow-hidden ${mapLayer === "survey" ? "bg-[#F2EBDD]" : "bg-[#1E2224]"}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-grab active:cursor-grabbing" />

      {/* ==========================================
          DOM ARCHITECTURAL SURVEY PLATES (LEICA & RM WILLIAMS RESTRAINT)
         ========================================== */}
      {MINING_NODES.map((node, index) => {
        const screenX = node.x * scale + pan.x;
        const screenY = node.y * scale + pan.y;
        const isHovered = hoveredNodeId === node.id;
        const isSelected = selectedNode?.id === node.id;
        const showLabel = showTags || isHovered || isSelected;

        // Scale X icon directly proportional to map zoom level
        const iconWidth = Math.max(34, scale * 4.2);
        const iconHeight = iconWidth * (184.75 / 441.27); // Preserve X.svg aspect ratio

        return (
          <div
            key={node.id}
            onClick={(e) => {
              e.stopPropagation();
              onNodeSelect(node);
            }}
            onMouseEnter={() => setHoveredNodeId(node.id)}
            onMouseLeave={() => setHoveredNodeId(null)}
            className="absolute pointer-events-auto cursor-pointer z-20 group/node"
            style={{
              left: `${screenX}px`,
              top: `${screenY}px`,
            }}
          >
            {/* X SVG Icon centered strictly at exact coordinate (0, 0) */}
            <div
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform duration-200"
              style={{
                width: `${iconWidth}px`,
                height: `${iconHeight}px`,
              }}
            >
              <img
                src={xIconSvg}
                alt={node.name}
                className={`w-full h-full object-contain filter transition-all duration-200 pointer-events-none ${
                  isHovered || isSelected
                    ? "drop-shadow-[0_0_14px_rgba(216,155,74,0.95)] scale-110"
                    : "drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)] group-hover/node:scale-105"
                }`}
              />
            </div>

            {/* Engraved Surveyor Name Badge positioned above the X icon to match screenshot */}
            {showLabel && (
              <div
                className={`absolute left-0 transform -translate-x-1/2 flex items-center justify-center px-2 py-0.5 md:px-2.5 md:py-1 rounded-xs border transition-all duration-200 shadow-md whitespace-nowrap ${
                  isHovered || isSelected
                    ? "bg-[#A4683D] text-[#1E2224] border-[#F2EBDD] scale-105 shadow-xl z-30 font-bold"
                    : mapLayer === "survey"
                    ? "bg-[#1E2224]/95 text-[#F2EBDD] border-[#A4683D]/70 hover:border-[#A4683D]"
                    : "bg-[#1E2224]/90 text-[#F2EBDD] border-[#A4683D]/60 hover:border-[#A4683D]"
                }`}
                style={{
                  bottom: `${iconHeight / 2 + 6}px`,
                }}
              >
                <span className="font-serif font-extrabold text-[9px] md:text-[10px] uppercase tracking-wider leading-none">
                  {node.name}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* ==========================================
          COMPACT MAP LAYER & NAMES SWITCHER (TOP-RIGHT)
         ========================================== */}
      <div className="absolute top-6 right-6 z-30 pointer-events-auto flex items-center gap-2">
        <div className="flex flex-wrap items-center gap-1 bg-[#1E2224]/90 p-1 rounded-xs border border-[#A4683D]/40 shadow-lg backdrop-blur-md">
          <button
            onClick={() => setMapLayer("aerial")}
            className={`px-2 py-1 rounded-xs font-mono text-[9px] uppercase tracking-wider font-bold transition-all flex items-center gap-1 cursor-pointer ${
              mapLayer === "aerial"
                ? "bg-[#A4683D] text-[#1E2224]"
                : "text-[#F2EBDD]/70 hover:text-[#F2EBDD]"
            }`}
          >
            <Layers className="w-3 h-3 text-[#A4683D] group-hover:text-current" />
            <span>Aerial 45°</span>
          </button>
          <button
            onClick={() => setMapLayer("eromanga")}
            className={`px-2 py-1 rounded-xs font-mono text-[9px] uppercase tracking-wider font-bold transition-all flex items-center gap-1 cursor-pointer ${
              mapLayer === "eromanga"
                ? "bg-[#A4683D] text-[#1E2224]"
                : "text-[#F2EBDD]/70 hover:text-[#F2EBDD]"
            }`}
          >
            <Globe className="w-3 h-3" />
            <span>Eromanga</span>
          </button>
          <button
            onClick={() => setMapLayer("digital")}
            className={`px-2 py-1 rounded-xs font-mono text-[9px] uppercase tracking-wider font-bold transition-all flex items-center gap-1 cursor-pointer ${
              mapLayer === "digital"
                ? "bg-[#A4683D] text-[#1E2224]"
                : "text-[#F2EBDD]/70 hover:text-[#F2EBDD]"
            }`}
          >
            <Pickaxe className="w-3 h-3" />
            <span>Digital</span>
          </button>
          <button
            onClick={() => setMapLayer("survey")}
            className={`px-2 py-1 rounded-xs font-mono text-[9px] uppercase tracking-wider font-bold transition-all flex items-center gap-1 cursor-pointer ${
              mapLayer === "survey"
                ? "bg-[#A4683D] text-[#1E2224]"
                : "text-[#F2EBDD]/70 hover:text-[#F2EBDD]"
            }`}
          >
            <Compass className="w-3 h-3" />
            <span>Survey Grid</span>
          </button>

          <div className="w-px h-3 bg-white/20 mx-0.5 my-auto hidden sm:block" />

          <button
            onClick={() => setShowTags(!showTags)}
            className={`px-2 py-1 rounded-xs font-mono text-[9px] uppercase tracking-wider font-bold transition-all flex items-center gap-1 cursor-pointer ${
              showTags
                ? "bg-[#A4683D] text-[#1E2224]"
                : "bg-white/5 text-[#F2EBDD]/80 hover:bg-white/10"
            }`}
            title="Toggle Building Names"
          >
            <Tag className="w-3 h-3" />
            <span>{showTags ? "Names: On" : "Names: Hover"}</span>
          </button>
        </div>
      </div>

      {/* ==========================================
          TACTICAL ZOOM & RESET CONTROLS (BOTTOM-RIGHT)
         ========================================== */}
      <div className="absolute bottom-6 right-6 z-30 pointer-events-auto flex items-center gap-1.5 bg-[#1E2224]/90 p-1 rounded-xs border border-[#A4683D]/40 backdrop-blur-md shadow-lg">
        <button
          onClick={handleZoomIn}
          className="w-8 h-8 rounded-xs font-mono font-bold text-[#F2EBDD] hover:bg-[#A4683D] hover:text-[#1E2224] transition-all flex items-center justify-center cursor-pointer"
          title="Zoom In"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-8 h-8 rounded-xs font-mono font-bold text-[#F2EBDD] hover:bg-[#A4683D] hover:text-[#1E2224] transition-all flex items-center justify-center cursor-pointer"
          title="Zoom Out"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-3 bg-white/20 my-auto" />
        <button
          onClick={centerMap}
          className="px-2.5 h-8 rounded-xs font-mono text-[9px] uppercase tracking-wider font-bold text-[#A4683D] hover:bg-[#A4683D] hover:text-[#1E2224] transition-all flex items-center gap-1.5 cursor-pointer"
          title="Reset Center"
        >
          <Navigation className="w-3 h-3" />
          <span>Center</span>
        </button>
      </div>

      {/* ==========================================
          MINIMALIST TELEMETRY TICKER (BOTTOM-LEFT, NO BOX)
         ========================================== */}
      <div className="absolute bottom-6 left-6 z-20 pointer-events-none hidden sm:flex items-center gap-4 font-mono text-[9px] text-[#F2EBDD]/80 tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
        <span className="flex items-center gap-1.5 text-[#A4683D] font-bold">
          <Compass className="w-3 h-3 animate-spin-slow" />
          <span>ANDAMOOKA SURVEY</span>
        </span>
        <span>LAT: {mouseCoords.lat}</span>
        <span>LNG: {mouseCoords.lng}</span>
        <span>ELEV: <strong className="text-[#A4683D] font-normal">{mouseCoords.elev} ASL</strong></span>
        <span className="opacity-60 hidden md:inline">// DRAG TO PAN • SCROLL TO ZOOM</span>
      </div>
    </div>
  );
}

