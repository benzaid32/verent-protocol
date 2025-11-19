import React from 'react';

const heroCamera = new URL('../assets/3D_clay_camera.png', import.meta.url).href;

const Visual: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[300px] md:min-h-[600px] flex items-center justify-center perspective-1000 pointer-events-none select-none">
      {/* Abstract Background Aura */}
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-50 via-white to-gray-50 rounded-[3rem] opacity-40"></div>

      {/* The Visual Container */}
      <div className="relative z-10 w-full max-w-2xl aspect-[4/3] flex items-center justify-center animate-float">
        
          {/* 
              REPLACE THIS SRC WITH YOUR GENERATED ASSET: 
              e.g. src="/assets/drone-clay-render.png" 
          */}
          <img 
            src={heroCamera} 
            alt="Verent Drone Concept" 
            className="w-full h-full object-contain drop-shadow-2xl transform scale-110 md:scale-125 translate-x-4 md:translate-x-8 mix-blend-multiply"
          />

      </div>
    </div>
  );
};

export default Visual;