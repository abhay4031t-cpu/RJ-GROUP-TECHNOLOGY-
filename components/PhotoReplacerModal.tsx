'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, CheckCircle2, Image as ImageIcon, Sparkles, RefreshCw } from 'lucide-react';
import { SITE_DATA } from '@/data/content';
import { uploadFounderPhoto } from '@/lib/siteConfig';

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
  const [isUploading, setIsUploading] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage('File exceeds 10MB limit. Please upload a smaller image.');
      return;
    }

    setErrorMessage(null);
    setIsUploading(true);

    try {
      const res = await uploadFounderPhoto(file);
      if (res.success && res.imagePath) {
        onPhotoSelected(res.imagePath);
        setSuccessNotice(true);
        setTimeout(() => setSuccessNotice(false), 3000);
      } else {
        setErrorMessage(res.error || 'Upload failed');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error uploading file');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-white border border-[#E4E7EC] rounded-3xl p-6 sm:p-8 shadow-2xl text-[#101828]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#F5F8FC] text-[#667085] hover:text-[#101828] hover:bg-[#E4E7EC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Title */}
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#155EEF]">
              <ImageIcon className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#155EEF] font-bold">
              FOUNDER PORTRAIT
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[#101828] tracking-tight mb-2">
            Photo Management for {SITE_DATA.founder.name}
          </h3>

          <p className="text-xs sm:text-sm text-[#475467] leading-relaxed mb-6">
            The website is engineered to load your personal portrait directly from <code className="text-[#155EEF] bg-[#EFF6FF] px-1.5 py-0.5 rounded border border-[#DBEAFE] font-semibold">/public/abhay-maurya.jpg</code>.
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
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
              dragOver
                ? 'border-[#155EEF] bg-[#EFF6FF]'
                : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#155EEF] hover:bg-[#EFF6FF]/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] mx-auto flex items-center justify-center mb-3 text-[#155EEF]">
              <Upload className="w-5 h-5" />
            </div>

            <p className="text-sm font-bold text-[#101828] mb-1">
              Click to select or drag & drop your photo
            </p>
            <p className="text-xs text-[#667085]">
              Live test your personal portrait instantly in the browser
            </p>
          </div>

          {/* Success Notice */}
          {successNotice && (
            <div className="mt-4 p-3 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl flex items-center gap-2 text-xs text-[#065F46] font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
              <span>Live preview updated with your photo!</span>
            </div>
          )}

          {/* Error Notice */}
          {errorMessage && (
            <div className="mt-4 p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-xs text-rose-800 font-mono whitespace-pre-line leading-relaxed">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1" />
              <div className="flex-1 overflow-x-auto">{errorMessage}</div>
            </div>
          )}

          {/* Permanent Deployment Note */}
          <div className="mt-6 p-4 rounded-2xl bg-[#F5F8FC] border border-[#E4E7EC] text-xs space-y-1.5">
            <div className="flex items-center gap-2 text-[#101828] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#155EEF]" />
              <span>Permanent Replacement Instructions</span>
            </div>
            <p className="text-[#475467] text-[11px] leading-relaxed">
              To permanently make your photo live on deployment, save your image file in the project folder as <strong className="text-[#101828]">public/abhay-maurya.jpg</strong>.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-4 border-t border-[#F2F4F7] flex items-center justify-between gap-3">
            {currentPhotoUrl ? (
              <button
                onClick={() => {
                  onPhotoSelected(null);
                  onClose();
                }}
                className="text-xs text-[#667085] hover:text-[#101828] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset to default file</span>
              </button>
            ) : (
              <span className="text-[11px] text-[#667085] font-mono">
                Current: /public/abhay-maurya.jpg
              </span>
            )}

            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-[#155EEF] hover:bg-[#2563EB] text-white text-xs font-bold rounded-full transition-colors cursor-pointer shadow-sm"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
