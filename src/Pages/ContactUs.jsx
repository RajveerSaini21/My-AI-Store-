import React, { useState, useEffect, user } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Book, MessageSquare, Phone, MapPin, Send, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ContactMessage } from '../entities/ContactMessage';
import { Button } from '../Components/ui/button';
import { Input } from '../Components/ui/input';
import { Textarea } from '../Components/ui/textarea';
import { ThemeProvider, ThemeToggle } from '../Components/ThemeProvider';
import { X, Menu } from "lucide-react";
import { createPageUrl } from '../utils';
import { useUser } from '../context/UserContext';

const countries = [
    { name: "United States", code: "+1" },
    { name: "India", code: "+91" },
    { name: "United Kingdom", code: "+44" },
    { name: "Canada", code: "+1" },
    { name: "Australia", code: "+61" },
    // Add more countries as needed
];

export default function ContactPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', country: '+1', phone: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const desktopMenu = ["Home", "Price", "Contact"];
    const mobileMenu = ["Home", "Pricing", "Contact"];
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { user, logout } = useUser();

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setError('Please fill out all required fields.');
            return;
        }
        setError('');

        const phoneRegex = /^\+?[1-9]\d{1,14}$/;
        if (formData.phone && !phoneRegex.test(`${formData.country}${formData.phone}`)) {
            setError('Please enter a valid international phone number.');
            return;
        }

        setIsSubmitting(true);
        try {
            await ContactMessage.create(formData);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', country: '+1', phone: '', subject: '', message: '' });
        } catch (err) {
            setError('Failed to send message. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
    };

    const contactInfo = [
        { icon: Mail, text: 'contact@myaistore.com' },
        // { icon: Phone, text: '+1 (555) 123-4567' },
        // { icon: MapPin, text: '123 AI Avenue, Innovation City, 10101' },
    ];

    return (
        <ThemeProvider>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 text-white relative overflow-hidden">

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

                <nav className="border-b border-white/10 backdrop-blur-md fixed w-full z-50 dark:bg-slate-900/60 light:bg-white/60">
                    <div className="max-w-screen-3xl mx-auto px-5 py-5 flex items-center w-full">
                        {/* Left side: Logo + Desktop Menu */}
                        <div className="flex items-center gap-10">
                            <div className="flex items-center gap-3 text-2xl font-extrabold">
                                <img src="/asset/companion.png" alt="Logo" className="h-10 w-auto object-contain scale-150" />
                                <div className="w-px h-14 bg-white"></div>
                                <span className="text-white font-extrabold text-2xl">My AI Store</span>
                            </div>

                            {/* Desktop Menu */}
                            <ul className="hidden md:flex gap-10 text-base items-center pl-12">
                                {desktopMenu.map((item, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to={item === "Home" ? "/Home" : item === "Price" ? "/Price" : "/Contact"}
                                            className="hover:text-indigo-400 transition"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right side: user / login buttons + Theme toggle */}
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
                                        <Button className="rounded-full text-base px-6 py-2.5">Register Now</Button>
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
                                {mobileMenu.map((item, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to={item === "Home" ? "/" : item === "Price" ? "/Price" : item === "Contact" ? "/Contact" : "#"}
                                            onClick={() => setMenuOpen(false)}
                                            className="hover:text-indigo-400 transition"
                                        >
                                            {item.replace("-", " ")}
                                        </Link>
                                    </li>
                                ))}

                                {/* Mobile buttons */}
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
                                    <div className="flex gap-2 mt-4">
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
                                    </div>
                                )}
                            </ul>
                        </div>
                    )}
                </nav>

                {/* Animated background elements */}
                <div className="absolute inset-0 opacity-20">
                    <div
                        className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl animate-pulse"
                        style={{ left: `${mousePosition.x * 0.02}%`, top: `${mousePosition.y * 0.02}%`, transform: 'translate(-50%, -50%)' }}
                    />
                    <div
                        className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-3xl animate-pulse"
                        style={{ right: `${mousePosition.x * 0.015}%`, bottom: `${mousePosition.y * 0.015}%`, transform: 'translate(50%, 50%)' }}
                    />
                </div>

                <ThemeToggle />
                <Link
                    to="/Home"
                    className="absolute top-6 left-6 text-gray-300 hover:text-white transition-colors z-20 flex items-center gap-1"
                >
                    <ArrowLeft />
                    <span className="hidden sm:inline">Back</span>
                </Link>

                <div className="relative z-10 container mx-auto px-4 py-16 sm:py-24">
                    <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
                        <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">Get in Touch</h1>
                        <p className="mt-4 text-lg text-gray-300">We'd love to hear from you. Drop us a line below!</p>
                    </motion.div>

                    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
                        <motion.div variants={formVariants} initial="hidden" animate="visible" className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-lg shadow-2xl shadow-purple-500/10">
                            {isSubmitted ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}>
                                        <CheckCircle className="w-24 h-24 text-green-400 mb-6" />
                                    </motion.div>
                                    <h2 className="text-3xl font-bold text-white mb-2">Message Sent!</h2>
                                    <p className="text-gray-300 mb-8">Thank you for contacting us. We'll get back to you shortly.</p>
                                    <Button onClick={() => setIsSubmitted(false)} className="bg-purple-600 hover:bg-purple-700">Send Another Message</Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name */}
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input name="name" type="text" placeholder="Full Name" value={formData.name} onChange={handleChange} required className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                    </div>

                                    {/* Email */}
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                    </div>

                                    {/* Country Selector */}
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <select
                                            name="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                            className="pl-10 pr-4 py-2 w-full !bg-white/5 !border-white/20 rounded placeholder:!text-gray-400 text-white"
                                        >
                                            {countries.map((c) => (
                                                <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Phone */}
                                    <div className="relative">
                                        <Input name="phone" type="tel" placeholder="Phone Number (Optional)" value={formData.phone} onChange={handleChange} className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                    </div>

                                    {/* Subject */}
                                    <div className="relative">
                                        <Book className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input name="subject" type="text" placeholder="Subject (Optional)" value={formData.subject} onChange={handleChange} className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                    </div>

                                    {/* Message */}
                                    <div className="relative">
                                        <MessageSquare className="absolute left-3 top-5 w-5 h-5 text-gray-400" />
                                        <Textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400 h-36" />
                                    </div>

                                    {error && <p className="text-red-400 text-sm">{error}</p>}

                                    <Button type="submit" disabled={isSubmitting} size="lg" className="w-full text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white disabled:opacity-50">
                                        {isSubmitting ? (
                                            <>
                                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                                                Sending...
                                            </>
                                        ) : (
                                            <> <Send className="w-5 h-5 mr-2" /> Send Message</>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </motion.div>

                        <motion.div variants={formVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.2s' }} className="space-y-8">
                            <h3 className="text-3xl font-bold text-white">Contact Information</h3>
                            <p className="text-gray-300">
                                Have a question, suggestion, or proposal? Feel free to reach out directly through any of our contact channels. Whether you need support, want to share feedback, or are interested in collaborating, we're always happy to assist and connect. Your message is important to us, and we’ll make sure it reaches the right person so we can respond promptly. Let's make great things happen together!
                            </p>

                            {/* Existing Contact Info */}
                            <div className="space-y-6">
                                {contactInfo.map(({ icon: Icon, text }) => (
                                    <div key={text} className="flex items-start gap-4">
                                        <div className="bg-white/10 p-3 rounded-full">
                                            <Icon className="w-6 h-6 text-purple-300" />
                                        </div>
                                        <div>
                                            <p className="text-lg text-white font-medium">{text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                                <div className="flex items-center gap-4 p-6 bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl cursor-pointer hover:bg-purple-600/20 transition-colors">
                                    <MessageSquare className="w-6 h-6 text-purple-300" />
                                    <div>
                                        <h4 className="text-white font-semibold text-lg">Chat with Support</h4>
                                        <p className="text-gray-300 text-sm">Get help from our support team instantly.</p>
                                        <p className="text-gray-400 text-sm mt-1"><span className="text-purple-300">support@myaistore.org</span></p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-6 bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl cursor-pointer hover:bg-pink-600/20 transition-colors">
                                    <MessageSquare className="w-6 h-6 text-pink-300" />
                                    <div>
                                        <h4 className="text-white font-semibold text-lg">Chat with Sales</h4>
                                        <p className="text-gray-300 text-sm">Discuss your requirements with our sales team.</p>
                                        <p className="text-gray-400 text-sm mt-1"><span className="text-pink-300">sales@myaistore.org</span></p>
                                    </div>
                                </div>
                            </div>

                        </motion.div>

                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}
