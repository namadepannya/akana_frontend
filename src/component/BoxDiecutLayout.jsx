// src/components/layouts/BoxDiecutLayoutV3.jsx
import React from "react";

// -----------------------------------------------------------------
// Helper 1: Celah Lipat
// -----------------------------------------------------------------
const FoldGap = ({ heightClass, isBody = false, label = null }) => {
  return (
    <div className={`${heightClass} w-3 relative`}>
      {/* Garis lipat putus-putus - hanya muncul di body */}
      {isBody && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px border-l border-dashed border-gray-600" />
      )}
      {/* Label jika ada */}
      {label && (
        <span 
          className="absolute top-1/2 left-1/2 text-xs text-gray-600 bg-white px-1"
          style={{ 
            transform: 'translate(-50%, -50%)',
            writingMode: 'vertical-rl',
            zIndex: 20
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};

// -----------------------------------------------------------------
// Helper 2: Garis Dimensi
// -----------------------------------------------------------------
const DimensionLine = ({ text, direction, className }) => {
  const isVertical = direction === "vertical";
  
  const textClass = isVertical 
    ? "absolute -left-1 -translate-x-full pr-2 top-1/2 -translate-y-1/2" 
    : "absolute -top-3 -translate-y-full left-1/2 -translate-x-1/2 pb-2";

  const label = (text === "Tinggi (T)" || text === "Lebar Sheet Pola") ? (
    <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>{text}</span>
  ) : (
    <span>{text}</span>
  );

  return (
    <div className={`absolute ${className} flex items-center justify-center`}>
      <div className={isVertical ? "w-px h-full bg-black" : "h-px w-full bg-black"} />
      <div className={`absolute ${isVertical ? "top-0 h-px w-3" : "left-0 w-px h-3"} bg-black`} />
      <div className={`absolute ${isVertical ? "bottom-0 h-px w-3" : "right-0 w-px h-3"} bg-black`} />
      <span className={`${textClass} text-sm text-black`}>{label}</span>
    </div>
  );
};

// -----------------------------------------------------------------
// Variabel Ukuran
// -----------------------------------------------------------------
const wP = "w-48"; 
const wL = "w-32"; 
const hT = "h-64"; 
const hFlap = "h-24"; 
const wJoint = "w-12"; 

// -----------------------------------------------------------------
// Komponen Utama
// -----------------------------------------------------------------
export default function BoxDiecutLayoutV3() {
  return (
    <div className="p-20 bg-white flex justify-center text-black">
      <div className="relative">
        <div className="inline-flex flex-col">
          {/* BAGIAN 1: FLAP ATAS */}
          <div className="flex relative">
            <div className={`${wJoint}`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wP} ${hFlap} border-t border-l border-r border-black`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wL} ${hFlap} border-t border-l border-r border-black`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wP} ${hFlap} border-t border-l border-r border-black`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wL} ${hFlap} border-t border-l border-r border-black`} />
            <div className="absolute bottom-0 left-[calc(3rem+0.75rem)] right-0 h-px border-b border-dashed border-gray-600" />
            <span className="absolute bottom-0 right-9 -translate-y-1/2 bg-white px-2 text-xs text-gray-600">
              titik potong 1
            </span>
          </div>

          {/* BAGIAN 2: PANEL UTAMA (BODY) */}
          <div className="flex">
            <div className={`${wJoint} ${hT} border-l border-t border-b border-black relative flex items-center justify-center`}>
              <span className="text-gray-500 font-bold text-sm" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                Joint
              </span>
            </div>
            <FoldGap heightClass={hT} isBody={true} />
            <div className={`${wP} ${hT} border-t border-b border-black relative flex items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">P1</span>
            </div>
            <FoldGap heightClass={hT} isBody={true} />
            <div className={`${wL} ${hT} border-t border-b border-black relative flex items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">L1</span>
            </div>
            <FoldGap heightClass={hT} isBody={true} />
            <div className={`${wP} ${hT} border-t border-b border-black relative flex items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">P2</span>
            </div>
            <FoldGap heightClass={hT} isBody={true} label="Titik Potong 3" />
            <div className={`${wL} ${hT} border-t border-b border-r border-black relative flex items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">L2</span>
            </div>
          </div>

          {/* BAGIAN 3: FLAP BAWAH */}
          <div className="flex relative">
            <div className={`${wJoint}`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wP} ${hFlap} border-b border-l border-r border-black`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wL} ${hFlap} border-b border-l border-r border-black`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wP} ${hFlap} border-b border-l border-r border-black`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            <div className={`${wL} ${hFlap} border-b border-l border-r border-black`} />
            <div className="absolute top-0 left-[calc(3rem+0.75rem)] right-0 h-px border-t border-dashed border-gray-600" />
            <span className="absolute top-3 right-9 -translate-y-1/2 bg-white px-2 text-xs text-gray-600">
              titik potong 2
            </span>
          </div>
        </div>
        
        {/* === GARIS DIMENSI === */}
        <DimensionLine text="Tinggi (T)" direction="vertical" className="left-[-4rem] top-[6rem] h-64" />
        <DimensionLine text="Flap (L/2)" direction="vertical" className="left-[-5rem] top-0 h-24" />
        <DimensionLine text="Flap (L/2)" direction="vertical" className="left-[-5rem] top-[calc(6rem+16rem)] h-24" />
        <DimensionLine text="Joint" direction="horizontal" className="bottom-[-3rem] left-0 w-12" />
        <DimensionLine text="Panjang (P)" direction="horizontal" className="top-[-2rem] left-[calc(3rem+0.75rem)] w-48" />
        <DimensionLine text="Lebar (L)" direction="horizontal" className="top-[-2rem] left-[calc(3rem+0.75rem+12rem+0.75rem)] w-32" />
        <DimensionLine text="Panjang (P)" direction="horizontal" className="top-[-2rem] left-[calc(3rem+0.75rem+12rem+0.75rem+8rem+0.75rem)] w-48" />
        <DimensionLine text="Lebar (L)" direction="horizontal" className="top-[-2rem] left-[calc(3rem+0.75rem+12rem+0.75rem+8rem+0.75rem+12rem+0.75rem)] w-32" />
        <DimensionLine 
          text="Panjang Sheet Pola" 
          direction="horizontal" 
          className="bottom-[-5rem] left-0 w-[calc(3rem+0.75rem+12rem+0.75rem+8rem+0.75rem+12rem+0.75rem+8rem)]" 
        />
        <DimensionLine 
          text="Lebar Sheet Pola" 
          direction="vertical" 
          className="right-[-4rem] top-0 h-[calc(6rem+16rem+6rem)]" 
        />
      </div>
    </div>
  );
}