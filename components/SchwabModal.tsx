"use client";

import { useState } from "react";
import { SCHWAB_MODAL_TEXT } from "@/lib/constants";

type SchwabModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
};

export function SchwabModal({ isOpen, onClose, onContinue }: SchwabModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-charcoal/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="schwab-modal-title"
        className="relative bg-white max-w-2xl w-full p-6 md:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
      >
        <h2
          id="schwab-modal-title"
          className="font-display text-xl text-charcoal mb-4"
        >
          Important Notice
        </h2>
        <p className="text-sm text-charcoal/80 leading-relaxed whitespace-pre-line mb-6">
          {SCHWAB_MODAL_TEXT}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 border border-charcoal/20 text-charcoal text-sm uppercase tracking-wider hover:bg-light-gray transition-colors"
          >
            Go Back
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm uppercase tracking-wider transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export function useSchwabModal() {
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);

  const openSchwabLink = (url: string) => {
    setPendingUrl(url);
  };

  const close = () => setPendingUrl(null);

  const continueToLink = () => {
    if (pendingUrl) {
      window.open(pendingUrl, "_blank", "noopener,noreferrer");
      setPendingUrl(null);
    }
  };

  return {
    isOpen: pendingUrl !== null,
    openSchwabLink,
    close,
    continueToLink,
  };
}

export default function SchwabLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { isOpen, openSchwabLink, close, continueToLink } = useSchwabModal();

  return (
    <>
      <button
        type="button"
        onClick={() => openSchwabLink(href)}
        className={className}
      >
        {children}
      </button>
      <SchwabModal
        isOpen={isOpen}
        onClose={close}
        onContinue={continueToLink}
      />
    </>
  );
}
