import { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { smoothScrollTo } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  onOpenModal: (mode: "free" | "lifetime") => void;
}

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "How It Works", href: "#how-it-works" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section smoothly via GSAP ScrollTrigger
  useEffect(() => {
    const sections = ["#hero", "#story", "#features", "#pricing", "#how-it-works"];
    const triggers: ScrollTrigger[] = [];

    const timer = setTimeout(() => {
      sections.forEach((selector) => {
        const el = document.querySelector(selector);
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: "top 45%",
            end: "bottom 45%",
            onEnter: () => setActiveSection(selector),
            onEnterBack: () => setActiveSection(selector),
          })
        );
      });
    }, 350);

    return () => {
      clearTimeout(timer);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    setActiveSection(href);
    smoothScrollTo(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-6",
          scrolled ? "pt-3" : "pt-5"
        )}
      >
        <div
          className={cn(
            "mx-auto max-w-6xl flex items-center justify-between rounded-full px-5 sm:px-7 py-3 transition-all duration-300",
            scrolled
              ? "bg-white/90 backdrop-blur-xl shadow-[0_14px_34px_rgba(37,87,246,0.1)] border border-white"
              : "bg-white/75 backdrop-blur-md shadow-[0_8px_24px_rgba(37,87,246,0.06)] border border-white/80"
          )}
        >
          {/* Brand Logo matching Kasirify Minimalist style */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-[#3B6AF8] to-[#2557F6] text-white font-extrabold text-base shadow-[0_8px_18px_rgba(37,87,246,0.3)] group-hover:scale-105 transition-transform">
              K
            </span>
            <span className="text-xl font-extrabold tracking-tight text-[#2557F6]">
              Kasirify<span className="text-[#2557F6]">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "px-4 py-2 rounded-full text-[13px] font-bold transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-[#EBF0FF] text-[#2557F6]"
                      : "text-[#6B7280] hover:text-[#111827] hover:bg-[#EBF0FF]"
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTAs + Geometric Drawer Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenModal("lifetime")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#EBF0FF] px-4 py-2 text-xs font-bold text-[#2557F6] hover:bg-[#DDE4FC] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Lifetime Deal
            </button>
            <Button
              size="sm"
              onClick={() => onOpenModal("free")}
              className="hidden sm:inline-flex"
            >
              Start Free
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>

            {/* Minimalist 2-line Menu Icon matching Screen 1 & Screen 3 */}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation drawer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EBF0FF] text-[#111827] hover:bg-[#2557F6] hover:text-white transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Screen 3 Inspired Geometric Minimalist Slide-Over Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 transition-all duration-300",
          drawerOpen
            ? "pointer-events-auto bg-[#111827]/35 backdrop-blur-xs opacity-100"
            : "pointer-events-none opacity-0"
        )}
        onClick={() => setDrawerOpen(false)}
      >
        <aside
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "absolute right-4 top-4 bottom-4 w-[calc(100%-2rem)] max-w-[340px] rounded-[36px] bg-white p-7 shadow-[0_28px_64px_rgba(26,63,184,0.24)] overflow-hidden flex flex-col transition-transform duration-300 ease-out",
            drawerOpen ? "translate-x-0" : "translate-x-[120%]"
          )}
        >
          {/* Signature Geometric Circles from Screen 3 of kasirlandingpage.html */}
          <div className="pointer-events-none absolute -top-14 -right-14 h-[230px] w-[230px] rounded-full bg-[#2557F6]" />
          <div className="pointer-events-none absolute -bottom-10 right-5 h-[120px] w-[120px] rounded-full bg-[#EBF0FF]" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              ● BUKA • KASIRIFY
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close drawer"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="relative z-10 mt-14 flex flex-col gap-5 pl-2">
            {[
              { label: "Live POS Playground", href: "#hero" },
              { label: "The Kasirify Story", href: "#story" },
              { label: "Core Features", href: "#features" },
              { label: "Freemium vs Lifetime", href: "#pricing" },
              { label: "How It Works", href: "#how-it-works" },
              { label: "Start Free Account", action: () => onOpenModal("free") },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => {
                    if (item.action) {
                      setDrawerOpen(false);
                      item.action();
                    } else if (item.href) {
                      handleNavClick(item.href);
                    }
                  }}
                  className={cn(
                    "text-left text-[17px] font-bold transition-all hover:text-[#2557F6] hover:translate-x-1.5 cursor-pointer",
                    item.href && activeSection === item.href
                      ? "text-[#2557F6]"
                      : "text-[#111827]"
                  )}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="relative z-10 mt-auto pl-2 pb-2 flex flex-col gap-3">
            <p className="text-xs font-medium text-[#6B7280] max-w-[190px]">
              AI-powered minimalist POS for modern cafes & F&B.
            </p>
            <Button
              size="sm"
              className="w-fit"
              onClick={() => {
                setDrawerOpen(false);
                onOpenModal("lifetime");
              }}
            >
              Get Lifetime Access
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
