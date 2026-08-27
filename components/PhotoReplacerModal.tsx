'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, CheckCircle2, Image as ImageIcon, Sparkles, RefreshCw } from 'lucide-react';
import { SITE_DATA } from '@/data/content';

interface PhotoReplacerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPhotoSelected: (url: string | null) => void;
  currentPhotoUrl: string | null;
}

export function PhotoReplacerModal({
  isOpen,
  onClose,
  onPhotoSelected,
  currentPhotoUrl,
}: PhotoReplacerModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      onPhotoSelected(result);
      setSuccessNotice(true);
      setTimeout(() => setSuccessNotice(false), 3000);
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-neutral-950 border border-neutral-700 rounded-2xl p-6 sm:p-8 shadow-2xl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Title */}
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 rounded-md bg-neutral-900 border border-neutral-800 text-white">
              <ImageIcon className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-bold">
              FOUNDER PHOTOGRAPH
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
            Photo Management for {SITE_DATA.founder.name}
          </h3>

          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
            The website is engineered to load your personal portrait directly from <code className="text-white bg-black px-1.5 py-0.5 rounded border border-neutral-800">/public/abhay-maurya.jpg</code> with a premium monochrome treatment.
          </p>

          {/* Live Preview Drop Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
              dragOver
                ? 'border-white bg-neutral-900'
                : 'border-neutral-800 bg-black/60 hover:border-neutral-600 hover:bg-neutral-900/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 mx-auto flex items-center justify-center mb-3 text-neutral-300">
              <Upload className="w-5 h-5" />
            </div>

            <p className="text-sm font-semibold text-white mb-1">
              Click to select or drag & drop your photo
            </p>
            <p className="text-xs text-neutral-500">
              Live test your personal portrait instantly in the browser
            </p>
          </div>

          {/* Success Notice */}
          {successNotice && (
            <div className="mt-4 p-3 bg-neutral-900 border border-neutral-700 rounded-xl flex items-center gap-2 text-xs text-white">
              <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
              <span>Live preview updated with your photo!</span>
            </div>
          )}

          {/* Permanent Deployment Note */}
          <div className="mt-6 p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 text-xs space-y-2">
            <div className="flex items-center gap-2 text-white font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Permanent Replacement Instructions</span>
            </div>
            <p className="text-neutral-400 text-[11px] leading-relaxed">
              To permanently make your photo live on deployment, save your image file in the project folder as <strong className="text-white">public/abhay-maurya.jpg</strong>.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between gap-3">
            {currentPhotoUrl ? (
              <button
                onClick={() => {
                  onPhotoSelected(null);
                  onClose();
                }}
                className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset to default file</span>
              </button>
            ) : (
              <span className="text-[11px] text-neutral-500 font-mono">
                Current: /public/abhay-maurya.jpg
              </span>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 bg-white text-black text-xs font-bold rounded-full hover:bg-neutral-200 transition-colors"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
