import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Key, ArrowLeft, RefreshCw, CheckCircle, Mail } from 'lucide-react';
import { User as AuthUser } from '../entities/User';
import { createPageUrl } from '../utils';
import { Button } from '../Components/ui/button';
import { Input } from '../Components/ui/input';
import { ThemeToggle } from '../Components/ThemeProvider';

export default function Verification() {
  const navigate = useNavigate();
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    enteredEmail: '', 
    generatedEmail: ''   
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const firstName = urlParams.get('firstName') || '';
    const lastName = urlParams.get('lastName') || '';
    const company = urlParams.get('company') || '';
    const enteredEmail = urlParams.get('enteredEmail') || '';     
    const generatedEmail = urlParams.get('generatedEmail') || '';

    setUserData({
      firstName,
      lastName,
      company,
      enteredEmail,
      generatedEmail
    });

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleVerificationCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 6) {
      setVerificationCode(value);
      setError('');
    }
  };

  const handleVerifyEmail = async (e) => {
    e.preventDefault();
    if (verificationCode.length !== 6) {
      setError('Please enter a 6-digit verification code');
      return;
    }

    setIsVerifying(true);
    try {
      // TODO: Replace this simulated flow with real OTP verification against your backend
      await new Promise(resolve => setTimeout(resolve, 1200));

      // On success, redirect user to dashboard (or next step)
      await AuthUser.loginWithRedirect(window.location.origin + createPageUrl('Dashboard'));
    } catch (err) {
      console.error("Verification failed", err);
      setError('Invalid verification code. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendCode = async () => {
    setIsResending(true);
    try {
      // TODO: Call your backend to resend OTP to userData.enteredEmail
      await new Promise(resolve => setTimeout(resolve, 800));
      setResendTimer(60);
    } catch (err) {
      console.error('Resend failed', err);
      setError('Failed to resend code. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 light:from-gray-50 light:via-blue-50 light:to-gray-100 relative overflow-hidden text-gray-900 dark:text-white transition-colors duration-300">
      {/* animated background */}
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
            className="w-full max-w-lg"
          >
            <div className="relative bg-white/5 dark:bg-slate-900/50 border border-white/10 dark:border-slate-800 rounded-2xl shadow-2xl shadow-purple-500/10 p-8 sm:p-12 backdrop-blur-lg">
              <button
                onClick={() => navigate(createPageUrl('Register'))}
                className="absolute top-6 left-6 text-gray-300 hover:text-white transition-colors"
              >
                <ArrowLeft />
              </button>

              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Mail className="w-10 h-10 text-white" />
                </motion.div>

                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  Verify Your Email
                </h1>

                <motion.div variants={formItemVariants} initial="hidden" animate="visible" className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">We sent a verification code to:</p>
                  <div className="bg-white/5 border border-white/20 rounded-lg p-3 mb-4">
                    <p className="text-purple-300 font-medium">{userData.enteredEmail || '—'}</p>
                  </div>

                  <p className="text-gray-400 text-sm mb-2">Your generated email for this site:</p>
                  <div className="bg-white/5 border border-white/20 rounded-lg p-3">
                    <p className="text-blue-300 font-medium">{userData.generatedEmail || '—'}</p>
                  </div>
                </motion.div>
              </div>

              <form onSubmit={handleVerifyEmail} className="space-y-6">
                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.2s' }}>
                  <label htmlFor="verificationCode" className="block text-sm font-medium text-gray-300 mb-2">
                    Verification Code
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="verificationCode"
                      name="verificationCode"
                      type="text"
                      placeholder="Enter 6-digit code"
                      value={verificationCode}
                      onChange={handleVerificationCodeChange}
                      className="pl-10 text-center text-2xl tracking-widest !bg-white/5 !border-white/20 placeholder:!text-gray-400"
                      maxLength={6}
                    />
                  </div>
                  {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                </motion.div>

                <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.3s' }} className="space-y-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isVerifying || verificationCode.length !== 6}
                    className="w-full text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white disabled:opacity-50"
                  >
                    {isVerifying ? (
                      <>
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Verify Email
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={isResending || resendTimer > 0}
                    onClick={handleResendCode}
                    className="w-full bg-white/5 hover:bg-white/10 border-white/20 hover:border-white/30 text-white"
                  >
                    {isResending ? (
                      <>
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-current border-t-transparent rounded-full mr-2" />
                        Sending...
                      </>
                    ) : resendTimer > 0 ? (
                      `Resend Code in ${resendTimer}s`
                    ) : (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Resend Code
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>

              <motion.div variants={formItemVariants} initial="hidden" animate="visible" style={{ transitionDelay: '0.4s' }} className="text-center space-y-4 mt-8">
                <Link to={createPageUrl('Register')} className="block text-sm text-purple-400 hover:text-purple-300 transition-colors">
                  ← Back to registration
                </Link>

                <p className="text-sm text-gray-400">
                  Already have an account?{' '}
                  <Link to={createPageUrl('Landing')} className="font-semibold text-purple-400 hover:underline">
                    Sign in here
                  </Link>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}