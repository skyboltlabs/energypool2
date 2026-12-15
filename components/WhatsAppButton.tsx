import React from 'react';

const WHATSAPP_NUMBER = '263773768592';
const DEFAULT_MESSAGE =
  'Hello Energy Pool, I would like to enquire about your waterproofing, painting, or plumbing services.';

export const WhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Energy Pool on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white pl-4 pr-4 sm:pr-5 py-3.5 rounded-full shadow-2xl shadow-emerald-950/30 hover:shadow-emerald-900/40 transition-all duration-300 hover:-translate-y-1"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-30"></span>
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative w-6 h-6"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.56 29.44l6.933-1.819A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.337 23.36 29.337 16S23.367 2.667 16.004 2.667zm7.752 18.811c-.325.917-1.904 1.749-2.629 1.856-.672.101-1.525.144-2.464-.155-.568-.181-1.296-.421-2.229-.827-3.92-1.691-6.48-5.637-6.677-5.899-.197-.261-1.595-2.123-1.595-4.048 0-1.925 1.008-2.875 1.365-3.264.357-.389.779-.485 1.04-.485.261 0 .523.005.752.016.24.011.565-.091.885.677.325.784 1.109 2.709 1.205 2.907.096.197.16.427.032.688-.128.261-.192.427-.384.651-.192.224-.405.501-.576.672-.192.192-.395.4-.171.784.224.384 1.003 1.653 2.155 2.677 1.483 1.323 2.731 1.733 3.115 1.925.384.192.608.16.832-.096.224-.256.96-1.12 1.216-1.504.256-.384.512-.32.864-.192.352.128 2.24 1.056 2.624 1.248.384.192.64.288.736.448.096.16.096.928-.229 1.845z" />
        </svg>
      </span>
      <span className="hidden sm:inline-block font-bold text-sm tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
};
