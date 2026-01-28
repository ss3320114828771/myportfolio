import React from 'react';
import Image from 'next/image';

// --- Types ---
interface NavLink {
  name: string;
  href: string;
}

const navLinks: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-sky-500 selection:text-white">
      
      {/* --- Navigation --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-sky-600">PORTFOLIO.</span>
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium hover:text-sky-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-sky-500/20">
            Hire Me
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-12 space-y-32">
        
        {/* --- Hero / Home Section --- */}
        <section id="home" className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
          <div className="relative group mb-8">
            <div className="absolute -inset-1 bg-linear-to-r from-sky-500 to-indigo-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative flex -space-x-6">
              
              {/* Profile Image 1 - Sajid Primary */}
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white dark:border-slate-800 overflow-hidden shadow-2xl z-10 relative">
                <Image 
                  src="/sajid.jpeg" 
                  alt="Sajid Profile" 
                  fill
                  className="object-cover"
                  priority // Added priority for faster loading
                />
              </div>

              {/* Profile Image 2 - Sajid Secondary (Overlapping) */}
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white dark:border-slate-800 overflow-hidden shadow-2xl mt-8 relative">
                <Image 
                  src="/sajid.jpeg" 
                  alt="Sajid Profile Overlay" 
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Building Digital <span className="text-sky-500">Experiences.</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            I am Sajid, a Full Stack Engineer specializing in high-performance web applications using React, Next.js, and modern CSS frameworks.
          </p>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="max-w-5xl mx-auto px-6">
          <figure className="md:flex bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
            <div className="relative w-full h-64 md:w-64 md:h-auto">
                <Image 
                className="object-cover" 
                src="/sajid.jpeg" 
                alt="About Sajid" 
                fill
                />
            </div>
            <div className="p-8 md:p-12 text-center md:text-left space-y-6">
              <div className="inline-block px-3 py-1 text-xs font-bold tracking-wider uppercase bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400 rounded-md">
                About Me
              </div>
              <blockquote>
                <p className="text-xl md:text-2xl font-medium leading-relaxed italic">
                  &ldquo;I believe that clean code is just as important as beautiful design. My goal is to bridge the gap between complex logic and seamless user interfaces.&rdquo;
                </p>
              </blockquote>
              <figcaption className="font-medium">
                <div className="text-sky-600 dark:text-sky-400 text-lg">
                  Sajid • Professional Developer
                </div>
                <div className="text-slate-500 dark:text-slate-500 uppercase text-xs tracking-widest mt-1">
                  Available for Projects • 2026
                </div>
              </figcaption>
            </div>
          </figure>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="max-w-4xl mx-auto px-6 text-center pb-20">
          <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
          <div className="bg-sky-600 rounded-3xl p-10 text-white shadow-2xl shadow-sky-500/20">
            <h3 className="text-2xl font-semibold mb-4">Let&apos;s work together</h3>
            <p className="mb-8 opacity-90">Have a project in mind? I&apos;m currently accepting new freelance clients.</p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a href="mailto:hello@example.com" className="bg-white text-sky-600 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                Email Me
              </a>
              <button className="bg-sky-800/50 backdrop-blur-sm border border-sky-400/30 px-8 py-3 rounded-xl font-bold hover:bg-sky-800/70 transition-colors">
                View Resume
              </button>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-10 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
        © 2026 Sajid Portfolio. Built with Next.js and Tailwind.
      </footer>
    </div>
  );
}