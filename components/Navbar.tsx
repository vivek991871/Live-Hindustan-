"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "होम", href: "/" },
        { name: "राज्य", href: "/nation" },
        { name: "देश", href: "/world" },
        { name: "क्रिकेट", href: "/cricket" },
        { name: "लाइव स्कोर", href: "/live-score" },
        { name: "मनोरंजन", href: "/entertainment" },
        { name: "बिजनेस", href: "/business" },
        
        { name: "ऑटो", href: "/auto" },
        { name: "गैजेट्स", href: "/tech" },
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center py-3">
                        {/* Logo Section */}
                        <div className="flex items-center">
                            <button 
                                className="md:hidden mr-3 text-gray-700" 
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Toggle menu"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {isOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                            
                            <Link href="/" className="flex items-center">
                                <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center mr-2">
                                    <span className="text-white font-bold text-xl">H</span>
                                </div>
                                <h1 className="text-3xl font-bold text-red-700" style={{ fontFamily: 'serif' }}>
                                    हिन्दुस्तान
                                </h1>
                            </Link>
                        </div>

                        {/* Top Right Icons */}
                        <div className="flex items-center space-x-4 md:space-x-6">
                            <button className="flex items-center text-gray-700 hover:text-red-700 transition-colors">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="hidden sm:inline text-sm">फोटो</span>
                            </button>
                            <button className="flex items-center text-gray-700 hover:text-red-700 transition-colors">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                <span className="hidden sm:inline text-sm">वीडियो</span>
                            </button>
                            <button className="flex items-center text-gray-700 hover:text-red-700 transition-colors">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="hidden sm:inline text-sm">शहर चुनें</span>
                            </button>
                            <button className="hidden md:flex items-center text-gray-700 hover:text-red-700 transition-colors">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span className="text-sm">ई-पेपर</span>
                            </button>
                            <button className="hidden md:flex items-center text-gray-700 hover:text-red-700 transition-colors">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span className="text-sm">साइन इन</span>
                            </button>
                            <div className="relative hidden lg:block">
                                <input
                                    type="text"
                                    placeholder="यहाँ लिखें"
                                    className="pl-4 pr-10 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-red-700 w-40"
                                />
                                <svg className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation Bar */}
            <div className="bg-gray-50 border-b border-gray-200">
                <div className="container mx-auto px-4">
                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 overflow-x-auto py-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-800 hover:text-red-700 transition-colors font-medium whitespace-nowrap text-sm"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {isOpen && (
                        <div className="md:hidden py-4">
                            <div className="space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="block px-4 py-2 text-gray-800 hover:bg-red-50 hover:text-red-700 transition-colors rounded-md font-medium"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Advertisement Section */}
            <div className="bg-gray-100 py-2 text-center text-xs text-gray-500">
                विज्ञापन
            </div>
        </nav>
    );
}