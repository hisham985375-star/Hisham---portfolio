import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowDown } from 'react-icons/fa';

export default function Hero({ videoRef }) {
  const [isMuted, setIsMuted] = useState(false);
  const [showWorkModal, setShowWorkModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const handleVideoEnd = () => {
    if (videoRef.current) {
      setIsMuted(true);
      videoRef.current.play().catch(e => console.log("Replay failed:", e));
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 2.5, // Start after preloader and navbar
      }
    }
  };

  const fadeUpItem = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black flex items-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div> {/* Overlay */}
        <video 
          ref={videoRef}
          className="w-full h-full object-cover opacity-80"
          autoPlay
          muted={isMuted}
          playsInline
          onEnded={handleVideoEnd}
        >
          <source src="/hero_video.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container mx-auto px-6 md:px-12 z-20 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          <motion.h1 variants={fadeUpItem} className="text-4xl md:text-6xl font-light text-white mb-2">
            Hi, I'm a
          </motion.h1>
          <motion.h2 variants={fadeUpItem} className="text-5xl md:text-7xl lg:text-8xl font-black text-stroke uppercase tracking-tight mb-6">
            Full Stack<br/>Developer
          </motion.h2>
          
          <motion.p variants={fadeUpItem} className="text-white/80 max-w-lg mb-10 text-lg md:text-xl font-light leading-relaxed">
            I specialize in React.js, Node.js, and modern web applications. 
            Focused on crafting scalable, high-performance, and visually stunning digital experiences.
          </motion.p>
          
          <motion.div variants={fadeUpItem} className="flex flex-wrap gap-4">
            <button 
              onClick={() => setShowWorkModal(true)}
              className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition-transform duration-300"
            >
              View My Work
            </button>
            <button 
              onClick={() => setShowContactModal(true)}
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-semibold hover:bg-white/20 transition-colors duration-300"
            >
              Contact Me
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 to-white/60 mb-4"></div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <FaArrowDown className="text-white/60 text-sm" />
        </motion.div>
      </motion.div>

      {/* View Work Modal */}
      <AnimatePresence>
        {showWorkModal && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWorkModal(false)}
          >
            <motion.div 
              className="bg-[#111111] border border-white/10 p-6 md:p-10 rounded-[2rem] max-w-4xl w-full relative shadow-[0_0_50px_rgba(255,42,42,0.15)] max-h-[88vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowWorkModal(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors z-10"
                aria-label="Close modal"
              >
                ✕
              </button>
              
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-widest mb-2">Selected Works</h3>
              <p className="text-white/50 font-mono text-sm tracking-widest mb-8">CLICK TO VISIT LIVE SITES</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'EDEX Life School',
                    subtitle: 'Admission Portal & Fee Payment System',
                    url: 'https://admission.edexlifeschool.com/',
                    tag: 'Admission & Payments',
                    description: 'Admission website for an educational institution including student application workflows, online fee payment integration, and student video testimonials.'
                  },
                  {
                    title: 'Udaya Cycles',
                    subtitle: 'E-Commerce Cycle Website',
                    url: 'https://udaya-cycles.onrender.com/',
                    tag: 'E-Commerce Platform',
                    description: 'E-commerce cycle website created for Udaya, featuring modern bicycle catalog showcase, product specifications, and an intuitive shopping experience.'
                  },
                  {
                    title: 'Edex Habit Tracker',
                    subtitle: 'Productivity Web App',
                    url: 'https://edex-habit-tracker.vercel.app',
                    tag: 'Web Application',
                    description: 'Interactive habit tracking application demonstrating modern UI components, tracking metrics, and state management.'
                  },
                  {
                    title: 'Nazal Growth Circle',
                    subtitle: 'Digital Brand Experience',
                    url: 'https://nazalgrowthcircle.vercel.app/',
                    tag: 'Interactive Web',
                    description: 'Live website demonstrating modern UI/UX principles, engaging layout, and interactive digital design.'
                  },
                  {
                    title: 'TrueKart',
                    subtitle: 'Online Retail Store',
                    url: 'https://truekart.lovable.app/',
                    tag: 'E-Commerce Store',
                    description: 'Full-scale e-commerce platform showcasing product catalog management, cart flows, and sales operations.'
                  }
                ].map((work, idx) => (
                  <a 
                    key={work.title}
                    href={work.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="group block p-6 md:p-8 border border-white/10 rounded-2xl hover:border-[#ff2a2a] bg-black transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,42,42,0.2)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#ff2a2a]">
                          {work.tag}
                        </span>
                        <span className="text-xs font-mono text-white/30">0{idx + 1}</span>
                      </div>
                      <h4 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-[#ff2a2a] transition-colors">
                        {work.title}
                      </h4>
                      <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-3">
                        {work.subtitle}
                      </p>
                      <p className="text-white/60 text-sm font-sans leading-relaxed mb-6">
                        {work.description}
                      </p>
                    </div>
                    <div className="text-white text-xs uppercase tracking-widest font-bold flex items-center font-mono pt-4 border-t border-white/5">
                      Visit Live Site <span className="ml-2 text-[#ff2a2a] group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowContactModal(false)}
          >
            <motion.div 
              className="bg-[#111111] border border-white/10 p-8 md:p-12 rounded-[2rem] max-w-xl w-full relative shadow-[0_0_50px_rgba(255,42,42,0.15)]"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowContactModal(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              >
                ✕
              </button>
              
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-widest mb-2">Let's Connect</h3>
              <p className="text-white/50 font-mono text-sm tracking-widest mb-10">CHOOSE YOUR PLATFORM</p>
              
              <div className="flex flex-col space-y-4">
                
                <a href="https://wa.me/917907429853" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-6 border border-white/10 rounded-2xl hover:border-[#25D366] bg-black transition-all duration-300">
                  <div className="flex flex-col">
                    <h4 className="text-xl font-bold text-white group-hover:text-[#25D366] transition-colors">WhatsApp</h4>
                    <p className="text-white/40 text-sm font-mono">+91 7907429853</p>
                  </div>
                  <div className="text-white text-xl group-hover:translate-x-2 transition-transform">→</div>
                </a>

                <a href="https://www.linkedin.com/in/muhammad-hisham985?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-6 border border-white/10 rounded-2xl hover:border-[#0077b5] bg-black transition-all duration-300">
                  <div className="flex flex-col">
                    <h4 className="text-xl font-bold text-white group-hover:text-[#0077b5] transition-colors">LinkedIn</h4>
                    <p className="text-white/40 text-sm font-mono">Professional Network</p>
                  </div>
                  <div className="text-white text-xl group-hover:translate-x-2 transition-transform">→</div>
                </a>

                <a href="https://www.instagram.com/_.hisham_____?igsh=MTZ6azE3a3I2ZGd6dA==" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-6 border border-white/10 rounded-2xl hover:border-[#E1306C] bg-black transition-all duration-300">
                  <div className="flex flex-col">
                    <h4 className="text-xl font-bold text-white group-hover:text-[#E1306C] transition-colors">Instagram</h4>
                    <p className="text-white/40 text-sm font-mono">_.hisham_____</p>
                  </div>
                  <div className="text-white text-xl group-hover:translate-x-2 transition-transform">→</div>
                </a>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
