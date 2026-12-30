"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface AgrilinkLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  badgeClassName?: string;
  animateLeaf?: boolean;
  onBeforeNavigate?: () => void;
}

export function AgrilinkLogo({
  variant = "dark",
  size = "md",
  badgeClassName,
  animateLeaf = false,
  onBeforeNavigate,
}: AgrilinkLogoProps) {
  const router = useRouter();
  const pathname = usePathname();
  const tapCountRef = useRef(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    if (navTimerRef.current) clearTimeout(navTimerRef.current);

    tapCountRef.current += 1;

    if (tapCountRef.current >= 6) {
      tapCountRef.current = 0;
      onBeforeNavigate?.();
      router.push("/admin/login");
      return;
    }

    resetTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 1600);

    if (tapCountRef.current === 1) {
      navTimerRef.current = setTimeout(() => {
        tapCountRef.current = 0;
        onBeforeNavigate?.();
        if (pathname === "/") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          router.push("/");
        }
      }, 320);
    }
  };

  const boxSizeClass =
    size === "sm"
      ? "size-8 rounded-[9px]"
      : size === "lg"
      ? "size-8 rounded-[10px] sm:size-10 sm:rounded-[11px]"
      : "size-8 rounded-[10px] sm:size-9";

  const iconSizeClass =
    size === "sm"
      ? "h-4 w-4"
      : size === "lg"
      ? "h-4.5 w-4.5 sm:h-5 sm:w-5"
      : "h-4.5 w-4.5";

  const textSizeClass =
    size === "sm"
      ? "text-[18px]"
      : size === "lg"
      ? "text-[18px] sm:text-[22px]"
      : "text-[18px] sm:text-[20px]";

  const defaultBadgeBg =
    variant === "light" ? "bg-[#005223]" : "bg-[#00652c] shadow-sm";

  return (
    <Link
      href="/"
      onClick={handleClick}
      className="flex shrink-0 items-center gap-2 select-none sm:gap-2.5"
    >
      <div
        className={`flex items-center justify-center ${boxSizeClass} ${
          badgeClassName || defaultBadgeBg
        }`}
      >
        <img
          src="/assets/figma/99c2f18bc8660db2.svg"
          alt="Agrilink"
          width={20}
          height={20}
          className={`${iconSizeClass} ${animateLeaf ? "animate-ag-leaf-unfurl" : ""}`}
        />
      </div>
      <span
        className={`font-display font-bold tracking-[-0.02em] ${textSizeClass} ${
          variant === "light" ? "text-white" : "text-[#1a1c19]"
        }`}
      >
        Agrilink
        <span className={variant === "light" ? "text-[#c4edc6]" : "text-[#00652c]"}>
          .
        </span>
      </span>
    </Link>
  );
}
