
"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomeHero() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section className="relative container mx-auto px-6 py-24 lg:flex lg:items-center lg:gap-16 overflow-hidden">

      {/* 🎥 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-[-3]"
      >
        <source src="/video/vid.mp4" type="video/mp4" />
      </video>

      {/* 🌑 Overlay (important) */}
      <div className="absolute inset-0 bg-black/60 z-[-2]" />


      {/* Background Glow (kept) */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-500/20 blur-[100px] rounded-full"></div>


      {/* Left Content */}
      <div
        className={`w-full lg:w-1/2 text-center lg:text-left relative z-10 transition-all duration-1000
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur mb-6 text-sm text-white hover:scale-105 transition">
          🚀 Developer Knowledge Hub
        </div>


        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">

          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent animate-gradient">
            Discover Ideas
          </span>

          <br />

          From Developers

        </h1>


        {/* Description */}
        <p className="mt-6 text-lg text-gray-300 max-w-xl mx-auto lg:mx-0">
          Explore modern web development tutorials, stories, and insights
          from developers around the world.
        </p>


        {/* Search */}
        <div className="mt-8 backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl shadow-lg p-2 flex items-center max-w-md mx-auto lg:mx-0 transition focus-within:ring-2 focus-within:ring-primary">

          <Search className="ml-2 text-gray-300" size={20} />

          <input
            type="text"
            placeholder="Search articles..."
            className="flex-1 px-3 py-2 bg-transparent outline-none text-white placeholder-gray-400"
          />

          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:scale-105 transition">
            Search
          </button>

        </div>


        {/* Buttons */}
        <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">

          <Link href="/blog">
            <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium shadow-lg hover:scale-105 hover:shadow-xl transition">
              Start Reading
            </button>
          </Link>

          <Link href="/write">
            <button className="px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 hover:scale-105 transition">
              Write a Blog
            </button>
          </Link>

        </div>

      </div>


      {/* Right Illustration */}
      <div className="w-full lg:w-1/2 mt-14 lg:mt-0 relative flex justify-center z-10">

        <Image
          src="https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg"
          alt="developer illustration"
          width={500}
          height={500}
          className="max-w-lg w-full animate-float opacity-90"
        />

      </div>

    </section>
  );
}

