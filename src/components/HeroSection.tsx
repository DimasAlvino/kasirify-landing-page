import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Plus,
  CheckCircle2,
  QrCode,
  TrendingUp,
  RotateCcw,
  Zap,
  ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  INITIAL_MENU_ITEMS,
  type MenuCategory,
  type PosMenuItem,
} from "@/data/kasirifyData";
import { cn, formatIDR } from "@/lib/utils";

interface HeroSectionProps {
  onOpenModal: (mode: "free" | "lifetime") => void;
}

const CATEGORIES: MenuCategory[] = ["Kopi", "Non-Kopi", "Pastry", "Bundling"];

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cartBadgeRef = useRef<HTMLSpanElement>(null);
  const aiPulseRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Kopi");
  const [menuItems, setMenuItems] = useState<PosMenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedId, setSelectedId] = useState<string>("aren-latte");
  const [cart, setCart] = useState<Record<string, number>>({ "aren-latte": 2 });
  const [drawerView, setDrawerView] = useState<"menu" | "qris" | "paid">("menu");
  const [completedSales, setCompletedSales] = useState<number>(3840000);
  const [lastEvent, setLastEvent] = useState<string>(
    "AI predicts +25% Kopi Susu surge at 19:00"
  );

  // Filter items for active category
  const visibleItems = menuItems.filter((item) => item.category === activeCategory);
  const activeItem =
    visibleItems.find((i) => i.id === selectedId) ?? visibleItems[0];

  const cartEntries = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({
      item: menuItems.find((m) => m.id === id)!,
      qty,
    }))
    .filter((entry) => Boolean(entry.item));

  const cartCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const cartTotal = cartEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
  const cartProfit = cartEntries.reduce(
    (sum, e) => sum + (e.item.price - e.item.cost) * e.qty,
    0
  );

  // GSAP Entrance & Ambient Motion
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-badge",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 }
      )
        .fromTo(
          ".hero-word",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.045, duration: 0.65 },
          "-=0.3"
        )
        .fromTo(
          ".hero-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.35"
        )
        .fromTo(
          ".hero-cta-group",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.5 },
          "-=0.3"
        )
        .fromTo(
          ".hero-device",
          { y: 36, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75 },
          "-=0.55"
        )
        .fromTo(
          ".hero-float-card",
          { y: 24, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 0.65 },
          "-=0.45"
        );

      // Gentle ambient float on secondary insight cards
      gsap.to(".hero-float-ai", {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-margin", {
        y: 7,
        duration: 3.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Interactive mouse tilt on the hero showcase stage
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current || window.innerWidth < 1024) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(".hero-device", {
      rotateY: x * 6,
      rotateX: -y * 5,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1200,
    });
    gsap.to(".hero-float-ai", {
      x: x * -14,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  const handleStageMouseLeave = () => {
    gsap.to(".hero-device", {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: "power3.out",
    });
    gsap.to(".hero-float-ai", {
      x: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  const triggerCartBounce = () => {
    if (cartBadgeRef.current) {
      gsap.fromTo(
        cartBadgeRef.current,
        { scale: 1.55 },
        { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.45)" }
      );
    }
    if (aiPulseRef.current) {
      gsap.fromTo(
        aiPulseRef.current,
        { scale: 1.03, borderColor: "#2557F6" },
        { scale: 1, borderColor: "rgba(221, 228, 252, 0.9)", duration: 0.5 }
      );
    }
  };

  const handleQuickAdd = (item: PosMenuItem) => {
    if (item.stock <= 0) return;

    setMenuItems((prev) =>
      prev.map((m) => (m.id === item.id ? { ...m, stock: m.stock - 1 } : m))
    );
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    setSelectedId(item.id);
    setDrawerView("menu");
    const margin = item.price - item.cost;
    setLastEvent(
      `Auto-deducted 1× ${item.name} • +${formatIDR(margin)} net profit`
    );
    triggerCartBounce();
  };

  const handlePayQris = () => {
    if (cartTotal === 0) return;
    setCompletedSales((prev) => prev + cartTotal);
    setLastEvent(
      `QRIS settled ${formatIDR(cartTotal)} • +${formatIDR(cartProfit)} net margin locked`
    );
    setCart({});
    setDrawerView("paid");
    triggerCartBounce();
  };

  const handleResetDemo = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    setCart({ "aren-latte": 2 });
    setActiveCategory("Kopi");
    setSelectedId("aren-latte");
    setDrawerView("menu");
    setLastEvent("Demo POS reset • Tap + on any capsule card to test");
  };

  const headlineWords = [
    "Run",
    "a",
    "Busy",
    "Cafe",
    "Without",
    "Losing",
    "Profit",
    "to",
    "Guesswork.",
  ];

  const getVisualClass = (theme: PosMenuItem["visualTheme"]) => {
    switch (theme) {
      case "warm":
        return "kasir-product-warm text-[#78350F]";
      case "matcha":
        return "kasir-product-matcha text-[#14532D]";
      case "pastry":
        return "kasir-product-pastry text-[#7C2D12]";
      default:
        return "kasir-product-cool text-[#1A3FB8]";
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative pt-24 sm:pt-28 pb-12 sm:pb-18 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle Architectural Background Circles echoing Kasirify Screen 3 */}
      <div className="pointer-events-none absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full bg-[#DDE4FC]/70 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-28 h-[340px] w-[340px] rounded-full bg-white/70 blur-2xl" />

      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center relative z-10">
        {/* LEFT COLUMN: Copy & Primary CTAs */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <div className="hero-badge mb-5">
            <Badge className="px-4 py-2 text-[12px] border border-[#DDE4FC]">
              <Sparkles className="h-3.5 w-3.5 text-[#2557F6]" />
              <span>AI-Powered POS • Start Free or Own Forever</span>
            </Badge>
          </div>

          <h1 className="text-[38px] sm:text-[50px] xl:text-[56px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#111827] mb-5">
            {headlineWords.map((word, index) => {
              const isHighlight = word === "Profit" || word === "Guesswork.";
              const hasPeriod = word.endsWith(".");
              const clean = hasPeriod ? word.slice(0, -1) : word;

              return (
                <span
                  key={index}
                  className="hero-word inline-block mr-[0.26em] will-change-transform"
                >
                  <span className={cn(isHighlight && "text-[#2557F6]")}>
                    {clean}
                  </span>
                  {hasPeriod && <span className="text-[#EA580C]">.</span>}
                </span>
              );
            })}
          </h1>

          <p className="hero-sub text-[15px] sm:text-[16.5px] leading-[1.68] text-[#6B7280] max-w-lg mb-7 font-medium">
            Kasirify combines a fast web POS, instant QRIS payments, automatic
            stock deduction, and an AI assistant that tells you what’s selling
            and what to restock next. Start on our Free plan or own it
            permanently with a single payment.
          </p>

          <div className="hero-cta-group flex flex-wrap items-center gap-3.5 mb-7">
            <Button size="lg" onClick={() => onOpenModal("free")}>
              Start Free Now
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="surface"
              className="text-[#2557F6]"
              onClick={() => {
                const el = document.querySelector("#pricing");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              See Lifetime Deal
            </Button>
          </div>

          {/* 3-Pillar Mini Proof Strip */}
          <div className="hero-cta-group flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#6B7280]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#2557F6]" />
              Rp 0 Freemium Forever
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
              Zero Monthly Lock-In
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
              Works on Any Browser
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Clean Non-Overlapping Split View — Kasirify Intelligence + Minimalist Capsule POS */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="lg:col-span-7 relative flex flex-col items-center lg:items-end"
        >
          {/* Interactive Hint Pill */}
          <div className="hero-float-card mb-3.5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-[11.5px] font-bold text-[#2557F6] shadow-[0_6px_20px_rgba(37,87,246,0.08)] border border-[#DDE4FC]">
            <Zap className="h-3.5 w-3.5 text-[#EA580C] fill-[#EA580C]" />
            <span>Interactive Demo — Tap + on a capsule card & test QRIS</span>
            <button
              onClick={handleResetDemo}
              title="Reset POS Demo"
              className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#EBF0FF] text-[#2557F6] hover:bg-[#2557F6] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>

          {/* TRUE SPLIT VIEW: Intelligence Insights Column + Live POS Device Frame (Zero Overlap!) */}
          <div className="w-full flex flex-col-reverse sm:flex-row items-center sm:items-end justify-end gap-5">
            {/* LEFT SIDE OF SPLIT: Kasirify Intelligence + Live Margin Stack */}
            <div className="w-full sm:w-[252px] shrink-0 flex flex-col gap-4 pb-2">
              {/* Live Margin Pill Card */}
              <div className="hero-float-card hero-float-margin flex items-center gap-3 rounded-[24px] bg-white px-4 py-3.5 shadow-[0_14px_32px_rgba(37,87,246,0.09)] border border-[#DDE4FC]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#EA580C] text-sm font-extrabold">
                  %
                </span>
                <div>
                  <div className="text-[10.5px] font-bold text-[#9CA3AF] leading-none">
                    Real-Time Net Margin
                  </div>
                  <div className="text-[15px] font-extrabold text-[#111827] mt-1">
                    45.2% Healthy
                  </div>
                </div>
              </div>

              {/* KASIRIFY INTELLIGENCE INSIGHT CARD */}
              <div
                ref={aiPulseRef}
                className="hero-float-card hero-float-ai rounded-[28px] bg-white p-5 shadow-[0_22px_48px_rgba(37,87,246,0.12)] border border-[#DDE4FC]"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#2557F6]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Kasirify Intelligence
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold text-[#92400E] whitespace-nowrap">
                    +18.4% WoW
                  </span>
                </div>

                <div className="flex items-end justify-between mb-3.5">
                  <div>
                    <div className="text-[10px] font-semibold text-[#9CA3AF]">
                      Live Outlet Omset
                    </div>
                    <div className="text-lg font-extrabold text-[#111827] tracking-tight">
                      {formatIDR(completedSales)}
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-8">
                    {[38, 52, 46, 68, 84, 100].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className={cn(
                          "w-1.5 rounded-full transition-all",
                          i === 5 ? "bg-[#2557F6]" : "bg-[#DDE4FC]"
                        )}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#EBF0FF] px-3.5 py-2.5 text-[11px] font-semibold leading-snug text-[#1A3FB8] flex items-start gap-2">
                  <TrendingUp className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#2557F6]" />
                  <span>{lastEvent}</span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE OF SPLIT: MAIN DEVICE FRAME — Faithful to Screen 1 of kasirlandingpage.html */}
            <div className="hero-device kasir-device relative min-h-[548px] w-full max-w-[386px] p-6 overflow-hidden flex flex-col will-change-transform">
              {/* Top Minimal Status Nav */}
              <div className="flex items-center justify-between mb-5 relative z-10">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#EA580C]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#EA580C] animate-pulse" />
                  BUKA • SURABAYA
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#EBF0FF] px-2.5 py-1 text-[10.5px] font-bold text-[#2557F6]">
                    Live Stock
                  </span>
                </div>
              </div>

              {drawerView === "menu" && (
                <>
                  {/* Screen Title */}
                  <h2 className="text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111827] mb-5">
                    Kasirify
                    <br />
                    Menu<span className="text-[#EA580C]">.</span>
                  </h2>

                  {/* Category Tabs */}
                  <div className="flex items-center gap-5 mb-6 overflow-x-auto no-scrollbar pb-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setActiveCategory(cat);
                          const first = menuItems.find((i) => i.category === cat);
                          if (first) setSelectedId(first.id);
                        }}
                        className={cn(
                          "text-[13px] whitespace-nowrap transition-colors cursor-pointer pb-1 border-b-2",
                          activeCategory === cat
                            ? "font-extrabold text-[#111827] border-[#2557F6]"
                            : "font-semibold text-[#9CA3AF] border-transparent hover:text-[#6B7280]"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Signature Pill / Capsule Cards Row */}
                  <div className="flex gap-4 -mr-6 pr-6 pb-3 overflow-x-auto no-scrollbar">
                    {visibleItems.map((item, idx) => {
                      const isPrimary = activeItem?.id === item.id;
                      const marginPct = Math.round(
                        ((item.price - item.cost) / item.price) * 100
                      );

                      return (
                        <div
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          className={cn(
                            "relative w-[176px] min-w-[176px] h-[346px] rounded-full px-5 pt-6 pb-8 flex flex-col justify-between transition-all duration-300 cursor-pointer select-none",
                            isPrimary
                              ? "kasir-capsule-primary shadow-[0_18px_36px_rgba(37,87,246,0.28)] -translate-y-1"
                              : "kasir-capsule-secondary hover:-translate-y-1"
                          )}
                        >
                          {/* Circular Product Visual */}
                          <div
                            className={cn(
                              "w-[114px] h-[114px] mx-auto rounded-full flex flex-col items-center justify-center font-extrabold text-[12px] leading-tight text-center p-2 transition-transform duration-300",
                              getVisualClass(item.visualTheme),
                              isPrimary && "scale-105"
                            )}
                          >
                            <span>{item.badgeText[0]}</span>
                            <span className="text-[14px]">{item.badgeText[1]}</span>
                          </div>

                          {/* Frosted Glass Quick-Add Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickAdd(item);
                            }}
                            title={`Add ${item.name} to order`}
                            className={cn(
                              "absolute right-3.5 top-[120px] h-10 w-10 rounded-[14px] flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-90",
                              isPrimary
                                ? "bg-white/25 backdrop-blur-md border border-white/40 text-white hover:bg-white hover:text-[#2557F6]"
                                : "bg-white text-[#2557F6] shadow-md hover:bg-[#2557F6] hover:text-white"
                            )}
                          >
                            <Plus className="h-4 w-4 stroke-[2.8]" />
                          </button>

                          {/* Capsule Info */}
                          <div className="px-1.5 text-left">
                            {/* Dots Indicator */}
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex gap-1">
                                {[0, 1, 2, 3].map((dot) => (
                                  <span
                                    key={dot}
                                    className={cn(
                                      "h-1 w-1 rounded-full",
                                      isPrimary
                                        ? dot === idx
                                          ? "bg-white w-2.5"
                                          : "bg-white/45"
                                        : dot === idx
                                        ? "bg-[#2557F6] w-2.5"
                                        : "bg-[#DDE4FC]"
                                    )}
                                  />
                                ))}
                              </div>
                              <span
                                className={cn(
                                  "text-[10px] font-bold px-2 py-0.5 rounded-full",
                                  isPrimary
                                    ? "bg-white/20 text-white"
                                    : "bg-white text-[#2557F6]"
                                )}
                              >
                                {item.stock} left
                              </span>
                            </div>

                            <div
                              className={cn(
                                "text-[11px] font-medium mb-0.5",
                                isPrimary ? "text-white/80" : "text-[#6B7280]"
                              )}
                            >
                              {item.tag} • {marginPct}% margin
                            </div>
                            <div className="text-[16.5px] font-extrabold leading-[1.2] mb-2">
                              {item.shortLines[0]}
                              <br />
                              {item.shortLines[1]}
                            </div>
                            <div
                              className={cn(
                                "text-[12.5px] font-bold",
                                isPrimary ? "text-white/95" : "text-[#111827]"
                              )}
                            >
                              1 Cup / {formatIDR(item.price)}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Active Item Mini Bar */}
                  <div className="mt-auto pt-3 flex items-center justify-between pr-16">
                    <div>
                      <div className="text-[10.5px] font-semibold text-[#9CA3AF]">
                        Current Order ({cartCount} items)
                      </div>
                      <div className="text-[15px] font-extrabold text-[#111827]">
                        {formatIDR(cartTotal)}
                      </div>
                    </div>
                    {cartCount > 0 && (
                      <button
                        onClick={() => setDrawerView("qris")}
                        className="rounded-full bg-[#EBF0FF] px-3.5 py-2 text-[11.5px] font-extrabold text-[#2557F6] hover:bg-[#2557F6] hover:text-white transition-colors cursor-pointer"
                      >
                        Checkout →
                      </button>
                    )}
                  </div>
                </>
              )}

              {/* INLINE QRIS CHECKOUT VIEW */}
              {drawerView === "qris" && (
                <div className="flex flex-col flex-1 animate-in fade-in duration-200">
                  <button
                    onClick={() => setDrawerView("menu")}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] hover:text-[#111827] mb-4 w-fit cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back to Menu
                  </button>

                  <h3 className="text-xl font-extrabold text-[#111827] mb-1">
                    Instant QRIS Checkout<span className="text-[#EA580C]">.</span>
                  </h3>
                  <p className="text-xs text-[#6B7280] mb-4">
                    Stock auto-deducts and net margin logs immediately upon payment.
                  </p>

                  <div className="rounded-3xl bg-[#EBF0FF] p-4 mb-4 space-y-2.5 max-h-[155px] overflow-y-auto">
                    {cartEntries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-xs font-bold"
                      >
                        <span className="text-[#111827]">
                          {qty}× {item.name}
                        </span>
                        <span className="text-[#2557F6]">
                          {formatIDR(item.price * qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Mini QRIS Visual */}
                  <div className="rounded-3xl border border-[#DDE4FC] bg-white p-4 flex items-center gap-4 mb-5">
                    <div className="h-16 w-16 rounded-2xl bg-[#EBF0FF] flex items-center justify-center text-[#2557F6] shrink-0">
                      <QrCode className="h-9 w-9" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[11px] font-bold text-[#9CA3AF]">
                        Total Bayar (QRIS)
                      </div>
                      <div className="text-lg font-extrabold text-[#111827]">
                        {formatIDR(cartTotal)}
                      </div>
                      <div className="text-[11px] font-bold text-[#16A34A]">
                        Est. Net Profit: +{formatIDR(cartProfit)}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handlePayQris}
                    className="mt-auto w-full h-12 rounded-2xl"
                  >
                    Simulate Instant QRIS Paid
                  </Button>
                </div>
              )}

              {/* PAYMENT SUCCESS VIEW */}
              {drawerView === "paid" && (
                <div className="flex flex-col flex-1 items-center justify-center text-center py-6">
                  <div className="h-20 w-20 rounded-full bg-[#EBF0FF] text-[#2557F6] flex items-center justify-center mb-5 shadow-[0_14px_30px_rgba(37,87,246,0.2)]">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#111827] mb-2">
                    QRIS Settled<span className="text-[#EA580C]">.</span>
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6B7280] max-w-[240px] mb-6">
                    Receipt synced, cup inventory deducted automatically, and
                    daily Omset updated in real time.
                  </p>
                  <div className="rounded-2xl bg-[#EBF0FF] px-5 py-3 mb-6">
                    <div className="text-[10.5px] font-bold text-[#6B7280]">
                      Today’s Live Omset
                    </div>
                    <div className="text-lg font-extrabold text-[#2557F6]">
                      {formatIDR(completedSales)}
                    </div>
                  </div>
                  <Button
                    variant="soft"
                    onClick={() => setDrawerView("menu")}
                    className="rounded-2xl"
                  >
                    Take Next Order
                  </Button>
                </div>
              )}

              {/* Floating Dark Blue Cart FAB with Amber Badge */}
              {drawerView === "menu" && (
                <button
                  onClick={() => setDrawerView(cartCount > 0 ? "qris" : "menu")}
                  title="Open QRIS Checkout"
                  className="absolute bottom-6 right-6 h-[54px] w-[54px] rounded-full bg-[#1A3FB8] text-white flex items-center justify-center shadow-[0_12px_26px_rgba(26,63,184,0.38)] hover:scale-105 active:scale-95 transition-transform cursor-pointer z-20"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span
                    ref={cartBadgeRef}
                    className="absolute -bottom-0.5 -right-0.5 h-5 w-5 rounded-full bg-[#FACC15] text-[#111827] text-[10.5px] font-extrabold flex items-center justify-center shadow"
                  >
                    {cartCount}
                  </span>
                </button>
              )}
            </div>

            {/* Close Split View Container */}
          </div>
        </div>
      </div>
    </section>
  );
}
