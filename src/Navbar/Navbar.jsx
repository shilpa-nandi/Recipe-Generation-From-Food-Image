import React, { useState } from 'react';

const Navbar = () => {
  // State to manage the visibility of the mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Function to toggle the mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-red-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <div className="flex space-x-4">
            {/* Logo and branding */}
            <div>
              <a href="#" className="flex items-center py-5 px-2 text-black">
                <svg className="h-6 w-6 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                </svg>
                <span className="font-bold">COOKING</span>
              </a>
            </div>
            {/* Primary Nav Items */}
            <div className="hidden md:flex items-center space-x-1">
              <a href="#" className="py-5 px-3 text-black hover:text-blue-500">Home</a>
              <a href="#" className="py-5 px-3 text-black hover:text-blue-500">About</a>
              <a href="#" className="py-5 px-3 text-black hover:text-blue-500">Contact</a>
            </div>
          </div>
    
          {/* Mobile button */}
          <div className="md:hidden flex items-center">
            <button className="mobile-menu-button" onClick={toggleMobileMenu}>
              <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden`}>
        <a href="#" className="block py-2 px-4 text-sm hover:bg-blue-700">Home</a>
        <a href="#" className="block py-2 px-4 text-sm hover:bg-blue-700">About</a>
        <a href="#" className="block py-2 px-4 text-sm hover:bg-blue-700">Services</a>
        <a href="#" className="block py-2 px-4 text-sm hover:bg-blue-700">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
