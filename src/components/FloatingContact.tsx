"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/seo/site-config";

export default function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scroll visibility handler (show after 300px)
  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 300;
      setIsVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown, { passive: true });
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  // Close on Escape key and return focus
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      data-cta-location="floating_contact"
      aria-hidden={!isVisible}
      className={`fixed z-100 right-4 sm:right-6 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6 flex flex-col items-end gap-3 select-none transition-all duration-200 motion-reduce:transition-none ${
        isVisible
          ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
          : "opacity-0 scale-90 translate-y-4 pointer-events-none"
      }`}
    >
      {/* Contact Actions Stack */}
      <div
        id="floating-contact-actions"
        role="group"
        aria-label="ช่องทางการติดต่อ"
        aria-hidden={!isOpen}
        className={`flex flex-col items-end gap-2.5 transition-all duration-200 motion-reduce:transition-none ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-3 scale-95 pointer-events-none"
        }`}
      >
        {/* 1. Facebook/Messenger Button (Top) */}
        <a
          href={siteConfig.facebookPageAlt || siteConfig.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isOpen && isVisible ? 0 : -1}
          onClick={() => setIsOpen(false)}
          aria-label="ติดต่อ WMS Transport ทาง Facebook Messenger"
          className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#0084FF] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0084FF]"
        >
          <span
            aria-hidden="true"
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-navy text-white text-xs font-semibold shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
          >
            Messenger
          </span>
          <svg
            className="w-6 h-6 fill-current text-white"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.914 1.455 5.518 3.735 7.209v3.533l3.39-1.86c.91.252 1.876.388 2.875.388 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.443l-2.58-2.753-5.034 2.753 5.538-5.882 2.646 2.753 4.968-2.753-5.538 5.882z" />
          </svg>
        </a>

        {/* 2. Telephone Button (Middle) */}
        <a
          href={siteConfig.phoneHref}
          tabIndex={isOpen && isVisible ? 0 : -1}
          onClick={() => setIsOpen(false)}
          aria-label={`โทรหา WMS Transport ที่เบอร์ ${siteConfig.phone}`}
          className="group relative flex items-center justify-center w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#EF4444] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EF4444]"
        >
          <span
            aria-hidden="true"
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-navy text-white text-xs font-semibold shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 font-sans"
          >
            โทร {siteConfig.phone}
          </span>
          <Phone className="w-5 h-5 text-white" fill="currentColor" aria-hidden="true" />
        </a>

        {/* 3. LINE Button (Bottom Contact Action) */}
        <a
          href={siteConfig.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isOpen && isVisible ? 0 : -1}
          onClick={() => setIsOpen(false)}
          aria-label="ติดต่อ WMS Transport ผ่าน LINE"
          className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#06C755] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#06C755]"
        >
          <span
            aria-hidden="true"
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-navy text-white text-xs font-semibold shadow-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
          >
            LINE
          </span>
          <Image
            src="/images/LINE_icon.webp"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 object-contain shrink-0"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Main Toggle Button */}
      <button
        ref={toggleRef}
        type="button"
        tabIndex={isVisible ? 0 : -1}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="floating-contact-actions"
        aria-label={
          isOpen
            ? "ปิดช่องทางติดต่อ WMS Transport"
            : "เปิดช่องทางติดต่อ WMS Transport"
        }
        className="relative flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-linear-to-br from-blue-600 to-navy text-white shadow-xl shadow-blue-950/25 border border-white/20 hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 cursor-pointer"
      >
        <span
          className={`flex items-center justify-center transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "rotate-90 scale-105" : "rotate-0 scale-100"
          }`}
        >
          {isOpen ? (
            <X className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
          ) : (
            <MessageCircle
              className="w-6 h-6 sm:w-7 sm:h-7 text-white"
              aria-hidden="true"
            />
          )}
        </span>
      </button>
    </div>
  );
}
