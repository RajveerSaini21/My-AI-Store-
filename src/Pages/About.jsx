import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "../Components/ui/button";
import { ThemeToggle } from "../Components/ThemeProvider";
import { useUser } from '../context/UserContext';


export default function About() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { user, logout } = useUser();

    const desktopMenuItems = ["Home", "Contact"];
    const mobileMenuItems = ["Home", "Contact"];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 text-white relative overflow-hidden">

            {/* Navbar */}
            <nav className="border-b border-white/10 backdrop-blur-md fixed w-full z-50 dark:bg-slate-900/60 light:bg-white/60">
                <div className="max-w-screen-3xl mx-auto px-5 py-5 flex items-center w-full">

                    {/* Left: Logo */}
                    <div className="flex items-center gap-3 text-2xl font-extrabold">
                        <img
                            src="/asset/companion.png"
                            alt="Logo"
                            className="h-10 w-auto object-contain scale-150"
                        />
                        <div className="w-px h-14 bg-white"></div>
                        <span className="text-white font-extrabold text-2xl">
                            My AI Store
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-10 text-base items-center pl-24">
                        {desktopMenuItems.map((item, idx) => (
                            <li key={idx}>
                                <Link to={`/${item}`} className="hover:text-indigo-400 transition">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Right Side: user/login + theme */}
                    <div className="hidden md:flex items-center gap-3 ml-auto">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="px-4 py-2 rounded-full bg-indigo-500 text-white"
                                >
                                    {user.displayName || user.email}
                                </button>

                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg">
                                        <button
                                            onClick={() => {
                                                logout();
                                                setDropdownOpen(false);
                                            }}
                                            className="block w-full text-left px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to="/Login">
                                    <Button className="rounded-full text-base px-6 py-2.5">Sign In</Button>
                                </Link>
                                <Link to="/Register">
                                    <Button className="rounded-full text-base px-6 py-2.5">Register</Button>
                                </Link>
                            </>
                        )}
                        <ThemeToggle className="hover:scale-105 transition-transform" />
                    </div>

                    {/* Mobile Right Side */}
                    <div className="md:hidden flex items-center gap-3">
                        <ThemeToggle className="hover:scale-105 transition-transform" />
                        {menuOpen ? (
                            <X className="w-7 h-7 cursor-pointer" onClick={() => setMenuOpen(false)} />
                        ) : (
                            <Menu className="w-7 h-7 cursor-pointer" onClick={() => setMenuOpen(true)} />
                        )}
                    </div>
                </div>

                {/* Mobile Dropdown */}
                {menuOpen && (
                    <div className="md:hidden bg-slate-900/95 border-t border-white/10">
                        <ul className="flex flex-col items-center gap-4 py-6 text-base">
                            {mobileMenuItems.map((item, idx) => (
                                <li key={idx}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        onClick={() => setMenuOpen(false)}
                                        className="hover:text-indigo-400 transition"
                                    >
                                        {item.replace("-", " ")}
                                    </a>
                                </li>
                            ))}

                            {user ? (
                                <button
                                    onClick={() => {
                                        logout();
                                        setMenuOpen(false);
                                    }}
                                    className="rounded-full text-base px-6 py-2.5 bg-red-500 text-white hover:bg-red-600 transition"
                                >
                                    Logout
                                </button>
                            ) : (
                                <>
                                    <Link to="/Login">
                                        <Button
                                            variant="outline"
                                            className="rounded-full text-base px-6 py-2.5 bg-gray-800 text-white hover:bg-gray-700 transition"
                                        >
                                            Sign In
                                        </Button>
                                    </Link>
                                    <Link to="/Register">
                                        <Button className="rounded-full text-base px-6 py-2.5 bg-indigo-500 text-white hover:bg-indigo-600 transition">
                                            Register
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </ul>
                    </div>
                )}
            </nav>

            {/* About Content */}
            <div className="max-w-5xl mx-auto px-6 py-32 relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                >
                    About Us
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-lg space-y-10"
                >
                    {/* Sections: Overview, Mission, Vision, Goals */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-purple-300">Overview</h2>
                        <p className="text-gray-300 leading-relaxed">
                            We are on a mission to redefine the way businesses and individuals interact with technology...
                        </p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-purple-300">Our Mission</h2>
                        <p className="text-gray-300 leading-relaxed">
                            Our mission is to enable every business and individual to harness the power of AI...
                        </p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-purple-300">Our Vision</h2>
                        <p className="text-gray-300 leading-relaxed">
                            We envision a future where AI is not just a tool but a trusted partner...
                        </p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-purple-300">Our Goals</h2>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>Deliver AI agents that are highly customizable to fit both enterprise and individual needs.</li>
                            <li>Enable scalable automation and intelligent interactions that save time, cut costs, and improve efficiency.</li>
                            <li>Build lasting customer relationships through flexibility, reliability, and strong support systems.</li>
                            <li>Ensure the highest standards of data privacy and compliance, fostering trust at every step.</li>
                            <li>Lead the AI revolution by continuously innovating and providing practical, human-centered solutions.</li>
                        </ul>
                    </section>
                </motion.div>
            </div>
        </div>
    );
}
