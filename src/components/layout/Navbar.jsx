
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Sun, Moon, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {

  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border bg-background/70 backdrop-blur-xl transition-all duration-300">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight flex items-center group"
        >
          <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent transition-all duration-300 group-hover:from-pink-500 group-hover:to-purple-600">
            Priti
          </span>

          <span className="text-foreground ml-1 transition-colors duration-300 group-hover:text-primary">
            Blog
          </span>
        </Link>


        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">

          {links.map((link) => {

            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-300
                ${
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >

                {link.name}

                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-primary transition-all duration-300
                  ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                />

              </Link>
            );
          })}


          {/* Resources Dropdown */}

<DropdownMenu>

  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition">
    Resources
  </DropdownMenuTrigger>

  <DropdownMenuContent className="w-[520px] p-6 grid grid-cols-2 gap-8">

    {/* Learn Section */}
    <div>

      <h3 className="font-semibold text-sm mb-3 text-primary">
        Learn
      </h3>

      <div className="flex flex-col gap-3">

        <Link
          href="/blog"
          className="text-sm hover:text-primary transition"
        >
          React Tutorials
        </Link>

        <Link
          href="/blog"
          className="text-sm hover:text-primary transition"
        >
          Next.js Guides
        </Link>

        <Link
          href="/blog"
          className="text-sm hover:text-primary transition"
        >
          Tailwind CSS UI
        </Link>

      </div>

    </div>


    {/* Community Section */}
    <div>

      <h3 className="font-semibold text-sm mb-3 text-primary">
        Community
      </h3>

      <div className="flex flex-col gap-3">

        <Link
          href="/blog"
          className="text-sm hover:text-primary transition"
        >
          Blog Articles
        </Link>

        <Link
          href="/about"
          className="text-sm hover:text-primary transition"
        >
          About PritiBlog
        </Link>

        <Link
          href="/contact"
          className="text-sm hover:text-primary transition"
        >
          Contact
        </Link>

      </div>

    </div>

  </DropdownMenuContent>

</DropdownMenu>


        </div>


        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">

          {/* Search */}
          <div className="relative">

            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />

            <Input
              placeholder="Search..."
              className="pl-8 w-[180px] focus-visible:ring-primary"
            />

          </div>


          {/* Login */}
          <Link href="/login">
            <Button variant="outline" className="transition hover:bg-muted">
              Login
            </Button>
          </Link>


          {/* Signup */}
          <Link href="/signup">
            <Button className="transition hover:opacity-90">
              Sign Up
            </Button>
          </Link>


          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="relative"
          >

            <Sun className="h-5 w-5 transition-all dark:scale-0 dark:-rotate-90" />

            <Moon className="absolute h-5 w-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />

          </Button>


          {/* Avatar */}
          <DropdownMenu>

            <DropdownMenuTrigger>

              <Avatar className="cursor-pointer transition hover:scale-105">

                <AvatarImage src="/avatar.png" />

                <AvatarFallback>PC</AvatarFallback>

              </Avatar>

            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">

              <DropdownMenuItem>
                Profile
              </DropdownMenuItem>

              <DropdownMenuItem>
                Dashboard
              </DropdownMenuItem>

              <DropdownMenuItem>
                Logout
              </DropdownMenuItem>

            </DropdownMenuContent>

          </DropdownMenu>

        </div>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden transition hover:scale-110"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>


      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300
        ${open ? "max-h-96 border-t border-border" : "max-h-0"}`}
      >

        <div className="flex flex-col items-center gap-6 py-6 bg-background">

          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-primary text-base font-medium transition"
            >
              {link.name}
            </Link>
          ))}

          {/* Resources link mobile */}
          <Link
            href="/blog"
            onClick={() => setOpen(false)}
            className="text-muted-foreground hover:text-primary text-base font-medium transition"
          >
            Resources
          </Link>


          <Link href="/login">
            <Button variant="outline" className="w-40">
              Login
            </Button>
          </Link>

          <Link href="/signup">
            <Button className="w-40">
              Sign Up
            </Button>
          </Link>

          <Button
            variant="outline"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            Toggle Theme
          </Button>

        </div>

      </div>

    </nav>
  );
}

