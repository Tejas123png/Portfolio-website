"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "../../lib/utils";
import AnimatedButton from "@/components/ui/animated-button";
import { SpecularButton } from "@/components/ui/SpecularButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { SHOWCASE_FILES } from "@/data/showcase";

export interface NavItem {
    label: string;
    href: string;
}

export interface NavbarProps {
    items?: NavItem[];
    className?: string;
    onItemClick?: (item: NavItem, index: number) => void;
    defaultActiveIndex?: number;
}

export const DEFAULT_NAV_ITEMS: NavItem[] = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#open-source", label: "Open Source" },
    { href: "#contact", label: "Contact" },
];

export function Navbar({
    items = DEFAULT_NAV_ITEMS,
    className,
    onItemClick,
    defaultActiveIndex = 0,
}: NavbarProps) {
    const navRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
    const [hoverX, setHoverX] = useState<number | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isClickingRef = useRef(false);
    const sectionRatiosRef = useRef<{ [key: string]: number }>({});

    // Refs for the light positions so we can animate them imperatively
    const spotlightX = useRef(0);
    const ambienceX = useRef(0);

    // Mouse movement spotlight
    useEffect(() => {
        if (!navRef.current) return;
        const nav = navRef.current;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = nav.getBoundingClientRect();
            const x = e.clientX - rect.left;
            setHoverX(x);
            spotlightX.current = x;
            nav.style.setProperty("--spotlight-x", `${x}px`);
        };

        const handleMouseLeave = () => {
            setHoverX(null);
            const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
            if (activeItem) {
                const navRect = nav.getBoundingClientRect();
                const itemRect = activeItem.getBoundingClientRect();
                const targetX = itemRect.left - navRect.left + itemRect.width / 2;

                animate(spotlightX.current, targetX, {
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    onUpdate: (v) => {
                        spotlightX.current = v;
                        nav.style.setProperty("--spotlight-x", `${v}px`);
                    },
                });
            }
        };

        nav.addEventListener("mousemove", handleMouseMove);
        nav.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            nav.removeEventListener("mousemove", handleMouseMove);
            nav.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [activeIndex]);

    // Handle Ambience light movement
    useEffect(() => {
        if (!navRef.current) return;
        const nav = navRef.current;
        const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);

        if (activeItem) {
            const navRect = nav.getBoundingClientRect();
            const itemRect = activeItem.getBoundingClientRect();
            const targetX = itemRect.left - navRect.left + itemRect.width / 2;

            animate(ambienceX.current, targetX, {
                type: "spring",
                stiffness: 250,
                damping: 25,
                onUpdate: (v) => {
                    ambienceX.current = v;
                    nav.style.setProperty("--ambience-x", `${v}px`);
                },
            });
        }
    }, [activeIndex]);

    // IntersectionObserver & Scroll handler for active section tracking
    useEffect(() => {
        // Sync initial hash with active index if present on mount
        const currentHash = window.location.hash;
        if (currentHash) {
            const foundIndex = items.findIndex((item) => item.href === currentHash);
            if (foundIndex !== -1) {
                setActiveIndex(foundIndex);
            }
        } else if (window.scrollY < 100) {
            setActiveIndex(0);
            history.replaceState(null, "", "#home");
        }

        const observerCallback: IntersectionObserverCallback = (entries) => {
            if (isClickingRef.current) return;

            entries.forEach((entry) => {
                if (entry.target.id) {
                    sectionRatiosRef.current[entry.target.id] = entry.isIntersecting
                        ? entry.intersectionRatio
                        : 0;
                }
            });

            // Edge case 1: Top of page
            if (window.scrollY < 80) {
                if (activeIndex !== 0) {
                    setActiveIndex(0);
                    if (window.location.hash !== "#home") {
                        history.replaceState(null, "", "#home");
                    }
                }
                return;
            }

            // Edge case 2: Bottom of page
            const isAtBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 50;
            if (isAtBottom) {
                const lastIndex = items.length - 1;
                if (activeIndex !== lastIndex) {
                    setActiveIndex(lastIndex);
                    if (window.location.hash !== items[lastIndex].href) {
                        history.replaceState(null, "", items[lastIndex].href);
                    }
                }
                return;
            }

            // Find the section with the highest visible ratio
            let maxRatio = 0;
            let mostVisibleId = "";

            items.forEach((item) => {
                const id = item.href.replace("#", "");
                const ratio = sectionRatiosRef.current[id] || 0;
                if (ratio > maxRatio) {
                    maxRatio = ratio;
                    mostVisibleId = id;
                }
            });

            if (mostVisibleId) {
                const newIndex = items.findIndex(
                    (item) => item.href === `#${mostVisibleId}`
                );
                if (newIndex !== -1 && newIndex !== activeIndex) {
                    setActiveIndex(newIndex);
                    if (window.location.hash !== items[newIndex].href) {
                        history.replaceState(null, "", items[newIndex].href);
                    }
                }
            }
        };

        const observerOptions: IntersectionObserverInit = {
            root: null,
            rootMargin: "-80px 0px -40% 0px",
            threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0],
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        items.forEach((item) => {
            const id = item.href.replace("#", "");
            const el = document.getElementById(id);
            if (el) {
                observer.observe(el);
            }
        });

        const handleScroll = () => {
            if (isClickingRef.current) return;
            if (window.scrollY < 80) {
                if (activeIndex !== 0) {
                    setActiveIndex(0);
                    if (window.location.hash !== "#home") {
                        history.replaceState(null, "", "#home");
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", handleScroll);
        };
    }, [items, activeIndex]);

    const handleItemClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        item: NavItem,
        index: number
    ) => {
        e.preventDefault();
        setActiveIndex(index);
        isClickingRef.current = true;
        setIsMobileMenuOpen(false);

        // Update URL hash
        history.pushState(null, "", item.href);

        const targetId = item.href.replace("#", "");
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            const navOffset = 80;
            const elementPosition = targetEl.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }

        onItemClick?.(item, index);

        // Re-enable IntersectionObserver after smooth scroll finishes
        setTimeout(() => {
            isClickingRef.current = false;
        }, 800);
    };

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 flex items-center justify-between pt-6 pointer-events-none px-6 w-full mx-auto max-w-7xl",
                className
            )}
        >
            {/* Top Left: GitHub & LinkedIn Logo Buttons (Desktop) */}
            <div className="absolute left-6 top-6 hidden md:flex items-center gap-3 pointer-events-auto">
                <SpecularButton
                    as="a"
                    href="https://github.com/Tejas123png"
                    target="_blank"
                    rel="noreferrer"
                    ariaLabel="GitHub"
                    size="sm"
                    radius={18}
                    tint="#ffffff"
                    tintOpacity={0}
                    blur={0}
                    textColor="#f5f5f5"
                    lineColor="#ffffff"
                    baseColor="#525252"
                    intensity={1}
                    shineSize={10}
                    shineFade={40}
                    thickness={1}
                    speed={0.35}
                    followMouse
                    proximity={250}
                    autoAnimate={false}
                    className="!p-2.5 !h-12 !w-12 flex items-center justify-center"
                >
                    <GithubIcon size={20} />
                </SpecularButton>

                <SpecularButton
                    as="a"
                    href="https://www.linkedin.com/in/tejas-tamhane-6a0b5a330"
                    target="_blank"
                    rel="noreferrer"
                    ariaLabel="LinkedIn"
                    size="sm"
                    radius={18}
                    tint="#ffffff"
                    tintOpacity={0}
                    blur={0}
                    textColor="#f5f5f5"
                    lineColor="#ffffff"
                    baseColor="#525252"
                    intensity={1}
                    shineSize={10}
                    shineFade={40}
                    thickness={1}
                    speed={0.35}
                    followMouse
                    proximity={250}
                    autoAnimate={false}
                    className="!p-2.5 !h-12 !w-12 flex items-center justify-center"
                >
                    <LinkedinIcon size={20} />
                </SpecularButton>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex justify-center w-full">
                <nav
                    ref={navRef}
                    className={cn(
                        "spotlight-nav pointer-events-auto",
                        "relative h-12 rounded-full transition-all duration-300 overflow-hidden",
                        "bg-[#0a0e14]/70 backdrop-blur-md border border-white/10 shadow-lg"
                    )}
                >
                    <ul className="relative flex items-center h-full px-2 gap-0 z-[10]">
                        {items.map((item, idx) => {
                            const isActive = activeIndex === idx;
                            return (
                                <li key={idx} className="relative h-full flex items-center justify-center">
                                    <a
                                        href={item.href}
                                        data-index={idx}
                                        aria-current={isActive ? "page" : undefined}
                                        onClick={(e) => handleItemClick(e, item, idx)}
                                        className={cn(
                                            "relative z-10 px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e14]",
                                            isActive
                                                ? "text-white font-semibold"
                                                : "text-neutral-400 hover:text-white"
                                        )}
                                    >
                                        {item.label}
                                    </a>

                                    {/* Smooth animated white underline indicator */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-nav-underline"
                                            className="absolute bottom-0 left-2 right-2 h-[2px] bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.9)] z-20"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    {/* Spotlight glow (mouse follow) */}
                    <div
                        className="pointer-events-none absolute bottom-0 left-0 w-full h-full z-[1] opacity-0 transition-opacity duration-300"
                        style={{
                            opacity: hoverX !== null ? 1 : 0,
                            background: `
                radial-gradient(
                  120px circle at var(--spotlight-x) 100%, 
                  var(--spotlight-color, rgba(255,255,255,0.15)) 0%, 
                  transparent 50%
                )
              `,
                        }}
                    />

                    {/* Active State Ambience light */}
                    <div
                        className="pointer-events-none absolute bottom-0 left-0 w-full h-[2px] z-[2]"
                        style={{
                            background: `
                radial-gradient(
                  60px circle at var(--ambience-x) 0%, 
                  var(--ambience-color, rgba(255,255,255,1)) 0%, 
                  transparent 100%
                )
              `,
                        }}
                    />
                </nav>
            </div>

            {/* Mobile Header Bar */}
            <div className="md:hidden flex items-center justify-between w-full pointer-events-auto bg-[#0a0e14]/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 shadow-lg">
                <span className="text-sm font-medium text-white px-2">
                    {items[activeIndex]?.label || "Home"}
                </span>

                <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMobileMenuOpen}
                    className="p-2 text-neutral-300 hover:text-white rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                    {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden pointer-events-auto fixed top-20 left-6 right-6 bg-[#0a0e14]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-50 flex flex-col gap-1"
                    >
                        {items.map((item, idx) => {
                            const isActive = activeIndex === idx;
                            return (
                                <a
                                    key={idx}
                                    href={item.href}
                                    aria-current={isActive ? "page" : undefined}
                                    onClick={(e) => handleItemClick(e, item, idx)}
                                    className={cn(
                                        "flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                                        isActive
                                            ? "bg-white/10 text-white font-semibold border-l-2 border-white pl-3"
                                            : "text-neutral-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,1)]" />
                                    )}
                                </a>
                            );
                        })}

                        <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-around">
                            <a
                                href="https://github.com/Tejas123png"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="p-2 text-neutral-300 hover:text-white flex items-center gap-2 text-sm"
                            >
                                <GithubIcon size={20} />
                                <span>GitHub</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/tejas-tamhane-6a0b5a330"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="p-2 text-neutral-300 hover:text-white flex items-center gap-2 text-sm"
                            >
                                <LinkedinIcon size={20} />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Resume Button on the top right (Desktop) */}
            <div className="absolute right-6 top-6 hidden md:block pointer-events-auto">
                <AnimatedButton as="a" href={SHOWCASE_FILES.resume} download>
                    Resume
                </AnimatedButton>
            </div>

            <style>{`
        .spotlight-nav {
          --spotlight-color: rgba(255,255,255,0.15);
          --ambience-color: rgba(255,255,255,1);
        }
      `}</style>
        </header>
    );
}
