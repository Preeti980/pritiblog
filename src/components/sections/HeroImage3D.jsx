
"use client";

import Image from "next/image";
import { useRef } from "react";

export default function HeroImage3D() {

  const cardRef = useRef(null);

  const handleMove = (e) => {
    const card = cardRef.current;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div className="w-full lg:w-1/2 mt-14 lg:mt-0 flex justify-center items-center perspective-[1200px]">

      {/* Glow */}
      <div className="absolute w-[380px] h-[380px] bg-gradient-to-tr from-purple-500/30 via-pink-500/20 to-orange-400/20 blur-[100px] rounded-full"></div>

      {/* Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative w-[320px] md:w-[380px] lg:w-[420px] 
        transition-transform duration-200 ease-out will-change-transform 
        rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl 
        p-6 shadow-2xl"
      >

        {/* Image Wrapper */}
        <div className="relative w-full h-[280px] md:h-[320px]">

          <Image
            src="/herohome.png"
            alt="developer"
            fill
            className="object-contain animate-float"
            priority
          />

        </div>

      </div>

    </div>
  );
}
