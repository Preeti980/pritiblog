
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Twitter, Download } from "lucide-react";

export default function ProfileCard() {
  return (
    <div className="relative max-w-md mx-auto group rounded-2xl border border-border p-8 bg-background overflow-hidden transition duration-300 hover:shadow-2xl hover:-translate-y-2">

      {/* Glow Background */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition"></div>

      {/* Avatar */}

<div className="relative w-44 h-44 group">

  {/* Glow background */}
  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>

  {/* Avatar */}
  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-xl">

    <Image
      src="/avatar.png"
      alt="Priti Chauhan"
      fill
      className="object-cover transition duration-500 group-hover:scale-110 group-hover:rotate-3"
    />

  </div>

</div>



      {/* Name */}
      <h3 className="text-2xl font-semibold text-center">
        Priti Chauhan
      </h3>

      <p className="text-primary text-center text-sm mt-1">
        Full Stack Developer
      </p>

      {/* Bio */}
      <p className="mt-4 text-sm text-muted-foreground text-center">
        I build modern web applications and share practical tutorials about
        React, Next.js, and Tailwind CSS to help developers grow.
      </p>


      {/* Skills */}
      <div className="flex flex-wrap justify-center gap-2 mt-6">

        <span className="px-3 py-1 text-xs border rounded-full">
          React
        </span>

        <span className="px-3 py-1 text-xs border rounded-full">
          Next.js
        </span>

        <span className="px-3 py-1 text-xs border rounded-full">
          Tailwind
        </span>

        <span className="px-3 py-1 text-xs border rounded-full">
          JavaScript
        </span>

      </div>


      {/* Social Links */}
      <div className="flex justify-center gap-6 mt-6">

        <Link href="https://github.com" target="_blank" className="hover:text-primary transition">
          <Github size={20} />
        </Link>

        <Link href="https://linkedin.com" target="_blank" className="hover:text-primary transition">
          <Linkedin size={20} />
        </Link>

        <Link href="https://twitter.com" target="_blank" className="hover:text-primary transition">
          <Twitter size={20} />
        </Link>

      </div>


      {/* Resume Button */}
      <div className="text-center mt-6">

        <Link
          href="/resume.pdf"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-black hover:opacity-90 transition"
        >
          <Download size={16} />
          Download Resume
        </Link>

      </div>

    </div>
  );
}

