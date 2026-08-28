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
      <main className="min-h-screen bg-[#F5F8FC] text-[#101828] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-[#155EEF] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-[#667085]">Verifying session...</span>
        </div>
      </main>
    );
  }

  return (
    <main
      id="admin-login-page"
      className="min-h-screen bg-[#F5F8FC] text-[#101828] flex flex-col justify-between p-4 sm:p-6 md:p-10 selection:bg-[#155EEF] selection:text-white relative overflow-hidden"
    >
      {/* Top Header Navigation */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#475467] hover:text-[#155EEF] transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Return to Public Website</span>
        </Link>
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#667085]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#155EEF]" />
          <span className="hidden sm:inline">Administrative Portal</span>
        </div>
      </header>

      {/* Center Login Container */}
      <div className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
        <div className="rounded-3xl bg-white border border-[#E4E7EC] p-8 sm:p-10 shadow-[0_12px_40px_rgba(21,94,239,0.06)] space-y-7">
          
          {/* Header & Logo */}
          <div className="text-center space-y-3">
            <div className="flex justify-center mb-4">
              <BrandLogo size="lg" variant="emblem" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101828]">
              RJ GROUP Admin
            </h1>
            <p className="text-xs sm:text-sm text-[#475467] max-w-xs mx-auto leading-relaxed">
              Sign in with your administrator credentials to access the management dashboard.
            </p>
          </div>

          {/* Error Message Box */}
          {errorMessage && (
            <div
              id="admin-login-error"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5 animate-in fade-in duration-200"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
              >
                Admin Email <span className="text-[#155EEF]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-sm text-[#101828] placeholder-[#98A2B3] focus:outline-none focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF] transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
              >
                Password <span className="text-[#155EEF]">*</span>
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter administrator password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-sm text-[#101828] placeholder-[#98A2B3] focus:outline-none focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF] transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#98A2B3] hover:text-[#101828] p-1 cursor-pointer focus:outline-none"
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
              className="w-full py-3.5 bg-[#155EEF] hover:bg-[#2563EB] text-white font-bold text-sm rounded-xl transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 mt-3 cursor-pointer shadow-[0_4px_14px_rgba(21,94,239,0.25)] focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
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
          <div className="pt-3 text-center border-t border-[#F2F4F7]">
            <span className="text-[11px] text-[#667085] block">
              RJ GROUP Technology • Private Administrative Environment
            </span>
          </div>

        </div>
      </div>

      {/* Bottom Footer Information */}
      <footer className="relative z-10 text-center text-xs text-[#667085] py-3">
        <span>© {new Date().getFullYear()} RJ GROUP Technology. Authorized administrative access only.</span>
      </footer>
    </main>
  );
}
