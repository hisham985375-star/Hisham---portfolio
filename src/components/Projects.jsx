import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'EDEX Life School - Admission Portal',
    link: 'https://admission.edexlifeschool.com/',
    role: 'Full Stack Web Developer',
    description: 'Developed the official admission website for the institution featuring online student registrations, secure payment integration, and interactive student testimonials.',
    tags: ['React', 'Payment Integration', 'Education', 'Full Stack']
  },
  {
    title: 'Udaya Cycles',
    link: 'https://udaya-cycles.onrender.com/',
    role: 'Full Stack Web Developer',
    description: 'Designed and built an e-commerce cycle web platform for Udaya, featuring modern product catalog browsing, bicycle specifications, and an intuitive shopping experience.',
    tags: ['E-Commerce', 'React', 'Full Stack', 'Web Development']
  },
  {
    title: 'Edex Habit Tracker',
    link: 'https://edex-habit-tracker.vercel.app',
    role: 'Full Stack Developer',
    description: 'Developed an interactive habit tracking application demonstrating modern UI components, tracking metrics, and state management.',
    tags: ['React', 'Tailwind', 'State Management']
  },
  {
    title: 'Kerala Startup Carnival',
    link: 'https://keralastartupcarnival.com/',
    role: 'Technical Operations Coordinator',
    description: 'Coordinated technical operations for a two-day residential Startup Carnival organized for 300+ delegates. Managed screen backdrops, audio recording, media coordination, and real-time event challenges.',
    tags: ['Event Management', 'Leadership', 'Networking']
  },
  {
    title: 'Student-Led Mini Marathon Event',
    link: 'https://www.instagram.com/fitruncherpulassery/',
    role: 'Event Organizer',
    description: 'Planned and successfully executed a mini marathon for 150 participants. Managed participant registrations, coordinated on-ground operations, and invited external authorities entirely as a student-led initiative.',
    tags: ['Planning', 'Teamwork', 'Execution']
  },
  {
    title: 'TrueKart',
    link: 'https://truekart.lovable.app/',
    role: 'Co-Founder',
    description: 'Online E-commerce Business selling products through online platforms and handling daily store activities and management.',
    tags: ['E-commerce', 'Business Management', 'Sales']
  },
  {
    title: 'Startup Business Projects',
    role: 'Trainee',
    description: 'Worked on multiple real-world startup initiatives as part of the EDEX Life School Business Practical Program. Contributed to ideation, planning, execution, and problem-solving across operational areas.',
    tags: ['Entrepreneurship', 'AI Literacy', 'Leadership']
  }
];

export default function Projects() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }
  };

  return (
    <section id="projects" className="py-32 bg-[#1a1a1a] text-white relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Projects <span className="text-[#ff2a2a]">&</span> Roles
          </h2>
          <div className="w-24 h-1 bg-[#ff2a2a] mx-auto mb-8"></div>
          
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-6 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#ff2a2a] animate-pulse"></span>
            <p className="text-white/70 font-mono text-xs tracking-widest uppercase">
              Click the cards or links to visit live websites
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, i) => (
            <motion.div 
              key={i} 
              variants={item}
              className="bg-black border border-white/10 rounded-2xl p-8 hover:border-[#ff2a2a]/50 transition-colors duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-2xl font-bold uppercase tracking-wide hover:text-[#ff2a2a] transition-colors cursor-pointer block pr-4">
                      {project.title}
                    </a>
                  ) : (
                    <h3 className="text-2xl font-bold uppercase tracking-wide group-hover:text-[#ff2a2a] transition-colors pr-4">
                      {project.title}
                    </h3>
                  )}
                  <span className="text-4xl font-black text-white/10 group-hover:text-white/20 transition-colors">0{i + 1}</span>
                </div>
                <p className="text-[#ffcccc] font-mono text-sm tracking-widest uppercase mb-4">
                  {project.role}
                </p>
                <p className="text-white/60 leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-white/80">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center text-xs font-mono tracking-widest uppercase text-white/70 hover:text-[#ff2a2a] transition-colors pt-4 border-t border-white/5 w-full justify-between"
                  >
                    <span>Visit Live Site</span>
                    <span className="text-[#ff2a2a] group-hover:translate-x-1 transition-transform">↗</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
