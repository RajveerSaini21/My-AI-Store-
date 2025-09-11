import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Bot, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeProvider, ThemeToggle } from "../Components/ThemeProvider";
import { Button } from "../Components/ui/button";
import { useUser } from '../context/UserContext';


const pricingPlans = [
    {
        title: "Starter",
        price: "29",
        features: ["5 AI Agents", "Basic Analytics", "Email Support", "Standard Integrations"],
        details:
            "Ideal for small teams or individuals who want to explore AI capabilities with a limited number of agents and basic support.",
        overview: "Starter plan is perfect for personal use or small projects to get started with AI agents.",
        whoFor: "Freelancers, small teams, hobbyists",
        support: "Email support during business hours",
        limitations: "Limited integrations and analytics",
        popular: false,
    },
    {
        title: "Professional",
        price: "99",
        features: ["25 AI Agents", "Advanced Analytics", "Priority Support", "Custom Integrations", "API Access"],
        details:
            "Perfect for growing businesses that need more AI agents, advanced analytics, and integration flexibility with priority support.",
        overview: "Professional plan is for teams ready to leverage multiple AI agents and advanced analytics.",
        whoFor: "Small to medium-sized businesses, startups",
        support: "Priority email support and setup assistance",
        limitations: "No dedicated account manager",
        popular: true,
    },
    {
        title: "Enterprise",
        price: "299",
        features: ["Unlimited AI Agents", "Custom Analytics", "24/7 Support", "White-label Solutions", "Dedicated Manager"],
        details:
            "Tailored for large organizations requiring unlimited AI agents, fully customized analytics, dedicated account managers, and 24/7 support.",
        overview: "Enterprise plan is designed for large-scale deployment and fully customized solutions.",
        whoFor: "Large enterprises, corporations, agencies",
        support: "24/7 dedicated support and account manager",
        limitations: "Custom pricing may apply for extremely large usage",
        popular: false,
    },
];

export default function Price() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [menuOpen, setMenuOpen] = useState(false);
    const desktopMenuItems = ["Home", "Contact"];
    const mobileMenuItems = ["Home", "Contact"];


  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useUser();

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100,
            });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

    return (
        <ThemeProvider>
            <div className="relative text-white">
                {/* Navbar */}
                <nav className="border-b border-white/10 backdrop-blur-md fixed w-full z-50 dark:bg-slate-900/60 light:bg-white/60">
                    <div className="max-w-screen-3xl mx-auto px-5 py-5 flex items-center w-full">

                        {/* Left side: Logo + Menu */}
                        <div className="flex items-center gap-10">
                            <div className="flex items-center gap-3 text-2xl font-extrabold">
                                <img src="/asset/companion.png" alt="Logo" className="h-10 w-auto object-contain scale-150" />
                                <div className="w-px h-14 bg-white"></div>
                                <span className="text-white font-extrabold text-2xl">My AI Store</span>
                            </div>

                            {/* Desktop Menu */}
                            <ul className="hidden md:flex gap-10 text-base items-center pl-12">
                                {desktopMenuItems.map((item, idx) => (
                                    <li key={idx}>
                                        <Link to={`/${item}`} className="hover:text-indigo-400 transition">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right side: Theme toggle + user/buttons */}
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
                                    <Link to="/Register">
                                        <Button className="rounded-full text-base px-6 py-2.5">
                                            Register Now
                                        </Button>
                                    </Link>

                                    <Link to="/Login">
                                        <Button variant="outline" className="rounded-full text-base px-6 py-2.5">
                                            Sign In
                                        </Button>
                                    </Link>
                                </>
                            )}
                            <ThemeToggle />
                        </div>

                        {/* Mobile Right Side */}
                        <div className="md:hidden flex items-center gap-3 ml-auto">
                            <ThemeToggle />
                            {menuOpen ? (
                                <X className="w-7 h-7 cursor-pointer" onClick={() => setMenuOpen(false)} />
                            ) : (
                                <Menu className="w-7 h-7 cursor-pointer" onClick={() => setMenuOpen(true)} />
                            )}
                        </div>
                    </div>

                    {/* Mobile Dropdown */}
                    {menuOpen && (
                        <div className="md:hidden bg-slate-900/70 backdrop-blur-h border-t border-white/10">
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
                                        <Link to="/Register">
                                            <Button className="rounded-full text-base px-6 py-2.5 bg-indigo-500/70 text-white dark:bg-indigo-600/70 dark:text-white hover:bg-indigo-600/70 dark:hover:bg-indigo-700/70 transition">
                                                Register Now
                                            </Button>
                                        </Link>

                                        <Link to="/Login">
                                            <Button
                                                variant="outline"
                                                className="rounded-full text-base px-6 py-2.5 bg-gray-800/70 text-white dark:bg-gray-800/70 dark:text-white hover:bg-gray-700/70 dark:hover:bg-gray-700/70 transition"
                                            >
                                                Sign In
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </ul>
                        </div>
                    )}
                </nav>

                {/* Fixed background */}
                <div className="fixed inset-0 z-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 light:from-gray-50 light:via-blue-50 light:to-gray-100" />

                {/* Background animated circles */}
                <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
                    <div
                        className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl animate-pulse"
                        style={{ left: `${mousePosition.x * 0.02}%`, top: `${mousePosition.y * 0.02}%`, transform: "translate(-50%, -50%)" }}
                    />
                    <div
                        className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-3xl animate-pulse"
                        style={{ right: `${mousePosition.x * 0.015}%`, bottom: `${mousePosition.y * 0.015}%`, transform: "translate(50%, 50%)" }}
                    />
                </div>

                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-white dark:bg-purple-400 rounded-full opacity-20"
                            initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
                            animate={{ x: [null, Math.random() * window.innerWidth], y: [null, Math.random() * window.innerHeight] }}
                            transition={{ duration: Math.random() * 20 + 10, repeat: Infinity, repeatType: "reverse" }}
                        />
                    ))}
                </div>

                {/* Pricing Content */}
                <div className="container mx-auto px-4 py-32 sm:py-40 relative z-10">
                    <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
                        <h1 className="text-3xl lg:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                            Pricing Plans
                        </h1>
                        <p className="mt-5 text-lg text-gray-300">Flexible options that scale with your business and AI needs</p>
                    </motion.div>

                    {/* Pricing Cards */}
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        {pricingPlans.map((plan, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                initial="hidden"
                                animate="visible"
                                whileHover={{ y: -8, scale: plan.popular ? 1.05 : 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className={`relative rounded-2xl p-8 border flex flex-col justify-between ${plan.popular ? "bg-gradient-to-b from-indigo-600/20 to-indigo-900/20 border-indigo-500/60 shadow-xl h-[700px]" : "bg-white/5 border-white/10 h-[600px]"
                                    }`}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 to-pink-500 text-white text-sm font-medium px-4 py-1 rounded-full shadow">
                                        Most Popular
                                    </span>
                                )}
                                <h3 className="text-2xl font-semibold text-white mb-4">{plan.title}</h3>
                                <div className="text-5xl font-bold text-indigo-400 mb-6">
                                    ${plan.price}
                                    <span className="text-lg text-gray-400 font-medium">/month</span>
                                </div>
                                <ul className="space-y-3 mb-4 text-gray-300">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <Check className="w-5 h-5 text-indigo-400 shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-gray-300 text-sm mb-6">{plan.details}</p>
                                <button
                                    className={`w-full py-3 rounded-xl font-medium transition ${plan.popular
                                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90"
                                        : "border border-indigo-400 text-indigo-400 hover:bg-indigo-400/10"
                                        }`}
                                >
                                    {plan.popular ? "Get Started" : plan.title === "Enterprise" ? "Contact Sales" : "Get Started"}
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Detailed Sections */}
                    <div className="grid md:grid-cols-3 gap-8 mt-12">
                        {pricingPlans.map((plan, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                initial="hidden"
                                animate="visible"
                                className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-6 text-gray-300"
                            >
                                <h3 className="text-xl font-semibold text-white mb-4">{plan.title} Plan Details</h3>
                                <p className="mb-3"><span className="font-semibold">Overview:</span> {plan.overview}</p>
                                <p className="mb-3"><span className="font-semibold">Who It's For:</span> {plan.whoFor}</p>
                                <p className="mb-3"><span className="font-semibold">Support:</span> {plan.support}</p>
                                <p className="mb-3"><span className="font-semibold">Limitations:</span> {plan.limitations}</p>
                                <ul className="mt-4 list-disc list-inside space-y-2">
                                    {plan.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}
