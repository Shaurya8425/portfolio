"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Glance", href: "/glance" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  const handleNavigation = () => {
    window.scrollTo(0, 0);
    setOpen(false);
  };

  return (
    <nav className='site-header'>
      <div className='site-nav-inner'>
        <Link href='/' className='text-lg font-black tracking-tight'>
          byshaurya<span className='text-primary-dark'>.</span>com
        </Link>

        {/* Desktop Nav */}
        <div className='hidden md:flex gap-1 items-center'>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavigation}
              className={`site-nav-link text-xs font-bold px-3 py-2 transition-all duration-200 ${
                pathname === link.href
                  ? "is-active"
                  : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <ThemeToggle />

        {/* Mobile Menu Button */}
        <div className='md:hidden'>
          <button onClick={() => setOpen(!open)} aria-label='Toggle Menu'>
            {open ? (
              <HiX className='w-6 h-6' />
            ) : (
              <HiMenu className='w-6 h-6' />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className='site-mobile-nav md:hidden flex flex-col gap-2'>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavigation}
              className={`site-mobile-link block text-sm font-bold px-3 py-2 ${
                pathname === link.href
                  ? "is-active"
                  : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
