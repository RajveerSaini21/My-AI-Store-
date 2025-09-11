import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ThemeProvider, ThemeToggle } from '../Components/ThemeProvider';
import { Button } from '../Components/ui/button';
import { X, Menu } from 'lucide-react';
import { useUser } from '../context/UserContext';


const PageContainer = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl animate-pulse"
          style={{
            left: `${mousePosition.x * 0.02}%`,
            top: `${mousePosition.y * 0.02}%`,
            transform: 'translate(-50%, -50%)',
          }}
        />
        <div
          className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-3xl animate-pulse"
          style={{
            right: `${mousePosition.x * 0.015}%`,
            bottom: `${mousePosition.y * 0.015}%`,
            transform: 'translate(50%, 50%)',
          }}
        />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default function PrivacyPolicy() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useUser();
  const desktopMenuItems = ["Home", "Price", "Contact"];
  const mobileMenuItems = ["Home", "Pricing", "Contact"];
  ;
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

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

              {/* Desktop Menu */}
              <ul className="hidden md:flex gap-10 text-base items-center pl-12">
                {desktopMenuItems.map((item, idx) => (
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

            {/* Mobile Right side */}
            <div className="md:hidden flex items-center gap-3 ml-auto">
              <ThemeToggle />
              {menuOpen ? (
                <X className="w-7 h-7 cursor-pointer" onClick={() => setMenuOpen(false)} />
              ) : (
                <Menu className="w-7 h-7 cursor-pointer" onClick={() => setMenuOpen(true)} />
              )}
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden bg-slate-900/70 backdrop-blur-h border-t border-white/10">
              <ul className="flex flex-col items-center gap-4 py-6 text-base">
                {mobileMenuItems.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={
                        item === "Home"
                          ? "/"
                          : item === "Price"
                            ? "/Price"
                            : item === "Contact"
                              ? "/Contact"
                              : "#"
                      }
                      onClick={() => setMenuOpen(false)}
                      className="hover:text-indigo-400 transition"
                    >
                      {item.replace("-", " ")}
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

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-white/5 dark:bg-slate-900/50 border border-white/10 rounded-2xl p-8 sm:p-12 backdrop-blur-lg"
          >
            <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Privacy Policy
            </h1>
            <p className="text-gray-400 text-sm mb-6">Last updated: December 2024</p>

            <div className="space-y-6 text-gray-300">
              <h2 className="text-2xl font-semibold text-white">1. Information We Collect</h2>
              <p>We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.</p>

              <h3 className="text-xl font-semibold text-white">Personal Information</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Name and contact information (email, phone number)</li>
                <li>Company information</li>
                <li>Account credentials</li>
                <li>Usage data and preferences</li>
              </ul>

              <h3 className="text-xl font-semibold text-white">Automatically Collected Information</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Device information and IP addresses</li>
                <li>Browser type and version</li>
                <li>Usage patterns and interactions</li>
                <li>Cookies and similar technologies</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white">2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Develop new products and services</li>
                <li>Ensure security and prevent fraud</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white">3. Information Sharing</h2>
              <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and safety</li>
                <li>In connection with business transfers</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white">4. Data Security</h2>
              <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

              <h2 className="text-2xl font-semibold text-white">5. Data Retention</h2>
              <p>We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this policy, unless a longer retention period is required by law.</p>

              <h2 className="text-2xl font-semibold text-white">6. Your Rights</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Data portability</li>
                <li>Withdraw consent</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white">7. Cookies and Tracking</h2>
              <p>We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content. You can control cookie settings through your browser preferences.</p>

              <h2 className="text-2xl font-semibold text-white">8. Third-Party Services</h2>
              <p>Our services may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties.</p>

              <h2 className="text-2xl font-semibold text-white">9. International Transfers</h2>
              <p>Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for such transfers.</p>

              <h2 className="text-2xl font-semibold text-white">10. Children's Privacy</h2>
              <p>Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.</p>

              <h2 className="text-2xl font-semibold text-white">11. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>

              <h2 className="text-2xl font-semibold text-white">12. Contact Us</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Email: privacy@myaistore.org</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 AI Street, Tech City, TC 12345</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white">13. Data Protection Officer</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Email: dpo@myaistore.org</li>
                <li>Phone: +1 (555) 123-4567</li>
              </ul>
            </div>
          </motion.div>
        </div>


      </PageContainer>
    </ThemeProvider>
  );
}
