import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Building, ArrowLeft, Eye, EyeOff, Phone, ChevronDown } from 'lucide-react';
import { User as AuthUser } from '../entities/User';
import { createPageUrl } from '../utils';
import { Button } from '../Components/ui/button';
import { Input } from '../Components/ui/input';
import { Checkbox } from '../Components/ui/checkbox';
import PasswordStrengthMeter from '../Components/register/PasswordStrengthMeter';
import { ThemeProvider, ThemeToggle } from '../Components/ThemeProvider';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { countries } from '../Components/register/CountrySelector';


export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        company: '',
        password: '',
        confirmPassword: '',
        terms: false,
        updates: false,
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [countrySearch, setCountrySearch] = useState('');
    const [selectedCountry, setSelectedCountry] = useState(countries.find(c => c.code === '+91'));
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);
    const [phone, setPhone] = useState("");


    const handleRegister = async (e) => {
        e.preventDefault();
        navigate("/verify", { state: { phone } });  
    };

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

    const validate = () => {
        const newErrors = {};
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else {
            const allowedDomains = ["gmail.com", "outlook.com", "rediffmail.com", "yahoo.com"];
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                newErrors.email = 'Enter a valid email address';
            } else {
                const domain = formData.email.split("@")[1];
                if (!allowedDomains.includes(domain)) {
                    newErrors.email = "Email must be Gmail, Outlook, Rediffmail, or Yahoo";
                }
            }
        }

        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (!formData.terms) newErrors.terms = 'You must agree to the terms';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleCreateAccount = async (e) => {
        e.preventDefault();
        if (validate()) {
            try {
                const cleanFirst = formData.firstName.trim().toLowerCase() || "user";
                const cleanLast = formData.lastName.trim().toLowerCase() || "user";
                const uniqueSuffix = Math.floor(100 + Math.random() * 900);
                const email = `${cleanFirst}.${cleanLast}${uniqueSuffix}@myaistore.org`;

                const userCredential = await createUserWithEmailAndPassword(auth, email, formData.password);
                const user = userCredential.user;

                // Save to Firestore
                await setDoc(doc(db, "users", user.uid), {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    company: formData.company || "",
                    updates: formData.updates || false,
                    createdAt: new Date(),
                    email: email
                });

                navigate(
                    `/Verification?firstName=${encodeURIComponent(formData.firstName)}&lastName=${encodeURIComponent(formData.lastName)}&company=${encodeURIComponent(formData.company)}&enteredEmail=${encodeURIComponent(formData.email)}&generatedEmail=${encodeURIComponent(email)}`
                );
            } catch (error) {
                console.error("Error in handleCreateAccount:", error);
                setErrors({ form: error.message });
            }
        }
    };

    const formItemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 light:from-gray-50 light:via-blue-50 light:to-gray-100 relative overflow-hidden text-gray-900 dark:text-white transition-colors duration-300">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-20">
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

            <div className="relative z-10">
                <ThemeToggle />
                <div className="container mx-auto px-4 py-8 sm:py-16 flex items-center justify-center min-h-screen">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="w-full max-w-2xl"
                    >
                        <div className="relative bg-white/5 dark:bg-slate-900/50 border border-white/10 dark:border-slate-800 rounded-2xl shadow-2xl shadow-purple-500/10 p-8 sm:p-12 backdrop-blur-lg">

                            <button
                                onClick={() => navigate('/')}
                                className="absolute top-6 left-6 text-gray-300 hover:text-white transition-colors"
                            >
                                <ArrowLeft />
                            </button>

                            <div className="text-center mb-10">
                                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                                    Create Your AI Agent Account
                                </h1>
                                <p className="text-gray-400 dark:text-gray-400 mt-2">Join the future of intelligent automation.</p>
                            </div>

                            <form onSubmit={handleCreateAccount} className="space-y-6">
                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" className="grid sm:grid-cols-2 gap-6">
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input id="firstName" name="firstName" type="text" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                        {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
                                    </div>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input id="lastName" name="lastName" type="text" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                        {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
                                    </div>
                                </motion.div>

                                <motion.div
                                    variants={formItemVariants}
                                    initial="hidden"
                                    animate="visible"
                                    style={{ transitionDelay: '0.1s' }}
                                    className="grid sm:grid-cols-2 gap-6"
                                >
                                    {/* Phone with Country Dropdown */}
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                                        {/* Country Dropdown Trigger */}
                                        <button
                                            type="button"
                                            onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                                            className="absolute left-10 top-0 h-full flex items-center gap-1 text-white bg-transparent focus:outline-none"
                                        >
                                            <span className="text-lg">{selectedCountry.flag}</span>
                                            <span className="text-sm">{selectedCountry.code}</span>
                                            <ChevronDown className="w-3 h-3" />
                                        </button>

                                        {/* Phone Input */}
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="pl-28 !bg-white/5 !border-white/20 placeholder:!text-gray-400"
                                        />

                                        {/* Dropdown List */}
                                        {showCountryDropdown && (
                                            <div className="absolute top-full left-0 right-0 mt-1 bg-slate-800/95 backdrop-blur-md border border-white/20 rounded-lg shadow-xl z-50 max-h-64 overflow-hidden">
                                                <div className="p-2">
                                                    <Input
                                                        type="text"
                                                        placeholder="Search countries..."
                                                        value={countrySearch}
                                                        onChange={(e) => setCountrySearch(e.target.value)}
                                                        className="!bg-white/5 !border-white/20 placeholder:!text-gray-400 text-sm"
                                                    />
                                                </div>
                                                <div className="max-h-48 overflow-y-auto">
                                                    {countries
                                                        .filter((country) =>
                                                            country.country
                                                                .toLowerCase()
                                                                .includes(countrySearch.toLowerCase())
                                                        )
                                                        .map((country) => (
                                                            <button
                                                                key={country.code + country.country}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedCountry(country);
                                                                    setShowCountryDropdown(false);
                                                                    setCountrySearch("");
                                                                }}
                                                                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 transition-colors text-left text-white"
                                                            >
                                                                <span className="text-lg">{country.flag}</span>
                                                                <span className="text-sm font-mono">{country.code}</span>
                                                                <span className="text-sm flex-1 truncate">
                                                                    {country.country}
                                                                </span>
                                                            </button>
                                                        ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Company Field */}
                                    <div className="relative">
                                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="company"
                                            name="company"
                                            type="text"
                                            placeholder="Company Name (Optional)"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400"
                                        />
                                    </div>
                                </motion.div>

                                {/* Email Field */}
                                <motion.div
                                    variants={formItemVariants}
                                    initial="hidden"
                                    animate="visible"
                                    style={{ transitionDelay: '0.15s' }}
                                    className="grid gap-6" // removed sm:grid-cols-2
                                >
                                    <div className="relative w-full">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="Email Address (Optional)"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400 w-full"
                                        />
                                        {errors.email && (
                                            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                                        )}
                                    </div>
                                </motion.div>



                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.2s' }}>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                        <Input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Password" value={formData.password} onChange={handleChange} className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                                    {formData.password && <PasswordStrengthMeter password={formData.password} />}
                                </motion.div>

                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.3s' }}>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                    {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
                                </motion.div>

                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.4s' }} className="space-y-4">
                                    <Checkbox id="terms" name="terms" checked={formData.terms} onChange={handleChange} label={<>I agree to the <a href="#" className="text-purple-400 hover:underline">Terms of Service</a> and <a href="#" className="text-purple-400 hover:underline">Privacy Policy</a></>} className="!text-white" />
                                    {errors.terms && <p className="text-red-400 text-xs -mt-2">{errors.terms}</p>}
                                    <Checkbox id="updates" name="updates" checked={formData.updates} onChange={handleChange} label="Send me updates about AI Agent features and news" className="!text-white" />
                                </motion.div>

                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.5s' }}>
                                    <Button type="submit" size="lg" className="w-full text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                                        Create Account
                                    </Button>
                                    {errors.form && <p className="text-red-400 text-sm text-center mt-2">{errors.form}</p>}
                                </motion.div>
                            </form>

                            <motion.p variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.6s' }} className="text-center text-sm text-gray-400 dark:text-gray-400 mt-8">
                                Already have an account?{' '}
                                <Link to={createPageUrl('Login')} className="font-semibold text-purple-400 hover:underline">
                                    Sign in here
                                </Link>
                            </motion.p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
