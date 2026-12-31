import Link from "next/link";
import React from "react";

// Built on one unit (x = 100): bars are x wide and 4x tall, gaps are x/2, and
// everything leans 16 degrees except the dot, which leans the other way.
export const LogoMark = ({ className = "" }) => (
  <svg
    viewBox="0 0 557.4 600"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M114.7 0h100L100 400H0z" />
    <path d="M207.35 200h200L350 400H150z" />
    <path d="M457.35 200h100L442.65 600h-100z" />
    <path d="M443 100h100l14.35 50h-100z" fill="#ff6b35" />
  </svg>
);

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center justify-center gap-3 mt-2 text-dark dark:text-light text-xl font-bold whitespace-nowrap sm:text-lg sm:gap-2"
    >
      <LogoMark className="h-9 w-auto sm:h-8" />
      Raj Verma
    </Link>
  );
};

export default Logo;
