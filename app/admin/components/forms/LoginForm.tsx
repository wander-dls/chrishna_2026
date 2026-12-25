
"use client";
import { useLoginForm } from "../hooks/useLoginForm"
import type { LoginFormProps } from "@/lib/auth"
import logoVertical from "@/public/images/logos/chrishna-logo-stacked.svg"
import Image from "next/image";

// Icons
import { Eye, EyeOff} from "lucide-react"

// Shadcn
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";

export default function LoginForm({ redirectTo = "/admin" }: LoginFormProps) {
  const {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    isSubmitting,
    error,
    handleSubmit,
    handleShowPassword
  } = useLoginForm({ redirectTo })

  

  return (
    <main className="grid grid-cols-1 sm:grid-cols-2 min-h-screen overflow-hidden ">
    
    
        {/* Left Panel */}
        <section className="flex justify-center items-center px-6 py-12">
          {/* Heading */}
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <Image src={logoVertical} alt="Chrishna Photography" loading="eager" className="h-56 w-auto"/>
            <h1 className="font-heading text-4xl">Welcome Back</h1>
            <p className="text-center text-chrishna-muted">Your memories are waiting. Sign in to access your private gallery and revisit the moments captured just for you.</p>

            {/* login form */}
            <form onSubmit={handleSubmit} className="mt-4 w-full space-y-1">
                {/* Email Field */}
                <div className="flex flex-col">
                    <Label htmlFor="email" className="mb-2">Email</Label>
                    <Input
                      id="email" 
                      value={email} 
                      onChange={e => setEmail(e.target.value)} 
                      type="email" 
                      autoComplete="email" 
                      placeholder="you@example.com" 
                      required 
                      className="w-full"
                    />
                </div>
                
                {/* Password Field */}
                <div className="flex flex-col">
                    <Label htmlFor="password" className="mb-2 mt-2">Password</Label>
                    <div className="relative">
                      <Input
                        id="password" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        type={showPassword ? "text" : "password"} 
                        autoComplete="current-password" 
                        placeholder="enter your password" 
                        required 
                        className="w-full"
                      />
                      <button
                          type="button"
                          onClick={handleShowPassword}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {
                      error && (
                        <div role="alert" className="rounded-md mt-4 border border-destructive/30 bg-destructive/10 px-30 text-sm text-destructive">
                            {error}
                        </div>
                      )
                    }
                    <div className="mt-4">
                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isSubmitting}>
                          {isSubmitting ? "Signing in..." : "Sign In"}
                      </Button>
                    </div>
                </div>
            </form>
          </div>
      
        </section>

        {/* Right Panel */}
        <section className="flex items-center">
          {/* Photography and editorial content */}
          <div>
            <Image 
              src="/images/placeholders/form/temp-form-pic.jpeg"
              alt="Login Form Photo"
              width={1024}
              height={1024}/>
          </div>
        </section>
    </main>
  )
}

