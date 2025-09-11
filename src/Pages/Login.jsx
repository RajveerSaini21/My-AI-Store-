import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, ArrowLeft, Eye, EyeOff, Mail } from 'lucide-react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { Button } from '../Components/ui/button';
import { Input } from '../Components/ui/input';
import { ThemeToggle } from '../Components/ThemeProvider';
import { createPageUrl } from '../utils';

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [message, setMessage] = useState('');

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
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            await signInWithEmailAndPassword(auth, formData.email, formData.password);
            console.log("Login successful");
            navigate('/Home');
        } catch (error) {
            console.error("Login error:", error);
            setErrors({ form: error.message });
        }
    };

    const handleForgotPassword = async () => {
        if (!formData.email) {
            setErrors({ email: "Enter your email to reset password" });
            return;
        }
        try {
            await sendPasswordResetEmail(auth, formData.email);
            setMessage("Password reset email sent! Check your inbox.");
            setErrors({});
        } catch (error) {
            console.error("Reset error:", error);
            setErrors({ form: error.message });
        }
    };

    const formItemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 light:from-gray-50 light:via-blue-50 light:to-gray-100 relative overflow-hidden text-gray-900 dark:text-white transition-colors duration-300">

            <div className="absolute inset-0 opacity-20">
                <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-3xl animate-pulse"
                    style={{ left: `${mousePosition.x * 0.02}%`, top: `${mousePosition.y * 0.02}%`, transform: 'translate(-50%, -50%)' }}
                />
                <div className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-3xl animate-pulse"
                    style={{ right: `${mousePosition.x * 0.015}%`, bottom: `${mousePosition.y * 0.015}%`, transform: 'translate(50%, 50%)' }}
                />
            </div>

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white dark:bg-purple-400 rounded-full opacity-20"
                        initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
                        animate={{ y: [null, Math.random() * window.innerHeight], x: [null, Math.random() * window.innerWidth] }}
                        transition={{ duration: Math.random() * 20 + 10, repeat: Infinity, repeatType: "reverse" }}
                    />
                ))}
            </div>

            <div className="relative z-10">
                <ThemeToggle />
                <div className="container mx-auto px-4 py-8 sm:py-16 flex items-center justify-center min-h-screen">
                    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="w-full max-w-md">
                        <div className="relative bg-white/5 dark:bg-slate-900/50 border border-white/10 dark:border-slate-800 rounded-2xl shadow-2xl shadow-purple-500/10 p-8 sm:p-12 backdrop-blur-lg">

                            <button onClick={() => navigate('/')} className="absolute top-6 left-6 text-gray-300 hover:text-white transition-colors">
                                <ArrowLeft />
                            </button>

                            <div className="text-center mb-10">
                                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                                    Login to AI Agent
                                </h1>
                                <p className="text-gray-400 dark:text-gray-400 mt-2">Use your email and password to continue.</p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-6">
                                {/* Email */}
                                <motion.div variants={formItemVariants} initial="hidden" animate="visible">
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input id="email" name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange}
                                            className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                    </div>
                                </motion.div>

                                {/* Password */}
                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.1s' }}>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                                        <Input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Password"
                                            value={formData.password} onChange={handleChange}
                                            className="pl-10 !bg-white/5 !border-white/20 placeholder:!text-gray-400" />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                                </motion.div>

                                {/* Forgot password */}
                                <div className="text-right">
                                    <button type="button" onClick={handleForgotPassword}
                                        className="text-sm text-purple-400 hover:underline">
                                        Forgot Password?
                                    </button>
                                </div>

                                {/* Submit */}
                                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.2s' }}>
                                    <Button type="submit" size="lg" className="w-full text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                                        Login
                                    </Button>
                                    {errors.form && <p className="text-red-400 text-sm text-center mt-2">{errors.form}</p>}
                                    {message && <p className="text-green-400 text-sm text-center mt-2">{message}</p>}
                                </motion.div>
                            </form>

                            {/* Sign up link */}
                            <motion.p variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.3s' }}
                                className="text-center text-sm text-gray-400 dark:text-gray-400 mt-8">
                                Don't have an account?{' '}
                                <Link to={createPageUrl('Register')} className="font-semibold text-purple-400 hover:underline">
                                    Sign up here
                                </Link>
                            </motion.p>

                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
