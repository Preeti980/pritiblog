
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen relative overflow-hidden grid md:grid-cols-2">

      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-600/20 via-indigo-500/20 to-pink-500/20"></div>

      {/* Floating Shapes */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl"></div>


      {/* Left Image */}
      <div className="relative hidden md:block">

        <Image
          src="/login.png"
          alt="developer"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

          <div className="text-white text-center px-10">

            <h1 className="text-4xl font-bold">
              Welcome to PritiBlog
            </h1>

            <p className="mt-4 text-lg opacity-90">
              Learn modern web development with tutorials,
              guides and resources.
            </p>

          </div>

        </div>

      </div>


      {/* Right Login Card */}
      <div className="flex items-center justify-center px-6">

        <div className="w-full max-w-md backdrop-blur-xl bg-background/80 border border-border rounded-2xl p-8 shadow-xl">

          {/* Title */}
          <div className="text-center">

            <h2 className="text-3xl font-bold">
              Login
            </h2>

            <p className="text-muted-foreground mt-2">
              Continue reading PritiBlog
            </p>

          </div>


          {/* Form */}
          <form className="mt-8 flex flex-col gap-4">

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email</label>

              <Input
                type="email"
                placeholder="you@example.com"
                className="mt-2 focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>


            {/* Password */}
            <div className="relative">

              <label className="text-sm font-medium">
                Password
              </label>

              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="mt-2 pr-10 focus-visible:ring-2 focus-visible:ring-primary"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-muted-foreground"
              >
                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>

            </div>


            {/* Login Button */}
            <Button className="w-full mt-2 hover:scale-[1.02] transition">
              Login
            </Button>

          </form>


          {/* Divider */}
          <div className="flex items-center gap-3 my-6">

            <div className="h-px bg-border flex-1"></div>

            <span className="text-xs text-muted-foreground">
              OR
            </span>

            <div className="h-px bg-border flex-1"></div>

          </div>


          {/* Google Login */}
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-2 hover:bg-muted transition"
          >
            <FcGoogle size={20}/>
            Continue with Google
          </Button>


          {/* Signup */}
          <p className="text-sm text-center mt-6 text-muted-foreground">

            Do not have an account?

            <Link
              href="/signup"
              className="text-primary ml-1 hover:underline"
            >
              Sign up
            </Link>

          </p>

        </div>

      </div>

    </main>
  );
}

