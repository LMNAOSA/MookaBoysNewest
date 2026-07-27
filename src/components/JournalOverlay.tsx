import React, { useState } from "react";
import { Product, PRODUCTS, MiningNode } from "../data/miningData";

interface JournalOverlayProps {
  node: MiningNode;
  onClose: () => void;
  onClaimItem: (product: Product) => void;
  claimedIds: string[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  onProductSelectDirect: (product: Product) => void;
}

export default function JournalOverlay({
  node,
  onClose,
  onClaimItem,
  claimedIds,
  selectedProduct,
  setSelectedProduct,
}: JournalOverlayProps) {
  if (!node) return null;

  const [activeRoomId, setActiveRoomId] = useState<string | null>(
    node.rooms && node.rooms.length > 0 ? node.rooms[0].id : null
  );

  const isProductView = selectedProduct !== null;
  const nodeProducts = (node.products || [])
    .map((id) => PRODUCTS[id])
    .filter(Boolean) as Product[];

  const currentRoom = node.rooms?.find((r) => r.id === activeRoomId) || node.rooms?.[0];

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto bg-survey-texture text-[var(--color-blackened-steel)] selection:bg-[var(--color-burnished-copper)] selection:text-white">
      {/* Tactile Header Bar */}
      <header className="sticky top-0 z-20 w-full px-6 md:px-12 py-6 flex items-center justify-between bg-survey-texture/95 backdrop-blur-md border-b border-[var(--color-blackened-steel)]/15">
        <button
          onClick={isProductView ? () => setSelectedProduct(null) : onClose}
          className="group flex items-center space-x-3 font-sans text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-blackened-steel)] hover:text-[var(--color-burnished-copper)] transition-colors cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full border border-[var(--color-blackened-steel)]/30 group-hover:border-[var(--color-burnished-copper)] flex items-center justify-center text-xs transition-colors">←</span>
          <span>{isProductView ? "Return to " + node.name : "Exit Building"}</span>
        </button>
        
        <div className="flex items-center space-x-4">
          <div className="w-2 h-2 rounded-full bg-[var(--color-burnished-copper)] animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-iron-ore)] opacity-80">
            {isProductView ? "Provenance Ledger" : `Building // ${node.name.toUpperCase()}`}
          </span>
        </div>
      </header>

      <main className="flex-1 px-6 md:px-16 max-w-7xl mx-auto w-full pb-32 pt-8">
        {!isProductView ? (
          <div className="flex flex-col">
            {/* Building Title & Verification Stamp */}
            <div className="relative border-b border-[var(--color-blackened-steel)]/15 pb-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-[70ch]">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-burnished-copper)] font-bold mb-4">
                  Andamooka Town Structure
                </span>
                <h1 className="font-serif font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight uppercase text-[var(--color-blackened-steel)] mb-6">
                  {node.name}
                </h1>
                <p className="font-sans text-lg md:text-xl leading-relaxed text-[var(--color-iron-ore)] font-light">
                  {node.tagline}
                </p>
              </div>

              {/* Verified Stamp Seal Badge */}
              <div className="shrink-0 w-28 h-28 md:w-36 md:h-36 rounded-full border-2 border-dashed border-[var(--color-burnished-copper)]/50 p-2 flex items-center justify-center text-center rotate-[12deg] select-none pointer-events-none opacity-85">
                <div className="w-full h-full rounded-full border border-[var(--color-burnished-copper)] p-2 flex flex-col items-center justify-center text-[var(--color-burnished-copper)]">
                  <span className="font-mono text-[8px] uppercase tracking-widest font-bold">Provenance</span>
                  <span className="font-serif font-bold text-xs uppercase tracking-tight my-0.5">MOOKA BOYS</span>
                  <span className="font-mono text-[7px] uppercase tracking-widest opacity-80">Verified</span>
                </div>
              </div>
            </div>

            {/* Feature Image Header if Available */}
            {(currentRoom?.image || node.image) && (
              <div className="w-full h-[400px] md:h-[550px] relative overflow-hidden rounded-sm border border-[var(--color-blackened-steel)]/20 shadow-xl mb-16 group">
                <img
                  src={currentRoom?.image || node.image}
                  alt={currentRoom?.name || node.name}
                  className="w-full h-full object-cover filter brightness-95 contrast-105 transition-all duration-700 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12 text-white">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D89B4A]">
                    {currentRoom ? currentRoom.subtitle : "Andamooka Structure"}
                  </span>
                  <h2 className="font-serif text-3xl md:text-5xl font-bold uppercase mt-2">
                    {currentRoom ? currentRoom.name : node.name}
                  </h2>
                </div>
              </div>
            )}

            {/* Room Navigation Tabs if Building Has Rooms (e.g., The Brewery) */}
            {node.rooms && node.rooms.length > 0 && (
              <div className="mb-16 border-b border-[var(--color-blackened-steel)]/20 pb-6">
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-burnished-copper)] font-bold mb-4">
                  Explore Rooms & Quarters
                </span>
                <div className="flex flex-wrap gap-4">
                  {node.rooms.map((room) => {
                    const isActive = room.id === (activeRoomId || node.rooms![0].id);
                    return (
                      <button
                        key={room.id}
                        onClick={() => setActiveRoomId(room.id)}
                        className={`px-6 py-3.5 font-sans text-xs uppercase tracking-[0.2em] font-semibold border transition-all cursor-pointer ${
                          isActive
                            ? "bg-[var(--color-blackened-steel)] text-[var(--color-warm-ivory)] border-[var(--color-blackened-steel)] shadow-md"
                            : "bg-transparent text-[var(--color-blackened-steel)] border-[var(--color-blackened-steel)]/30 hover:border-[var(--color-burnished-copper)] hover:text-[var(--color-burnished-copper)]"
                        }`}
                      >
                        {room.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom Editorial Sections if present */}
            {node.sections && node.sections.length > 0 ? (
              <div className="divide-y divide-[var(--color-blackened-steel)]/20 border-t border-[var(--color-blackened-steel)]/20 pt-8 mt-8">
                {node.sections.map((section, idx) => {
                  const numStr = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                  const isFullImage = section.imageStyle === "full";

                  return (
                    <section key={section.title} className="py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
                      <div className="md:col-span-4 sticky top-28">
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-iron-ore)] opacity-60 block mb-2">
                          {numStr} // Section
                        </span>
                        <h2 className="font-serif text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[var(--color-blackened-steel)] leading-tight">
                          {section.title}
                        </h2>
                      </div>

                      <div className="md:col-span-8 space-y-8">
                        <p className="font-serif text-lg md:text-xl leading-relaxed text-[var(--color-blackened-steel)] max-w-[65ch] font-light">
                          {section.content}
                        </p>

                        {section.image && (
                          <div className={`mt-8 ${isFullImage ? "w-full" : "max-w-2xl"}`}>
                            <div className="w-full relative overflow-hidden rounded-xs border border-[var(--color-blackened-steel)]/25 shadow-xl bg-[#1E2224] group">
                              <img
                                src={section.image}
                                alt={section.title}
                                className="w-full h-auto max-h-[550px] object-cover filter contrast-115 brightness-95 transition-transform duration-700 group-hover:scale-102"
                              />
                            </div>
                            {section.imageCaption && (
                              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-iron-ore)] mt-3 border-l-2 border-[var(--color-burnished-copper)] pl-3 font-semibold">
                                // {section.imageCaption}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </section>
                  );
                })}

                {/* Also render Miner's Note at the bottom of editorial sections */}
                {node.minersNote && (
                  <section className="py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
                    <div className="md:col-span-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-iron-ore)] opacity-60 block mb-2">
                        {node.sections.length + 1 < 10 ? `0${node.sections.length + 1}` : node.sections.length + 1} // Miner's Word
                      </span>
                      <h2 className="font-sans text-sm uppercase tracking-[0.2em] font-bold text-[var(--color-blackened-steel)]">
                        Field Lore
                      </h2>
                    </div>
                    <div className="md:col-span-8">
                      <blockquote className="p-8 border-l-2 border-[var(--color-burnished-copper)] bg-[var(--color-blackened-steel)]/5 font-serif italic text-xl md:text-2xl text-[var(--color-blackened-steel)] max-w-[55ch] leading-relaxed">
                        "{node.minersNote}"
                      </blockquote>
                    </div>
                  </section>
                )}
              </div>
            ) : (
              /* Fallback: Active Room or History Description for nodes without custom sections */
              <>
                <section className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 border-t border-[var(--color-blackened-steel)]/20 pt-16">
                  <div className="md:col-span-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-iron-ore)] opacity-60 block mb-2">01 // Architectural History</span>
                    <h2 className="font-sans text-sm uppercase tracking-[0.2em] font-bold text-[var(--color-blackened-steel)]">
                      {currentRoom ? currentRoom.name : "The History"}
                    </h2>
                  </div>
                  <div className="md:col-span-8">
                    <p className="font-serif text-xl md:text-2xl leading-relaxed text-[var(--color-blackened-steel)] max-w-[65ch]">
                      {currentRoom ? currentRoom.description : node.history}
                    </p>
                    {currentRoom?.quote && (
                      <blockquote className="mt-10 p-6 border-l-2 border-[var(--color-burnished-copper)] bg-[var(--color-blackened-steel)]/5 font-serif italic text-lg text-[var(--color-blackened-steel)] max-w-[55ch]">
                        "{currentRoom.quote}"
                      </blockquote>
                    )}
                  </div>
                </section>

                {/* The Dirt / Operational Details */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 border-t border-[var(--color-blackened-steel)]/20 pt-16 mt-16">
                  <div className="md:col-span-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-iron-ore)] opacity-60 block mb-2">02 // Materials & Dust</span>
                    <h2 className="font-sans text-sm uppercase tracking-[0.2em] font-bold text-[var(--color-blackened-steel)]">
                      The Dirt
                    </h2>
                  </div>
                  <div className="md:col-span-8">
                    <p className="font-sans text-base md:text-lg leading-relaxed text-[var(--color-iron-ore)] max-w-[65ch]">
                      {node.theDirt}
                    </p>
                    <blockquote className="mt-10 pl-6 border-l border-[var(--color-blackened-steel)]/30 font-serif italic text-xl text-[var(--color-blackened-steel)] max-w-[55ch] leading-relaxed">
                      "{node.minersNote}"
                    </blockquote>
                  </div>
                </section>
              </>
            )}

            {/* Available Objects in Building */}
            {nodeProducts.length > 0 && (
              <section className="border-t border-[var(--color-blackened-steel)]/20 pt-20 mt-20">
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-burnished-copper)] font-bold block mb-2">
                      03 // Authenticated Discoveries
                    </span>
                    <h2 className="font-serif font-bold text-3xl md:text-4xl uppercase tracking-tight text-[var(--color-blackened-steel)]">
                      Objects & Goods
                    </h2>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-iron-ore)]">
                    {nodeProducts.length} Items Available
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                  {nodeProducts.map((product) => {
                    const isClaimed = claimedIds.includes(product.id);
                    return (
                      <div 
                        key={product.id}
                        className="group cursor-pointer flex flex-col rugged-paper-card p-6 rounded-xs transition-all duration-300"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <div className="w-full aspect-[4/3] bg-[var(--color-blackened-steel)] overflow-hidden mb-6 rounded-xs relative border border-[#1E2224]/20">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover filter contrast-115 group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute top-3 left-3 bg-[#1E2224]/90 text-[#F2EBDD] font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 font-bold shadow-md">
                            {product.characteristics[0]?.value || "Verified"}
                          </div>
                        </div>
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="block font-mono text-[10px] uppercase tracking-widest text-[var(--color-iron-ore)] mb-2 font-semibold">
                              {product.weight !== "N/A" ? product.weight : "Handcrafted Object"}
                            </span>
                            <h3 className="font-serif font-extrabold text-2xl uppercase text-[var(--color-blackened-steel)] group-hover:text-[var(--color-burnished-copper)] transition-colors">
                              {product.name}
                            </h3>
                          </div>
                          <span className="font-serif font-extrabold text-lg text-[var(--color-blackened-steel)]">
                            ${product.price.toLocaleString()} AUD
                          </span>
                        </div>
                        {isClaimed && (
                          <div className="mt-4 pt-3 border-t border-[var(--color-blackened-steel)]/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[var(--color-burnished-copper)] font-bold">
                            <span>✓ Secured in Satchel</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        ) : (
          /* Product Detail View */
          <div className="flex flex-col pt-6">
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-6 w-full aspect-[4/5] bg-[var(--color-blackened-steel)] overflow-hidden rounded-sm border border-[var(--color-blackened-steel)]/20 shadow-2xl">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover filter brightness-95 contrast-110"
                />
              </div>
              
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-burnished-copper)] font-bold">
                    Authenticated Object
                  </span>
                  <span className="text-[var(--color-blackened-steel)]/30">•</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-iron-ore)]">
                    {selectedProduct.weight}
                  </span>
                </div>
                
                <h1 className="font-serif font-extrabold text-4xl md:text-6xl leading-tight uppercase tracking-tight text-[var(--color-blackened-steel)] mb-8">
                  {selectedProduct.name}
                </h1>
                
                <p className="font-sans text-lg leading-relaxed text-[var(--color-iron-ore)] mb-12 max-w-[55ch]">
                  {selectedProduct.description}
                </p>

                <div className="border-t border-b border-[var(--color-blackened-steel)]/20 py-8 my-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-[var(--color-iron-ore)] mb-1">
                      Exchange Value
                    </span>
                    <span className="font-serif font-bold text-3xl md:text-4xl text-[var(--color-blackened-steel)]">
                      ${selectedProduct.price.toLocaleString()} AUD
                    </span>
                  </div>

                  {claimedIds.includes(selectedProduct.id) ? (
                    <button disabled className="px-8 py-4 bg-[var(--color-iron-ore)] text-[var(--color-survey-paper)] font-sans text-xs font-semibold uppercase tracking-[0.2em] cursor-not-allowed rounded-xs">
                      Acquired & Verified
                    </button>
                  ) : (
                    <button 
                      onClick={() => onClaimItem(selectedProduct)}
                      className="px-10 py-5 bg-[var(--color-blackened-steel)] hover:bg-[var(--color-burnished-copper)] text-[var(--color-warm-ivory)] font-sans text-xs font-semibold uppercase tracking-[0.25em] transition-colors cursor-pointer rounded-xs shadow-lg"
                    >
                      Acquire Object
                    </button>
                  )}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 border-t border-[var(--color-blackened-steel)]/20 pt-16 mt-16">
              <div className="md:col-span-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-burnished-copper)] font-bold block mb-2">
                  Object Provenance
                </span>
                <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-blackened-steel)]">
                  The Story
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="font-serif text-xl leading-relaxed text-[var(--color-blackened-steel)] max-w-[65ch]">
                  {selectedProduct.narrative}
                </p>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 border-t border-[var(--color-blackened-steel)]/20 pt-16 mt-16">
              <div className="md:col-span-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-burnished-copper)] font-bold block mb-2">
                  Technical Characteristics
                </span>
                <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-blackened-steel)]">
                  Assayer's Report
                </h2>
              </div>
              <div className="md:col-span-8">
                <ul className="flex flex-col border-t border-[var(--color-blackened-steel)]/20 max-w-[65ch]">
                  {selectedProduct.characteristics.map((char, idx) => (
                    <li key={idx} className="py-5 border-b border-[var(--color-blackened-steel)]/20 flex justify-between items-baseline">
                      <span className="font-sans text-xs text-[var(--color-iron-ore)] uppercase tracking-[0.15em]">
                        {char.label}
                      </span>
                      <span className="font-serif font-bold text-base text-[var(--color-blackened-steel)] text-right">
                        {char.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

