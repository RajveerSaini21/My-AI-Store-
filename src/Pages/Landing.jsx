import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../Components/ui/button';
import { Card } from '../Components/ui/card';
import { UserPlus, LogIn, Sparkles, Zap, Brain, ArrowRight } from 'lucide-react';
import { ThemeProvider, ThemeToggle } from '../Components/ThemeProvider';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { User } from '../entities/User';

const LandingContent = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleLogin = async () => {
    setIsSigningIn(true);
    try {
      await User.login();
    } catch (error) {
      console.error("Login initiation failed:", error);
      setIsSigningIn(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 light:from-gray-50 light:via-blue-50 light:to-gray-100 relative overflow-hidden">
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

      <ThemeToggle />

      <div className="relative z-10 min-h-screen flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
          className="container mx-auto px-6 lg:px-8"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen">
            <motion.div
              variants={imageVariants}
              className="flex justify-center items-center"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 blur-2xl opacity-75 animate-pulse scale-110"></div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 dark:border-white/10 shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-pink-600/90 to-blue-600/90 dark:from-purple-800/90 dark:via-pink-800/90 dark:to-blue-800/90"></div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative"
                    >
                      <Brain className="w-32 h-32 lg:w-40 lg:h-40 text-white drop-shadow-2xl" />

                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0"
                      >
                        <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-yellow-300" />
                        <Zap className="absolute -bottom-4 -left-4 w-6 h-6 text-blue-300" />
                        <Sparkles className="absolute top-8 -left-6 w-4 h-4 text-pink-300" />
                      </motion.div>
                    </motion.div>
                  </div>

                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border-2 border-dashed border-white/30"
                  />
                </motion.div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center lg:text-left space-y-8">
              <div className="space-y-6">
                <motion.div
                  variants={itemVariants}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10"
                >
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-medium text-white dark:text-gray-200">AI-Powered Solutions</span>
                </motion.div>

                <motion.h1
                  variants={itemVariants}
                  className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 dark:from-gray-100 dark:via-purple-100 dark:to-pink-100 bg-clip-text text-transparent leading-tight"
                >
                  Welcome to
                  <br />
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    AI Agent
                  </span>
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="text-xl lg:text-2xl text-gray-200 dark:text-gray-300 font-light leading-relaxed"
                >
                  Empowering your business with intelligent AI solutions
                </motion.p>

                <motion.p
                  variants={itemVariants}
                  className="text-lg text-gray-300 dark:text-gray-400 leading-relaxed"
                >
                  Step into the future of AI—start your journey now!
                </motion.p>
              </div>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                {/* New User */}
                <Link to={createPageUrl("Register")}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="group w-full relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 text-white font-semibold px-8 py-6 text-lg shadow-2xl"
                    >
                      <UserPlus className="w-5 h-5 mr-2 transition-transform group-hover:scale-110" />
                      New User
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.div>
                </Link>

                {/* Already a Member */}
                <Link to={createPageUrl("Login")}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="group w-full bg-white/10 hover:bg-white/20 border-white/30 hover:border-white/50 text-white font-semibold px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300"
                  >
                    <LogIn className="w-5 h-5 mr-2 transition-transform group-hover:scale-110" />
                    Already a Member
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>

                {/* Continue Without Signing In */}
                <Link to={createPageUrl("Home")}>
                  <Button
                    size="lg"
                    variant="ghost"
                    className="group w-full bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300"
                  >
                    <Sparkles className="w-5 h-5 mr-2 text-yellow-300 transition-transform group-hover:scale-110" />
                    Continue without signing in
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>


              </motion.div>


              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-4 pt-8"
              >
                {[
                  { icon: Brain, label: 'Smart AI' },
                  { icon: Zap, label: 'Lightning Fast' },
                  { icon: Sparkles, label: 'Innovative' }
                ].map(({ icon: Icon, label }, index) => (
                  <Card
                    key={label}
                    className="p-4 bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300 group cursor-pointer"
                  >
                    <div className="text-center space-y-2">
                      <Icon className="w-8 h-8 mx-auto text-purple-400 group-hover:text-pink-400 transition-colors duration-300" />
                      <p className="text-sm font-medium text-gray-200 dark:text-gray-300">{label}</p>
                    </div>
                  </Card>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900/50 to-transparent dark:from-slate-950/50 pointer-events-none" />
    </div>
  );
};

export default function Landing() {
  return (
    <ThemeProvider>
      <LandingContent />
    </ThemeProvider>
  );
}
