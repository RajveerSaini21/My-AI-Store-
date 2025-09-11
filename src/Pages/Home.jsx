import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Menu, X, Brain, Clock, Shield, BarChart, Plug, Users, ShoppingCart, Hospital, Landmark, Check, CheckIcon, PlayCircle, Instagram, Linkedin, Facebook, Lightbulb, Zap, Lock } from "lucide-react";
import { Button } from "../Components/ui/button";
import { ThemeProvider, ThemeToggle } from "../Components/ThemeProvider";
import { Link } from 'react-router-dom';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";




const HomeContent = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [active, setActive] = useState("Enterprise");
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);


    useEffect(() => {
        // ✅ Trigger animation once on load
        setIsLoaded(true);

        // ✅ Mouse position tracker
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        // ✅ Firebase Auth state listener
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser); // logged in
            } else {
                setUser(null); // logged out
            }
        });

        // ✅ Cleanup both listeners
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            unsubscribe();
        };
    }, []);


    const fadeInUp = {
        hidden: { opacity: 0, y: 28 },
        visible: (i = 1) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.14, duration: 0.6, ease: "easeOut" },
        }),
    };

    const enterpriseFeatures = [
        "Multi-department deployment",
        "Advanced analytics & reporting",
        "Custom integrations",
        "Dedicated account manager",
        "Priority support",
        "Enterprise-grade security",
    ];

    // Data for Individual
    const individualFeatures = [
        "Personal productivity automation",
        "Smart scheduling assistant",
        "Content creation help",
        "Email and message management",
        "Learning and skill developemnt",
        "Affordable monthly plans",
    ];


    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 light:from-gray-50 light:via-blue-50 light:to-gray-100 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl animate-pulse"
                    style={{
                        left: `${mousePosition.x * 0.02}%`,
                        top: `${mousePosition.y * 0.02}%`,
                        transform: 'translate(-50%, -50%)'
                    }}
                />
                <div
                    className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-3xl animate-pulse"
                    style={{
                        right: `${mousePosition.x * 0.015}%`,
                        bottom: `${mousePosition.y * 0.015}%`,
                        transform: 'translate(50%, 50%)'
                    }}
                />
            </div>

            <div className="absolute inset-0 pointer-events-none -z-10">
                <div
                    className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-500 to-pink-400 opacity-20 blur-3xl animate-blob"
                    style={{ left: "5%", top: "8%", transform: "translate(-50%, -50%)" }}
                />
                <div
                    className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 opacity-18 blur-3xl animate-blob animation-delay-2000"
                    style={{ right: "6%", bottom: "6%", transform: "translate(50%, 50%)" }}
                />
            </div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white dark:bg-purple-400 rounded-full opacity-20"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                        }}
                        animate={{
                            y: [null, Math.random() * window.innerHeight],
                            x: [null, Math.random() * window.innerWidth],
                        }}
                        transition={{
                            duration: Math.random() * 20 + 10,
                            repeat: Infinity,
                            repeatType: "reverse",
                        }}
                    />
                ))}
            </div>


            {/* Navbar */}
            <nav className="border-b border-white/10 backdrop-blur-md fixed w-full z-50 dark:bg-slate-900/60 light:bg-white/60">
                <div className="max-w-screen-3xl mx-auto px-5 py-5 flex items-center w-full">
                    <div className="flex items-center gap-10">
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
                        <ul className="hidden md:flex gap-10 text-base items-center pl-12">
                            {["Home", "Features", "How-We-Work", "Solutions", "Contact"].map(
                                (item, idx) => (
                                    <li key={idx}>
                                        {item === "Contact" ? (
                                            <Link
                                                to="/Contact"
                                                className="hover:text-indigo-400 transition"
                                            >
                                                {item.replace("-", " ")}
                                            </Link>
                                        ) : (
                                            <a
                                                href={`#${item.toLowerCase()}`}
                                                className="hover:text-indigo-400 transition"
                                            >
                                                {item.replace("-", " ")}
                                            </a>
                                        )}
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Right side: Theme toggle + buttons */}
                    <div className="hidden md:flex items-center gap-3 ml-auto">
                        {user ? (
                            <div className="relative">
                                {/* User button */}
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="px-4 py-2 rounded-full bg-indigo-500 text-white"
                                >
                                    {user.displayName || user.email}
                                </button>

                                {/* Dropdown */}
                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg">
                                        <button
                                            onClick={() => {
                                                signOut(auth)
                                                    .then(() => setDropdownOpen(false))
                                                    .catch((error) =>
                                                        console.error("Logout failed:", error)
                                                    );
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
                                <Link to="/Register">
                                    <Button className="rounded-full text-base px-6 py-2.5">
                                        Register Now
                                    </Button>
                                </Link>
                                <Link to="/Login">
                                    <Button
                                        variant="outline"
                                        className="rounded-full text-base px-6 py-2.5"
                                    >
                                        Sign In
                                    </Button>
                                </Link>
                            </>
                        )}
                        <ThemeToggle />
                    </div>

                    {/* Mobile Right Side: Theme Toggle + Hamburger */}
                    <div className="md:hidden flex items-center gap-3 ml-auto">
                        <ThemeToggle />
                        {menuOpen ? (
                            <X
                                className="w-7 h-7 cursor-pointer"
                                onClick={() => setMenuOpen(false)}
                            />
                        ) : (
                            <Menu
                                className="w-7 h-7 cursor-pointer"
                                onClick={() => setMenuOpen(true)}
                            />
                        )}
                    </div>
                </div>

                {/* Mobile Dropdown */}
                {menuOpen && (
                    <div className="md:hidden bg-slate-900/70 backdrop-blur-h border-t border-white/10">
                        <ul className="flex flex-col items-center gap-4 py-6 text-base">
                            {["Home", "Features", "How-We-Work", "Solutions", "Pricing", "Contact"].map(
                                (item, idx) => (
                                    <li key={idx}>
                                        <a
                                            href={`#${item.toLowerCase()}`}
                                            onClick={() => setMenuOpen(false)}
                                            className="hover:text-indigo-400 transition"
                                        >
                                            {item.replace("-", " ")}
                                        </a>
                                    </li>
                                )
                            )}

                            {/* Mobile buttons side by side */}
                            <div className="flex gap-2 mt-4">
                                {user ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <span
                                            className="text-white font-semibold text-lg cursor-pointer"
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                        >
                                            {user.displayName || user.email}
                                        </span>
                                        {dropdownOpen && (
                                            <button
                                                onClick={() => {
                                                    signOut(auth);
                                                    setDropdownOpen(false);
                                                    setMenuOpen(false);
                                                }}
                                                className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                                            >
                                                Logout
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <>
                                        <Link to="/Register">
                                            <Button className="rounded-full text-base px-6 py-2.5 bg-indigo-500/70 text-white">
                                                Register Now
                                            </Button>
                                        </Link>
                                        <Link to="/Login">
                                            <Button
                                                variant="outline"
                                                className="rounded-full text-base px-6 py-2.5 bg-gray-800/70 text-white"
                                            >
                                                Sign In
                                            </Button>
                                        </Link>
                                    </>
                                )}

                            </div>
                        </ul>
                    </div>
                )}
            </nav>




            {/* Hero */}
            <section
                id="home"
                className="min-h-screen flex items-center justify-center px-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950"
            >
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    custom={0}
                    className="text-center max-w-3xl"
                >
                    {/* Badge */}
                    <div className="flex justify-center mb-6">
                        <span className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-purple-500 rounded-full shadow-lg shadow-purple-500/30">
                            <Bot className="w-4 h-4" /> Next-Generation AI Agents
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white">
                        Transform Your Business with{" "}
                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-transparent bg-clip-text">
                            Intelligent AI Agents
                        </span>
                    </h1>

                    {/* Subtext */}
                    <p className="mt-6 text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
                        Deliver highly customizable AI agents that empower automation, boost engagement,
                        and create personalized experiences for both enterprise and individual clients.
                    </p>

                    <div>
                        {/* Buttons Row */}
                        <div className="mt-10 flex gap-6 justify-center">
                            {/* Get Started Button */}
                            <Link to="/Contact">
                                <Button
                                    size="lg"
                                    className="rounded-md text-lg px-8 py-3
              bg-indigo-500 text-white
              dark:bg-indigo-600 dark:text-white
              hover:bg-indigo-600 dark:hover:bg-indigo-700
              hover:scale-105 hover:shadow-xl
              transition-all duration-300 ease-in-out transform"
                                >
                                    Get Started Today
                                </Button>
                            </Link>

                            {/* Watch Demo Button */}
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => setIsOpen(true)}
                                className="rounded-md flex items-center gap-3 text-lg px-8 py-3
            border border-gray-300 text-gray-900
            dark:border-gray-700 dark:text-gray-200
            hover:bg-gray-100 dark:hover:bg-gray-700
            hover:text-black dark:hover:text-white
            hover:scale-105 hover:shadow-md
            transition-all duration-300 ease-in-out transform"
                            >
                                Watch Demo
                            </Button>
                        </div>

                        {/* Popup Modal */}
                        {isOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg w-11/12 md:w-2/3 lg:w-1/2 relative">
                                    {/* Close Button */}
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="absolute top-3 right-3 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl font-bold"
                                    >
                                        &times;
                                    </button>

                                    {/* Video */}
                                    <div className="p-4">
                                        <video
                                            controls
                                            autoPlay
                                            className="w-full rounded-lg"
                                            src="/asset/MY_AI_STORE.mp4" // <-- Replace with your uploaded video path
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Features */}
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                        <div className="flex flex-col items-center">
                            <span className="text-pink-400 mb-3">
                                <Lightbulb className="w-10 h-10" />
                            </span>
                            <p className="text-xl font-bold text-white">Highly Customizable</p>
                            <p className="text-base text-gray-400">
                                Tailored to your specific business needs and workflows
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-orange-400 mb-3">
                                <Zap className="w-10 h-10" />
                            </span>
                            <p className="text-xl font-bold text-white">Easy Integration</p>
                            <p className="text-base text-gray-400">
                                Seamlessly integrate with your existing systems
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-green-400 mb-3">
                                <Lock className="w-10 h-10" />
                            </span>
                            <p className="text-xl font-bold text-white">Enterprise Security</p>
                            <p className="text-base text-gray-400">
                                Robust security measures for sensitive data
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Features */}
            <section id="features" className="py-24 bg-transparent border-t border-white/10">
                <div className="max-w-screen-xl mx-auto px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl font-bold">Why Choose AI Agents?</h2>
                        <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
                            Powerful capabilities that enable your team and systems to move faster,
                            safer, and smarter.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            {
                                icon: <Brain />,
                                title: "Intelligent Learning",
                                desc: "Our AI agents continuously learn and adapt to your business needs, becoming more efficient over time.",
                            },
                            {
                                icon: <Clock />,
                                title: "24/7 Operation",
                                desc: "Work never stops with AI agents that operate around the clock, ensuring maximum productivity.",
                            },
                            {
                                icon: <Shield />,
                                title: "Enterprise Security",
                                desc: "Bank-grade security protocols protect your data and ensure compliance with industry standards.",
                            },
                            {
                                icon: <BarChart />,
                                title: "Real-time Analytics",
                                desc: "Monitor performance and gain insights with comprehensive real-time analytics and reporting.",
                            },
                            {
                                icon: <Plug />,
                                title: "Easy Integration",
                                desc: "Seamlessly integrate with your existing tools and workflows through our robust API.",
                            },
                            {
                                icon: <Users />,
                                title: "Scalable Solutions",
                                desc: "Grow your business with AI agents that scale with your needs and requirements.",
                            },
                        ].map((f, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                initial="hidden"
                                animate="visible"
                                custom={idx * 0.12}
                                className="bg-white/5 border border-white/10 p-8 rounded-2xl shadow hover:border-indigo-400/50 transition"
                            >
                                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 mb-5">
                                    {f.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                                <p className="text-gray-400 text-base leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How We Work */}
            <section id="how-we-work" className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950">
                <div className="max-w-screen-xl mx-auto px-8">
                    {/* Heading */}
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl font-extrabold text-white">How It Works</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Our proven 4-step process ensures successful AI agent implementation from concept to optimization.
                        </p>
                    </div>

                    {/* Steps */}
                    <div className="grid md:grid-cols-4 gap-10 relative">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-900/60 border border-purple-800/30 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-transform duration-300">
                            <div className="p-5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 mb-4 shadow-lg shadow-purple-500/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">1. Consultation</h3>
                            <p className="text-gray-300">We analyze your needs and design a custom AI agent strategy tailored to your specific requirements.</p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-900/60 border border-purple-800/30 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-transform duration-300">
                            <div className="p-5 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 mb-4 shadow-lg shadow-pink-500/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="3"></circle>
                                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1-.26 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-.26-1 1.65 1.65 0 0 0 .33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1 .26 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">2. Configuration</h3>
                            <p className="text-gray-300">Our team configures and customizes your AI agents with your brand voice, data, and business logic.</p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-900/60 border border-purple-800/30 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-transform duration-300">
                            <div className="p-5 rounded-full bg-gradient-to-r from-purple-400 to-blue-500 mb-4 shadow-lg shadow-blue-500/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">3. Deployment</h3>
                            <p className="text-gray-300">Seamless integration with your existing systems and platforms with minimal downtime.</p>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-900/60 border border-purple-800/30 shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-transform duration-300">
                            <div className="p-5 rounded-full bg-gradient-to-r from-green-400 to-teal-500 mb-4 shadow-lg shadow-green-500/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <line x1="12" y1="20" x2="12" y2="10"></line>
                                    <line x1="18" y1="20" x2="18" y2="4"></line>
                                    <line x1="6" y1="20" x2="6" y2="16"></line>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">4. Optimization</h3>
                            <p className="text-gray-300">Continuous monitoring and optimization to ensure peak performance and ROI.</p>
                        </div>
                    </div>
                </div>
            </section>


            {/* Solutions */}
            <section id="solutions" className="py-24 bg-transparent border-t border-white/10">
                <div className="max-w-screen-xl mx-auto px-8">
                    {/* Heading */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-4xl font-bold text-white">Solutions for Every Scale</h2>
                        <p className="mt-4 text-gray-400 text-lg">
                            Whether you're an enterprise looking to transform operations or an individual seeking personal productivity gains, we have the perfect AI solution.
                        </p>
                    </div>

                    {/* Toggle */}
                    <div className="flex justify-center mb-12">
                        <div className="flex border border-gray-300 dark:border-gray-600 rounded-full overflow-hidden">
                            <button
                                onClick={() => setActive("Enterprise")}
                                className={`px-6 py-2 font-medium rounded-l-full ${active === "Enterprise"
                                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200"
                                    : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                                    }`}
                            >
                                Enterprise (B2B)
                            </button>

                            <button
                                onClick={() => setActive("Individual")}
                                className={`px-6 py-2 font-medium rounded-r-full ${active === "Individual"
                                    ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200"
                                    : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
                                    }`}
                            >
                                Individual (B2C)
                            </button>

                        </div>
                    </div>

                    {/* Content with animation */}
                    <div className="grid md:grid-cols-2 gap-10 items-start">
                        {/* Left side - Features */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                            >
                                <h3 className="text-2xl font-semibold text-white mb-4">
                                    {active === "Enterprise" ? "Enterprise Solutions" : "Individual Solutions"}
                                </h3>

                                <p className="text-gray-400 text-base">
                                    {active === "Enterprise"
                                        ? "Scale your business operations with AI agents designed for enterprise environments. From customer service to internal process automation, our platform grows with your needs."
                                        : "Enhance your personal productivity with AI agents that understand your unique needs. From managing your schedule to creating content, get more done with less effort."}
                                </p>

                                <ul className="space-y-3 text-gray-300">
                                    {(active === "Enterprise" ? enterpriseFeatures : individualFeatures).map(
                                        (item, idx) => (
                                            <li key={idx} className="flex items-center gap-2">
                                                <Check className="w-5 h-5 text-indigo-400" /> {item}
                                            </li>
                                        )
                                    )}
                                </ul>

                                <Link to="/Contact">
                                    <button className="mt-6 px-6 py-3 bg-indigo-500 text-white font-medium rounded-full hover:opacity-90 transition">
                                        {active === "Enterprise" ? "Schedule Enterprise Demo" : "Get Started with AI"}
                                    </button>
                                </Link>
                            </motion.div>
                        </AnimatePresence>

                        {/* Right side - Case Study / Example */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active + "-right"}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                                className="bg-white/5 dark:bg-gray-800 border border-white/10 dark:border-gray-700 p-8 rounded-2xl shadow"
                            >
                                {active === "Enterprise" ? (
                                    <>
                                        <h4 className="text-lg font-semibold mb-4">Case Study: TechCorp</h4>
                                        <p className="text-gray-300 mb-6">
                                            "Our AI agents reduced customer response time by 80% and automated 70% of our internal processes. The ROI was visible within the first month."
                                        </p>
                                        <div className="grid grid-cols-3 text-center text-white">
                                            <div>
                                                <p className="text-2xl font-bold">80%</p>
                                                <p className="text-gray-400 text-sm">Faster Response</p>
                                            </div>
                                            <div>
                                                <p className="text-2xl font-bold">70%</p>
                                                <p className="text-gray-400 text-sm">Automation Rate</p>
                                            </div>
                                            <div>
                                                <p className="text-2xl font-bold">300%</p>
                                                <p className="text-gray-400 text-sm">ROI Increase</p>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <h4 className="text-lg font-semibold mb-4">Success Story: Sarah M.</h4>
                                        <p className="text-gray-300 mb-6">
                                            "My AI assistant helps me manage my freelance business, schedules meetings, and even writes first drafts. I've gained 10 hours per week!"
                                        </p>
                                        <div className="grid grid-cols-3 text-center text-white">
                                            <div>
                                                <p className="text-2xl font-bold">10hrs</p>
                                                <p className="text-gray-400 text-sm">Saved Weekly</p>
                                            </div>
                                            <div>
                                                <p className="text-2xl font-bold">95%</p>
                                                <p className="text-gray-400 text-sm">Task Accuracy</p>
                                            </div>
                                            <div>
                                                <p className="text-2xl font-bold">$2k</p>
                                                <p className="text-gray-400 text-sm">Extra Revenue</p>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>



            <section id="solutions-industries" className="py-24 bg-transparent border-t border-white/10">
                <div className="max-w-screen-xl mx-auto px-8">
                    {/* Heading */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-4xl font-bold text-white">
                            Solutions for Every Industry
                        </h2>
                        <p className="mt-4 text-gray-400 text-lg">
                            Tailored AI solutions that address your specific business challenges
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid md:grid-cols-3 gap-10">
                        {/* E-commerce Card */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-[1.02] transition duration-300">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-900/40 text-purple-400 mb-6">
                                {/* Icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6"
                                    fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">E-commerce</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Optimize pricing, manage inventory, and provide personalized customer experiences.
                            </p>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-center gap-3"><CheckIcon /> Dynamic pricing optimization</li>
                                <li className="flex items-center gap-3"><CheckIcon /> Inventory management</li>
                                <li className="flex items-center gap-3"><CheckIcon /> Customer behavior analysis</li>
                            </ul>
                        </div>

                        {/* Healthcare Card */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-[1.02] transition duration-300">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-900/40 text-purple-400 mb-6">
                                {/* Icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6"
                                    fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 20h9"></path>
                                    <path d="M16.5 16.5a4.5 4.5 0 0 0-9 0"></path>
                                    <path d="M12 12a4.5 4.5 0 0 0-4.5-4.5H3a4.5 4.5 0 0 0 0 9h4.5a4.5 4.5 0 0 0 9 0V12Z"></path>
                                    <path d="M12 20v-8"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">Healthcare</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Improve patient care with AI-powered diagnostics and treatment recommendations.
                            </p>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-center gap-3"><CheckIcon /> Medical image analysis</li>
                                <li className="flex items-center gap-3"><CheckIcon /> Patient data insights</li>
                                <li className="flex items-center gap-3"><CheckIcon /> Treatment optimization</li>
                            </ul>
                        </div>

                        {/* Finance Card */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:scale-[1.02] transition duration-300">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-900/40 text-purple-400 mb-6">
                                {/* Icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6"
                                    fill="none" stroke="currentColor" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 11a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2z"></path>
                                    <path d="M10 13a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2z"></path>
                                    <path d="M6 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H6z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">Finance</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Enhance risk assessment, fraud detection, and investment strategies.
                            </p>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-center gap-3"><CheckIcon /> Risk analysis</li>
                                <li className="flex items-center gap-3"><CheckIcon /> Fraud detection</li>
                                <li className="flex items-center gap-3"><CheckIcon /> Portfolio optimization</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-transparent border-t border-white/10">
                <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl shadow-lg bg-white/5 border border-white/10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">
                        Ready to Get Started?
                    </h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        Join thousands of businesses and individuals who have transformed their operations with our AI agents. Start your journey today.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                        {/* Primary Button */}
                        <Link to="/Contact"><button className="flex items-center gap-2 px-8 py-3 rounded-md text-lg font-medium 
        bg-indigo-500 text-white shadow-md 
        transition-transform transition-colors duration-300 ease-in-out
        hover:bg-indigo-600 hover:scale-105 hover:shadow-xl">
                            Book Free Consultation
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-5 h-5"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7"></path>
                            </svg>
                        </button></Link>

                        {/* Secondary Button */}
                        <Link to="/Price">
                            <button
                                className="px-8 py-3 rounded-md text-lg font-medium border border-gray-600 text-gray-300 
      transition-transform transition-colors duration-300 ease-in-out
      hover:bg-gray-700 hover:text-white hover:border-gray-400 hover:scale-105 hover:shadow-md"
                            >
                                View Pricing
                            </button>
                        </Link>
                    </div>
                </div>
            </section>


            {/* Footer */}
            < footer footer id="contact" className="border-t border-white/10 py-12 bg-slate-900" >
                <div className="max-w-screen-xl mx-auto px-8 grid md:grid-cols-4 gap-12">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Bot className="w-10 h-10 text-indigo-400" />
                            <span className="font-semibold text-2xl text-indigo-400">AI Agents</span>
                        </div>
                        <p className="text-base text-gray-400 mb-4">Empowering businesses with intelligent AI solutions.</p>
                        <div className="flex gap-4">
                            <a href="https://www.linkedin.com/company/my-ai-store" target="_blank" rel="noopener noreferrer">
                                <Linkedin className="w-5 h-5 hover:text-indigo-400 cursor-pointer" />
                            </a>
                            <Instagram className="w-5 h-5 hover:text-indigo-400 cursor-pointer" />
                            <Facebook className="w-5 h-5 hover:text-indigo-400 cursor-pointer" />
                        </div>

                    </div>                     <div>
                        <h4 className="font-semibold mb-4 text-lg">Product</h4>
                        <ul className="space-y-3 text-base text-gray-400">
                            <li>Features</li>
                            <li>Solutions</li>
                            <li>Pricing</li>
                            {/* <li>API</li> */}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Company</h4>
                        <ul className="space-y-3 text-base text-gray-400">
                            <li>
                                <Link to="/About" className="hover:text-white transition-colors">
                                    About
                                </Link>

                            </li>
                            <li>Blog</li>
                            <li>Careers</li>
                            <li>
                                <Link to="/Contact" className="hover:text-white transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* <div>
                        <h4 className="font-semibold mb-4 text-lg">Support</h4>
                        <ul className="space-y-3 text-base text-gray-400">
                            <li>Help Center</li>
                            <li>Documentation</li>
                            <li>Community</li>
                            <li>Status</li>
                        </ul>
                    </div> */}
                </div>

                <div className="max-w-screen-xl mx-auto px-8 mt-12 flex flex-col md:flex-row items-center justify-between text-base text-gray-500">
                    <p>© {new Date().getFullYear()} My AI Store. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="/Privacy" className="text-purple-400 hover:underline">
                            Privacy Policy
                        </Link>

                        <Link to="/Terms" className="text-purple-400 hover:underline">
                            Terms of Service
                        </Link>
                    </div>
                </div>

            </ footer>
        </div >
    );
};

export default function Home() {
    return (
        <ThemeProvider>
            <HomeContent />
        </ThemeProvider>
    );
}


