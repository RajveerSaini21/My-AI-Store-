import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThemeProvider, ThemeToggle } from '../Components/ThemeProvider';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../Components/ui/button';
import { X, Menu } from 'lucide-react';
import { useUser } from '../context/UserContext';

const PageContainer = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dropdownOpen, setDropdownOpen] = useState(false);

  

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 text-white relative overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl animate-pulse"
          style={{ left: `${mousePosition.x * 0.02}%`, top: `${mousePosition.y * 0.02}%`, transform: 'translate(-50%, -50%)' }}
        />
        <div
          className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-3xl animate-pulse"
          style={{ right: `${mousePosition.x * 0.015}%`, bottom: `${mousePosition.y * 0.015}%`, transform: 'translate(50%, 50%)' }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default function Terms() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useUser();

  const menuItems = ["Home", "Price", "Contact"];

  return (
    <ThemeProvider>
      <PageContainer>
        {/* Navbar */}
        <nav className="border-b border-white/10 backdrop-blur-md fixed top-0 w-full z-50 dark:bg-slate-900/60 light:bg-white/60">
          <div className="max-w-screen-3xl mx-auto px-5 py-5 flex items-center w-full">
            {/* Left side: Logo + Desktop Menu */}
            <div className="flex items-center gap-10">
              <div className="flex items-center gap-3 text-2xl font-extrabold">
                <img
                  src="/asset/companion.png"
                  alt="Logo"
                  className="h-10 w-auto object-contain scale-150"
                />
                <div className="w-px h-14 bg-white"></div>
                <span className="text-white font-extrabold text-2xl">My AI Store</span>
              </div>

              <ul className="hidden md:flex gap-10 text-base items-center pl-12">
                {menuItems.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item === "Home" ? "/" : item === "Price" ? "/Price" : "/Contact"}
                      className="hover:text-indigo-400 transition"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right side (desktop) */}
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
                {menuItems.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item === "Home" ? "/" : item === "Price" ? "/Price" : "/Contact"}
                      onClick={() => setMenuOpen(false)}
                      className="hover:text-indigo-400 transition"
                    >
                      {item}
                    </Link>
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

        {/* Page Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 mt-28">
          {/* mt-28 ensures content is below fixed navbar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-8 sm:p-12 backdrop-blur-lg"
          >
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-gray-400 mb-8">Last updated: December 2024</p>

            <div className="space-y-6 text-gray-300 prose prose-invert max-w-none">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using the AI Agents platform ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2>2. Description of Service</h2>
              <p>
                AI Agents provides intelligent automation solutions, including but not limited to AI-powered agents, workflow automation, and business process optimization tools.
              </p>

              <h2>3. User Accounts</h2>
              <p>
                To access certain features of the Service, you must create an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.
              </p>

              <h2>4. Acceptable Use</h2>
              <p>You agree not to use the Service to:</p>
              <ul>
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe upon the rights of others</li>
                <li>Transmit harmful, offensive, or inappropriate content</li>
                <li>Attempt to gain unauthorized access to the Service</li>
                <li>Interfere with the proper functioning of the Service</li>
              </ul>

              <h2>5. Privacy Policy</h2>
              <p>
                Your privacy is important to us. Please review our <Link to="/privacy" className="text-purple-400 hover:underline">Privacy Policy</Link>, which also governs your use of the Service.
              </p>

              <h2>6. Intellectual Property</h2>
              <p>
                The Service and its original content, features, and functionality are and will remain the exclusive property of AI Agents and its licensors. The Service is protected by copyright, trademark, and other laws.
              </p>

              <h2>7. Termination</h2>
              <p>
                We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation.
              </p>

              <h2>8. Limitation of Liability</h2>
              <p>
                In no event shall AI Agents, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
              </p>

              <h2>9. Disclaimers</h2>
              <p>
                The Service is provided on an "AS IS" and "AS AVAILABLE" basis. AI Agents makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties of merchantability or fitness for a particular purpose.
              </p>

              <h2>10. Governing Law</h2>
              <p>
                These Terms shall be interpreted and governed by the laws of the jurisdiction in which AI Agents operates, without regard to its conflict of law provisions.
              </p>

              <h2>11. Changes to Terms</h2>
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
              </p>

              <h2>12. Contact Information</h2>
              <p>If you have any questions about these Terms of Service, please contact us at:</p>
              {/* <ul>
                <li>Email: legal@myaistore.org</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 AI Street, Tech City, TC 12345</li>
              </ul> */}
            </div>
          </motion.div>
        </div>
      </PageContainer>
    </ThemeProvider>
  );
}
