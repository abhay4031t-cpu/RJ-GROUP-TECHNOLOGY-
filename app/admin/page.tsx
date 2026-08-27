'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { isAdminAuthenticated, loginAdmin, validateAdminCredentials } from '@/lib/adminAuth';
import {
  Lock,
  Mail,
  Key,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // If already authenticated, redirect straight to dashboard
  useEffect(() => {
    if (isAdminAuthenticated()) {
      router.replace('/admin/dashboard');
    } else {
      const timer = setTimeout(() => {
        setIsCheckingAuth(false);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Pre-submission client validation
    const validation = validateAdminCredentials(email, password);
    if (!validation.isValid) {
      setErrorMessage(validation.error || 'Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await loginAdmin(email, password);
      if (result.success) {
        // Redirect to dashboard
        router.push('/admin/dashboard');
      } else {
        setErrorMessage(result.error || 'Authentication failed. Please check your credentials.');
        setIsSubmitting(false);
      }
    } catch {
      setErrorMessage('An unexpected error occurred during sign in. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-neutral-400">Verifying session...</span>
        </div>
      </main>
    );
  }

  return (
    <main
      id="admin-login-page"
      className="min-h-screen bg-black text-white flex flex-col justify-between p-4 sm:p-6 md:p-10 selection:bg-white selection:text-black relative overflow-hidden"
    >
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/[0.015] rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Navigation */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Return to Public Website</span>
        </Link>
        <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500">
          <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
          <span className="hidden sm:inline">Administrative Portal</span>
        </div>
      </header>

      {/* Center Login Container */}
      <div className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
        <div className="rounded-2xl bg-neutral-950 border border-neutral-800/90 p-8 sm:p-10 shadow-2xl space-y-7">
          
          {/* Header & Logo */}
          <div className="text-center space-y-3">
            <div className="flex justify-center mb-4">
              <BrandLogo size="lg" variant="emblem" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              RJ GROUP Admin
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xs mx-auto leading-relaxed">
              Sign in with your administrator credentials to access the management dashboard.
            </p>
          </div>

          {/* Error Message Box */}
          {errorMessage && (
            <div
              id="admin-login-error"
              className="p-3.5 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-start gap-2.5 animate-in fade-in duration-200"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
              >
                Admin Email <span className="text-white">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
              >
                Password <span className="text-white">*</span>
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter administrator password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-black border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 p-1 cursor-pointer focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="admin-login-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-neutral-200 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 mt-3 cursor-pointer shadow-[0_4px_20px_rgba(255,255,255,0.1)] focus:outline-none focus:ring-2 focus:ring-white"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer note */}
          <div className="pt-3 text-center border-t border-neutral-900">
            <span className="text-[11px] text-neutral-500 block">
              RJ GROUP Technology • Private Administrative Environment
            </span>
          </div>

        </div>
      </div>

      {/* Bottom Footer Information */}
      <footer className="relative z-10 text-center text-xs text-neutral-600 py-3">
        <span>© {new Date().getFullYear()} RJ GROUP Technology. Authorized administrative access only.</span>
      </footer>
    </main>
  );
}
