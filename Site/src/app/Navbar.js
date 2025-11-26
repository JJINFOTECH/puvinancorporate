'use client';

import { useState } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import puvinan_logo from "../../public/puvinan_logo.png";
import { MenuIcon, XIcon } from '@heroicons/react/outline';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const links = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/pages/about" },
    { label: "Services", href: "/pages/services" },
    // { label: "Products", href: "/pages/products" },
    { label: "Careers", href: "/pages/careers" },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 mb-5">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <Image
                src={puvinan_logo}
                alt="Puvinan Infotech Logo"
                width={180}
                height={160}
                className="object-contain cursor-pointer"
                priority
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-gray-700 font-medium transition duration-200 pb-1 border-b-2 ${
                    isActive
                      ? 'text-[#57007B] border-[#57007B]'
                      : 'border-transparent hover:text-[#57007B] hover:border-[#57007B]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center">
            <Link
              href="/pages/contactus"
              className="text-white px-5 py-2 rounded-md font-medium transition-all duration-200 bg-gradient-to-r from-[#6675F7] to-[#57007B] hover:bg-gradient-to-r hover:from-[#57007B] hover:to-[#6675F7] text-lg"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-700 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <XIcon className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="space-y-2 p-4">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-medium ${
                    isActive ? 'text-[#57007B]' : 'text-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/pages/contactus"
              className="block text-white bg-gradient-to-r from-[#6675F7] to-[#57007B] px-4 py-2 rounded-md font-medium text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
