'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [clickCount, setClickCount] = useState(0);
  const [isWorkSectionOpen, setIsWorkSectionOpen] = useState(false);
  
  const handleTitleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount === 5) {
      // Show easter egg after 5 clicks
      const colors = ['#FF5733', '#33FF57', '#3357FF', '#F3FF33', '#FF33F3'];
      
      // Create a fun animation
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const emoji = document.createElement('div');
          emoji.innerHTML = ['🍞', '🧀', '🥬', '🍅', '🥓', '🥪'][Math.floor(Math.random() * 6)];
          emoji.style.position = 'fixed';
          emoji.style.fontSize = '24px';
          emoji.style.left = `${Math.random() * 100}%`;
          emoji.style.top = `-50px`;
          emoji.style.zIndex = '9999';
          emoji.style.transform = 'rotate(0deg)';
          emoji.style.transition = 'top 3s ease-in, transform 3s linear';
          document.body.appendChild(emoji);
          
          // Animate falling
          setTimeout(() => {
            emoji.style.top = '100vh';
            emoji.style.transform = `rotate(${Math.random() * 360}deg)`;
          }, 100);
          
          // Remove after animation
          setTimeout(() => {
            document.body.removeChild(emoji);
          }, 3100);
        }, i * 200);
      }
      
      // Reset counter
      setClickCount(0);
    }
  };

  const toggleWorkSection = () => {
    setIsWorkSectionOpen(!isWorkSectionOpen);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-6 md:py-12">
      <motion.header 
        className="mb-12 md:mb-16"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 
          className="text-xl sm:text-2xl font-normal mb-2 lowercase cursor-pointer hover:text-orange-600 transition-colors" 
          onClick={handleTitleClick}
          title={clickCount === 4 ? "one more click!" : ""}
        >
          Your Name
        </h1>
        <p className="text-neutral-500 mb-6 md:mb-8 lowercase text-sm sm:text-base">
          Your Title @ <a href="https://yourcompany.com" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">Your Company</a>
        </p>
        
        <div className="flex flex-wrap gap-3 mb-8 md:mb-12">
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" 
             className="group overflow-hidden rounded-full bg-orange-600/5 hover:bg-orange-600 text-orange-600 hover:text-white transition-all duration-500 ease-in-out text-sm lowercase px-3 py-1.5">
            <div className="flex items-center">
              <span className="inline-block">linkedin</span>
              <span className="inline-flex items-center overflow-hidden max-w-0 group-hover:max-w-[200px] transition-all duration-500 ease-in-out">
                <span className="pl-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 border-l border-white/20 ml-1">let's connect</span>
              </span>
            </div>
          </a>
          
          <a href="mailto:your@email.com" 
             className="group overflow-hidden rounded-full bg-orange-600/5 hover:bg-orange-600 text-orange-600 hover:text-white transition-all duration-500 ease-in-out text-sm lowercase px-3 py-1.5">
            <div className="flex items-center">
              <span className="inline-block">email</span>
              <span className="inline-flex items-center overflow-hidden max-w-0 group-hover:max-w-[240px] transition-all duration-500 ease-in-out">
                <span className="pl-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 border-l border-white/20 ml-1">email me (hope it's something nice)</span>
              </span>
            </div>
          </a>
          
          <a href="https://cal.com/yourusername" target="_blank" rel="noopener noreferrer" 
             className="group overflow-hidden rounded-full bg-orange-600/5 hover:bg-orange-600 text-orange-600 hover:text-white transition-all duration-500 ease-in-out text-sm lowercase px-3 py-1.5">
            <div className="flex items-center">
              <span className="inline-block">calendar</span>
              <span className="inline-flex items-center overflow-hidden max-w-0 group-hover:max-w-[220px] transition-all duration-500 ease-in-out">
                <span className="pl-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 border-l border-white/20 ml-1">let's schedule a meeting</span>
              </span>
            </div>
          </a>
        </div>
      </motion.header>

      <div className="space-y-16">
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <button 
            onClick={toggleWorkSection}
            className="flex items-center w-full mb-4 focus:outline-none group"
          >
            <h2 className="text-orange-600 uppercase text-xs tracking-widest font-medium flex items-center">
              what i'm working on
              <span className="ml-2 text-[10px] opacity-60 hover:opacity-100 transition-opacity normal-case font-normal text-neutral-500">(click to view)</span>
            </h2>
            <div className="ml-4 flex-grow h-px bg-neutral-200"></div>
            <div className="ml-2 w-5 h-5 flex items-center justify-center text-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isWorkSectionOpen ? 'rotate-180' : 'rotate-0'}`}>
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
          </button>
          
          <AnimatePresence>
            {isWorkSectionOpen && (
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-8"
                initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                transition={{ duration: 0.4 }}
              >
                <motion.a
                  href="https://yourproject.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-l-2 border-l-blue-500 p-5 rounded-sm bg-blue-50/50 hover:bg-blue-100/50 transition-colors"
                  variants={item}
                  initial="hidden"
                  animate="show"
                >
                  <div className="text-orange-600 font-semibold text-base mb-2 lowercase">Your Project</div>
                  <p className="text-sm text-neutral-700 mb-3">A brief description of your current project. What you're building and why it matters.</p>
                  <div className="inline-flex items-center gap-1.5 bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span>Live</span>
                  </div>
                </motion.a>
                
                <motion.div
                  className="block border-l-2 border-l-purple-500 p-5 rounded-sm bg-purple-50/50"
                  variants={item}
                  initial="hidden"
                  animate="show"
                >
                  <div className="text-orange-600 font-semibold text-base mb-2 lowercase">Another Project</div>
                  <p className="text-sm text-neutral-700 mb-3">Another exciting project you're working on. Keep it brief but engaging.</p>
                  <div className="inline-flex items-center gap-1.5 bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                    <span>In Progress</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-orange-600 uppercase text-xs tracking-widest mb-8 font-medium">services</h2>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.a 
              href="https://yourproject1.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex flex-row items-start gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-50">
                  <img 
                    src="/next.svg" 
                    alt="Web Development Icon" 
                    className="w-full h-full object-cover"
                    width={56}
                    height={56}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="text-orange-600 font-semibold text-base lowercase">Web Development</div>
                    <div className="bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                      Service
                    </div>
                    <div className="bg-orange-600 text-white text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                      Available
                    </div>
                  </div>
                  <p className="text-neutral-700 font-medium text-sm lowercase">modern web applications</p>
                  <p className="text-neutral-500 text-xs mt-2 lowercase line-clamp-2">
                    Full-stack web development with React, Next.js, and modern technologies. Custom solutions for your business needs.
                  </p>
                </div>
              </div>
            </motion.a>

            <motion.a 
              href="https://yourproject2.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex flex-row items-start gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-50">
                  <img 
                    src="/vercel.svg" 
                    alt="Mobile Development Icon" 
                    className="w-full h-full object-cover"
                    width={56}
                    height={56}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="text-orange-600 font-semibold text-base lowercase">Mobile Development</div>
                    <div className="bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                      Service
                    </div>
                  </div>
                  <p className="text-neutral-700 font-medium text-sm lowercase">ios & android apps</p>
                  <p className="text-neutral-500 text-xs mt-2 lowercase line-clamp-2">
                    Native and cross-platform mobile app development. From concept to App Store deployment.
                  </p>
                </div>
              </div>
            </motion.a>
            
            <motion.a 
              href="https://yourproject3.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex flex-row items-start gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-50">
                  <img 
                    src="/file.svg" 
                    alt="UI/UX Design Icon" 
                    className="w-full h-full object-cover"
                    width={56}
                    height={56}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="text-orange-600 font-semibold text-base lowercase">UI/UX Design</div>
                    <div className="bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                      Service
                    </div>
                  </div>
                  <p className="text-neutral-700 font-medium text-sm lowercase">user experience design</p>
                  <p className="text-neutral-500 text-xs mt-2 lowercase line-clamp-2">
                    User interface design, user experience optimization, and interactive prototyping for web and mobile.
                  </p>
                </div>
              </div>
            </motion.a>

            <motion.a 
              href="https://yourproject4.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex flex-row items-start gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-50">
                  <img 
                    src="/globe.svg" 
                    alt="Consulting Icon" 
                    className="w-full h-full object-cover"
                    width={56}
                    height={56}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="text-orange-600 font-semibold text-base lowercase">Consulting</div>
                    <div className="bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                      Service
                    </div>
                  </div>
                  <p className="text-neutral-700 font-medium text-sm lowercase">technical consulting</p>
                  <p className="text-neutral-500 text-xs mt-2 lowercase line-clamp-2">
                    Strategic technology consulting, architecture design, and technical leadership for your projects.
                  </p>
                </div>
              </div>
            </motion.a>

            <motion.a 
              href="https://yourproject5.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex flex-row items-start gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-50">
                  <img 
                    src="/window.svg" 
                    alt="Project 5 Icon" 
                    className="w-full h-full object-cover"
                    width={56}
                    height={56}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="text-orange-600 font-semibold text-base lowercase">Project Five</div>
                    <div className="bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                      Game
                    </div>
                  </div>
                  <p className="text-neutral-700 font-medium text-sm lowercase">fifth project description</p>
                  <p className="text-neutral-500 text-xs mt-2 lowercase line-clamp-2">
                    A game or interactive project to show your creative side.
                  </p>
                </div>
              </div>
            </motion.a>


          </motion.div>
        </motion.section>

        {/* Logo Slider Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="py-12 border-t border-neutral-100"
        >
          <h2 className="text-orange-600 uppercase text-xs tracking-widest mb-8 font-medium">trusted by</h2>
          
          <div className="relative overflow-hidden">
            <motion.div 
              className="flex items-center gap-12 whitespace-nowrap"
              animate={{ x: [0, -1920] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {/* First set of logos */}
              <div className="flex items-center gap-12 flex-shrink-0">
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company One</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Two</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Three</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Four</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Five</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Six</span>
                </div>
              </div>
              
              {/* Duplicate set for seamless loop */}
              <div className="flex items-center gap-12 flex-shrink-0">
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company One</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Two</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Three</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Four</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Five</span>
                </div>
                <div className="w-32 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm font-medium">Company Six</span>
                </div>
              </div>
            </motion.div>
            
            {/* Fade edges */}
            <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent pointer-events-none z-10"></div>
            <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-orange-600 uppercase text-xs tracking-widest mb-8 font-medium">projects</h2>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.a 
              href="https://yourwebsite.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group block border-2 border-orange-600/30 p-5 rounded-sm hover:bg-orange-600/5 transition-all relative overflow-hidden"
              variants={item}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="text-orange-600 font-semibold text-base lowercase">yourwebsite.com</div>
                <div className="bg-orange-600 text-white text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium ml-2">
                  Main
                </div>
              </div>
              <p className="text-neutral-700 font-medium text-sm mb-2 lowercase">main domain for all your projects</p>
              <p className="text-neutral-500 text-xs lowercase">check out your git and projects</p>
            </motion.a>

            <motion.a 
              href="https://yourproject6.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="text-orange-600 font-semibold text-base lowercase">Project Six</div>
                <div className="bg-neutral-100 text-neutral-600 text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium ml-2">
                  New
                </div>
              </div>
              <p className="text-neutral-700 font-medium text-sm mb-2 lowercase">another project description</p>
              <p className="text-neutral-500 text-xs lowercase">description of your sixth project</p>
            </motion.a>

            <motion.a 
              href="https://github.com/yourusername/yourrepo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block border border-neutral-200 p-5 rounded-sm hover:border-orange-600 hover:shadow-sm transition-all"
              variants={item}
              whileHover={{ scale: 1.01 }}
            >
              <div className="text-orange-600 font-semibold text-base mb-3 lowercase">Open Source</div>
              <p className="text-neutral-700 font-medium text-sm mb-2 lowercase">open source project</p>
              <p className="text-neutral-500 text-xs lowercase">your open source contribution</p>
            </motion.a>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}
