'use client';

import { useState } from 'react';
import { Menu, X, ChevronDown, User, Package, Settings } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Change to true to test logged-in state
  const [userName, setUserName] = useState('John Doe');

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: 'products' },
    { name: 'About', href: 'about' },
    { name: 'Services', href: 'services' },
    { name: 'Contact', href: 'contact' }
  ];

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
  };

  const handleLogin = () => {
    // Demo login - replace with actual authentication
    setIsLoggedIn(true);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-blue-600">
              Logo
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium text-base"
                >
                  {link.name}
                </a>
              ))}
              
              {/* Auth Buttons or User Dropdown */}
              {!isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={handleLogin}
                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
                  >
                    Login
                  </button>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Register
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
                  >
                    <User size={20} />
                    <span>{userName}</span>
                    <ChevronDown size={16} />
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 border border-gray-100">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{userName}</p>
                        <p className="text-sm text-gray-500">john@example.com</p>
                      </div>
                      <a
                        href="#add-product"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                      >
                        <Package size={18} className="mr-3" />
                        Add Product
                      </a>
                      <a
                        href="#manage-products"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                      >
                        <Settings size={18} className="mr-3" />
                        Manage Products
                      </a>
                      <div className="border-t border-gray-100 mt-2">
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-200"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              
              {/* Mobile Auth Section */}
              {!isLoggedIn ? (
                <div className="flex flex-col space-y-2 pt-2 border-t border-gray-200">
                  <button 
                    onClick={handleLogin}
                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2 text-left"
                  >
                    Login
                  </button>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium w-full">
                    Register
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-gray-200">
                  <div className="px-2 py-3 bg-gray-50 rounded-lg mb-2">
                    <p className="text-sm font-medium text-gray-900">{userName}</p>
                    <p className="text-sm text-gray-500">john@example.com</p>
                  </div>
                  <a
                    href="#add-product"
                    className="flex items-center text-gray-700 hover:text-blue-600 transition-colors duration-200 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Package size={18} className="mr-3" />
                    Add Product
                  </a>
                  <a
                    href="#manage-products"
                    className="flex items-center text-gray-700 hover:text-blue-600 transition-colors duration-200 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Settings size={18} className="mr-3" />
                    Manage Products
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-red-600 hover:text-red-700 transition-colors duration-200 py-2 mt-2"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}