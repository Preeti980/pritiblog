
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FcGoogle } from "react-icons/fc";

export default function SignupPage() {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen grid md:grid-cols-2">

      {/* Left Image Section */}
      <div className="relative hidden md:block">

        <Image
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt="developer"
          fill
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">

          <div className="text-white text-center px-10">

            <h1 className="text-4xl font-bold">
              Join PritiBlog
            </h1>

            <p className="mt-4 text-lg">
              Start learning modern web development with tutorials,
              resources and guides.
            </p>

          </div>

        </div>

      </div>


      {/* Right Signup Section */}
      <div className="flex items-center justify-center px-6">

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="text-center">

            <h2 className="text-3xl font-bold">
              Create Account
            </h2>

            <p className="text-muted-foreground mt-2">
              Sign up to explore PritiBlog
            </p>

          </div>


          {/* Form */}
          <form className="mt-8 flex flex-col gap-4">

            {/* Name */}
            <div>

              <label className="text-sm font-medium">
                Full Name
              </label>

              <Input
                type="text"
                placeholder="Your name"
                className="mt-2"
              />

            </div>


            {/* Email */}
            <div>

              <label className="text-sm font-medium">
                Email
              </label>

              <Input
                type="email"
                placeholder="you@example.com"
                className="mt-2"
              />

            </div>


            {/* Password */}
            <div className="relative">

              <label className="text-sm font-medium">
                Password
              </label>

              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                className="mt-2 pr-10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-muted-foreground"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>

            </div>


            {/* Signup Button */}
            <Button className="w-full mt-2">
              Sign Up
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


          {/* Google Signup */}
         <Button
  variant="outline"
  className="w-full flex items-center justify-center gap-2"
>
  <FcGoogle size={20} />
  Continue with Google
</Button>


          {/* Login Link */}
          <p className="text-sm text-center mt-6 text-muted-foreground">

            Already have an account?

            <Link
              href="/login"
              className="text-primary ml-1 hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </main>
  );
}

