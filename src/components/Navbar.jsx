import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-amber-400 shadow-md relative">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <a
          href="/"
          className="focus:outline-none focus-visible:ring-4 ring-neutral-900 rounded-sm ring-offset-4 ring-offset-amber-400 hover:opacity-80 transition-opacity"
        >
          <img
            src="/logo.svg"
            alt="Ｈｏｍｅ ｓｍａｒｔ"
            className="w-52 md:w-64 lg:w-80"
          />
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 text-lg font-semibold">
          <li>
            <a 
              href="#home" 
              className="hover:text-neutral-700 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('header')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="#partners" 
              className="hover:text-neutral-700 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#partners')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Partners
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              className="hover:text-neutral-700 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Contact
            </a>
          </li>
          <li>
            <a 
              href="#login" 
              className="hover:text-neutral-700 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                alert('Login functionality will be implemented soon!');
              }}
            >
              Login
            </a>
          </li>
          <li>
            <a 
              href="#signup" 
              className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                alert('Sign up functionality will be implemented soon!');
              }}
            >
              Sign Up
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden focus:outline-none focus-visible:ring-4 ring-neutral-900 rounded-sm ring-offset-4 ring-offset-amber-400 text-neutral-900 hover:text-neutral-600 transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-8 w-8 transition-transform ${isMenuOpen ? 'rotate-90' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 right-0 bg-amber-400 shadow-lg transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <ul className="flex flex-col gap-4 p-6 text-lg font-semibold">
          <li>
            <a 
              href="#home" 
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                document.querySelector('header')?.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="block hover:text-neutral-700 transition-colors cursor-pointer"
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="#partners" 
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                document.querySelector('#partners')?.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="block hover:text-neutral-700 transition-colors cursor-pointer"
            >
              Partners
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="block hover:text-neutral-700 transition-colors cursor-pointer"
            >
              Contact
            </a>
          </li>
          <li>
            <a 
              href="#login" 
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                alert('Login functionality will be implemented soon!');
              }} 
              className="block hover:text-neutral-700 transition-colors cursor-pointer"
            >
              Login
            </a>
          </li>
          <li>
            <a 
              href="#signup" 
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                alert('Sign up functionality will be implemented soon!');
              }} 
              className="block bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Sign Up
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
