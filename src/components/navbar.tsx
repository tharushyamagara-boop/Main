'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useContentStore, defaultNavMenuItems } from '@/lib/content-store';
import { useAdminStore } from '@/lib/admin-store';
import { EyeOff, Settings } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { contactInfo, navMenuItems } = useContentStore();
  const { currentAdmin } = useAdminStore();

  const links = (navMenuItems && navMenuItems.length > 0) ? navMenuItems : defaultNavMenuItems;
  const visibleLinks = links.filter((link) => link.visible !== false);
  const hiddenCount = links.length - visibleLinks.length;

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="w-full">
      {/* Top Header Bar (Contact Information) */}
      <div className="w-full bg-[#3b66b0] text-white text-xs py-2 px-6 lg:px-12 border-y border-blue-400/70 shadow-[0_0_12px_rgba(59,102,176,0.6)] hidden sm:block relative z-50">
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center gap-6 text-xs drop-shadow-sm">
            <span className="truncate max-w-xs md:max-w-md font-medium">{contactInfo.address}</span>
            <span className="text-blue-300">•</span>
            <span className="whitespace-nowrap font-medium">{contactInfo.phone}</span>
            <span className="text-blue-300">•</span>
            <span className="whitespace-nowrap font-medium">{contactInfo.email}</span>
          </div>
          {currentAdmin && (
            <div className="flex items-center gap-3">
              <Link
                href="/admin"
                className="flex items-center gap-1.5 text-[11px] font-headline font-bold text-[#3b66b0] hover:text-[#2b4c85] bg-blue-50/80 px-2.5 py-1 rounded-full border border-blue-200/60 transition-colors"
              >
                <Settings className="w-3 h-3 text-[#3b66b0]" />
                <span>Admin: {currentAdmin.name.split(' ')[0]}</span>
                {hiddenCount > 0 && (
                  <span className="flex items-center gap-1 bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                    <EyeOff className="w-2.5 h-2.5" /> {hiddenCount} hidden
                  </span>
                )}
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Main Navigation Header */}
      <header className="sticky top-0 z-50 w-full shadow-md bg-[#6cb166]">
        <nav className="w-full bg-[#6cb166] text-white px-5 lg:px-8 xl:px-12">
          <div className="w-full flex h-20 items-center justify-between">
            
            {/* Brand Logo Group - 2-line subtitle for clean fit without overflow */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 mr-3 lg:mr-5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform overflow-hidden p-1 shrink-0">
                <Image src="/logo.png" alt="ASSERWA Logo" width={48} height={48} className="object-contain w-full h-full" priority />
              </div>
              <div className="flex flex-col max-w-[140px] sm:max-w-[170px]">
                <span className="font-headline font-bold text-lg sm:text-xl tracking-tight text-[#3b66b0] group-hover:opacity-90 transition-opacity drop-shadow-sm leading-tight">
                  ASSERWA
                </span>
                <span className="text-[9px] sm:text-[10px] text-white/90 font-body uppercase tracking-wider font-semibold leading-tight">
                  Forum of Sewage Emptiers in Rwanda
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Group (Links + CTA) */}
            <div className="hidden xl:flex items-center gap-2 2xl:gap-4 flex-nowrap shrink-0 ml-auto">
              <div className="flex items-center gap-1.5 xl:gap-2 2xl:gap-3.5 flex-nowrap">
                {visibleLinks.map((link) => {
                  const isActive = pathname === link.href;

                  if (link.isBadge) {
                    return (
                      <Link
                        key={link.id || link.href}
                        href={link.href}
                        className={cn(
                          "text-[10px] 2xl:text-xs font-headline font-bold px-2 py-1 2xl:px-2.5 rounded-full whitespace-nowrap transition-all duration-200 flex items-center gap-1 shrink-0 shadow-sm",
                          isActive
                            ? "bg-white text-[#3b66b0] shadow-md"
                            : "bg-[#3b66b0]/40 text-white hover:bg-[#3b66b0]/70 border border-white/20"
                        )}
                      >
                        <Sparkles className="w-3 h-3 text-amber-300" />
                        <span>{link.name}</span>
                      </Link>
                    );
                  }

                  return (
                    <Link
                      key={link.id || link.href}
                      href={link.href}
                      className={cn(
                        "text-[11px] 2xl:text-xs font-bold tracking-tight 2xl:tracking-wider whitespace-nowrap transition-all duration-200 relative py-2 px-1 hover:text-white flex items-center shrink-0",
                        isActive ? "text-white font-extrabold" : "text-white/85"
                      )}
                    >
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Desktop CTA Buttons */}
              <div className="flex items-center gap-2 shrink-0 ml-1">
                <Button asChild size="sm" className="bg-white hover:bg-slate-50 text-[#3b66b0] font-headline text-xs font-bold px-3.5 shadow-sm whitespace-nowrap">
                  <Link href="/book">
                    Book Service
                  </Link>
                </Button>
                <Button asChild size="sm" className="bg-[#3b66b0] hover:bg-[#2b4c85] text-white font-headline text-xs font-bold px-3.5 2xl:px-4 shadow-md whitespace-nowrap">
                  <Link href="/contact">
                    Contact Us
                  </Link>
                </Button>
              </div>
            </div>

            {/* Mobile / Tablet Nav Toggle Button */}
            <button
              type="button"
              className="xl:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:bg-white/10 active:bg-white/20 rounded-lg focus:outline-none shrink-0 touch-manipulation"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle Navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile / Tablet Backdrop */}
          {isOpen && (
            <div
              className="fixed inset-0 top-20 bg-black/40 z-40 xl:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Mobile / Tablet Dropdown Menu */}
          {isOpen && (
            <div className="xl:hidden relative z-50 border-t border-white/15 bg-[#6cb166] p-4 pb-6 flex flex-col gap-1.5 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain shadow-xl">
              {visibleLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.id || link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "min-h-[44px] py-3 px-4 text-sm font-bold tracking-wide rounded-xl transition-colors flex items-center justify-between touch-manipulation active:scale-[0.99]",
                      isActive ? "bg-[#4d8748] text-white border border-white/25 shadow-sm" : "text-white/95 hover:bg-white/15 active:bg-white/20"
                    )}
                  >
                    <span>{link.name}</span>
                    {link.isBadge && (
                      <span className="bg-amber-400 text-slate-900 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        Event
                      </span>
                    )}
                  </Link>
                );
              })}
              {currentAdmin && (
                <div className="pt-2">
                  <Link
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="min-h-[44px] flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/15 active:bg-white/25 text-white text-sm font-bold font-headline touch-manipulation"
                  >
                    <span className="flex items-center gap-2">
                      <Settings className="w-4 h-4" /> Admin: Manage Menus
                    </span>
                    {hiddenCount > 0 && (
                      <span className="text-[11px] bg-amber-400 text-slate-900 px-2 py-0.5 rounded font-bold">
                        {hiddenCount} hidden
                      </span>
                    )}
                  </Link>
                </div>
              )}
              <div className="pt-3 border-t border-white/15 mt-2 space-y-2.5">
                <Button asChild className="w-full h-11 bg-white hover:bg-slate-50 text-[#3b66b0] font-headline text-sm font-bold shadow-sm touch-manipulation">
                  <Link href="/book" onClick={() => setIsOpen(false)}>
                    Book Service Online
                  </Link>
                </Button>
                <Button asChild className="w-full h-11 bg-[#3b66b0] hover:bg-[#2b4c85] text-white font-headline text-sm font-bold touch-manipulation">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Contact ASSERWA
                  </Link>
                </Button>
              </div>

              {currentAdmin && (
                <div className="pt-2 border-t border-white/15 mt-2 flex flex-col gap-1.5">
                  <Link
                    href="/admin/bookings"
                    onClick={() => setIsOpen(false)}
                    className="min-h-[44px] flex items-center justify-between py-2.5 px-4 rounded-xl bg-blue-900/60 active:bg-blue-900/80 text-white text-sm font-bold font-headline touch-manipulation"
                  >
                    <span className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-blue-300" /> Bookings &amp; Dispatch Console
                    </span>
                    <span className="text-[11px] bg-amber-400 text-slate-900 px-2 py-0.5 rounded font-bold">
                      Control
                    </span>
                  </Link>
                </div>
              )}
            </div>
          )}
        </nav>
      </header>
    </div>
  );
}
