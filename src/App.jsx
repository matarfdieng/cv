import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, Download, ArrowRight, Code, Database, Server, Layout } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar Morphing
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'navbar-scrolled', targets: '.navbar' }
      });

      // Hero Animations
      gsap.from('.hero-element', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.2
      });

      // Sections Fade Up
      gsap.utils.toArray('.fade-up-section').forEach(section => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });

      // Timeline Cards Slide In
      gsap.utils.toArray('.timeline-card').forEach((card, i) => {
        const isLeft = i % 2 === 0;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          x: isLeft ? -50 : 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });

        // Dot pulse
        const dot = card.parentElement.querySelector('.timeline-dot');
        if (dot) {
          gsap.from(dot, {
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            scale: 0,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
          });
        }
      });

      // Skills Grid Animation
      gsap.utils.toArray('.skill-card').forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
          },
          scale: 0.9,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(1.5)'
        });
        
        // Number counter animation
        const counter = card.querySelector('.skill-percent');
        const target = parseInt(counter.getAttribute('data-target'), 10);
        
        ScrollTrigger.create({
          trigger: card,
          start: 'top 90%',
          onEnter: () => {
            gsap.to({ val: 0 }, {
              val: target,
              duration: 1.5,
              ease: 'power2.out',
              onUpdate: function() {
                counter.innerText = Math.floor(this.targets()[0].val) + '%';
              }
            });
            
            // Circle animation
            const circle = card.querySelector('.skill-circle-progress');
            const circumference = 2 * Math.PI * 36; // r=36
            const offset = circumference - (target / 100) * circumference;
            gsap.fromTo(circle, 
              { strokeDashoffset: circumference },
              { strokeDashoffset: offset, duration: 1.5, ease: 'power2.out' }
            );
          }
        });
      });

      // Contact Icons Stagger
      gsap.from('.contact-icon', {
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top 80%'
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="font-sans text-cream selection:bg-accent selection:text-primary">
      {/* CSS for specific dynamic bits */}
      <style>{`
        .navbar {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          background: transparent;
          border: 1px solid transparent;
        }
        .navbar-scrolled {
          background: rgba(15, 15, 19, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-[2rem] px-6 py-3 flex items-center gap-8 w-[90%] max-w-2xl justify-between">
        <a href="#top" className="text-xl font-serif font-bold text-cream tracking-wider interactive-link">MFD.</a>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-cream/70">
          <a href="#about" className="hover:text-accent transition-colors">À propos</a>
          <a href="#experience" className="hover:text-accent transition-colors">Expérience</a>
          <a href="#skills" className="hover:text-accent transition-colors">Compétences</a>
        </div>
        <a href="/cv.pdf" download className="btn-magnetic bg-accent text-primary px-5 py-2 text-sm rounded-[2rem] hover:bg-accent/90">
          CV <Download size={16} className="ml-2 inline" />
        </a>
      </nav>

      {/* HERO */}
      <section id="top" className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-20 px-6 text-center">
        {/* Background dark interior image with heavy gradient overlay */}
        <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat -z-10 mix-blend-luminosity opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary to-primary -z-10"></div>
        
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="hero-element mb-8 relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-slate border-2 border-accent/30 flex items-center justify-center overflow-hidden shadow-2xl">
              {/* Placeholder photo */}
              <span className="text-4xl font-serif text-accent/50 italic">MD</span>
            </div>
            {/* Online Indicator */}
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-4 border-primary animate-pulse"></div>
          </div>
          
          <h1 className="hero-element text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-cream mb-4 font-sans uppercase">
            Matar Fanta <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent/60">Dieng</span>
          </h1>
          
          <h2 className="hero-element text-2xl md:text-3xl font-serif italic text-accent mb-10">
            Ingénieur en Génie Logiciel & Développeur Full Stack
          </h2>
          
          <div className="hero-element flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base font-mono text-cream/60 mb-12">
            <span className="flex items-center gap-2"><Code size={16} className="text-accent" /> 4+ ans d'expérience</span>
            <span className="hidden md:inline">|</span>
            <span className="flex items-center gap-2"><Layout size={16} className="text-accent" /> Projets Full Stack</span>
            <span className="hidden md:inline">|</span>
            <span className="flex items-center gap-2"><Server size={16} className="text-accent" /> Dakar, SN</span>
          </div>
          
          <div className="hero-element flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#contact" className="btn-magnetic bg-accent text-primary px-8 py-4 text-lg">
              Me contacter
            </a>
            <a href="/cv.pdf" download className="btn-magnetic border border-accent/30 text-cream hover:bg-accent/10 px-8 py-4 text-lg">
              Télécharger CV
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding bg-slate relative">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-20 fade-up-section">
          <div className="md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-serif italic text-accent">À propos<br/>de moi.</h2>
          </div>
          {/* Vertical line divider on desktop */}
          <div className="hidden md:block w-[2px] bg-accent/20 rounded-full"></div>
          <div className="md:w-2/3">
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed font-sans">
              Ingénieur en Génie Logiciel diplômé (BAC+5), je suis spécialisé dans la conception et le développement d’applications web et mobiles performantes. Mon expérience couvre l’ensemble du cycle de développement logiciel, de l’analyse des besoins à la mise en production, avec une expertise particulière sur <span className="text-cream font-semibold">Django, Angular</span> et les bases de données relationnelles.
            </p>
            <br />
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed font-sans">
              Passionné par l’innovation numérique, je mets mes compétences au service de projets à fort impact dans les secteurs public et privé.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE - TIMELINE */}
      <section id="experience" className="section-padding bg-primary relative">
        <div className="max-w-5xl mx-auto fade-up-section mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-serif italic text-accent mb-4">Expérience</h2>
          <p className="text-cream/60 font-mono">Mon parcours professionnel</p>
        </div>
        
        <div className="max-w-5xl mx-auto relative">
          {/* Central Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-accent/20 -translate-x-1/2"></div>
          
          <div className="space-y-12 md:space-y-24">
            {/* Experience 1 */}
            <div className="relative flex flex-col md:flex-row justify-between items-center w-full">
              {/* Dot */}
              <div className="timeline-dot hidden md:block absolute left-1/2 top-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(212,168,67,0.5)] z-10"></div>
              
              <div className="timeline-card w-full md:w-[45%] md:mr-auto experience-card relative">
                <span className="font-mono text-accent text-sm mb-4 block">2024 – Présent</span>
                <h3 className="text-2xl font-bold text-cream mb-1">Développeur Full Stack & Co-Fondateur</h3>
                <h4 className="text-lg text-cream/60 mb-4">L'Influent</h4>
                <ul className="text-cream/80 space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Participation à la modélisation des projets.</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Conception et développement d’applications web.</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Définition des architectures techniques et accompagnement des projets digitaux.</li>
                </ul>
              </div>
              <div className="hidden md:block w-[45%]"></div>
            </div>

            {/* Experience 2 */}
            <div className="relative flex flex-col md:flex-row justify-between items-center w-full">
              {/* Dot */}
              <div className="timeline-dot hidden md:block absolute left-1/2 top-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(212,168,67,0.5)] z-10"></div>
              
              <div className="hidden md:block w-[45%]"></div>
              <div className="timeline-card w-full md:w-[45%] md:ml-auto experience-card relative mt-8 md:mt-0">
                <span className="font-mono text-accent text-sm mb-4 block">2022 – Présent</span>
                <h3 className="text-2xl font-bold text-cream mb-1">Développeur Full Stack (Prestataire)</h3>
                <h4 className="text-lg text-cream/60 mb-4">CIFRECOM</h4>
                <ul className="text-cream/80 space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Conception, développement et maintenance d’applications web.</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Développement Front-End et Back-End.</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Collaboration avec les équipes métiers pour répondre aux besoins clients.</li>
                </ul>
              </div>
            </div>

            {/* Experience 3 */}
            <div className="relative flex flex-col md:flex-row justify-between items-center w-full">
              {/* Dot */}
              <div className="timeline-dot hidden md:block absolute left-1/2 top-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(212,168,67,0.5)] z-10"></div>
              
              <div className="timeline-card w-full md:w-[45%] md:mr-auto experience-card relative mt-8 md:mt-0">
                <span className="font-mono text-accent text-sm mb-4 block">2021 – 2022</span>
                <h3 className="text-2xl font-bold text-cream mb-1">Développeur Front-End & Designer (Stagiaire)</h3>
                <h4 className="text-lg text-cream/60 mb-4">Codeltic Dakar</h4>
                <ul className="text-cream/80 space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Participation à la modélisation des projets.</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Développement d’interfaces web modernes et responsives.</li>
                  <li className="flex items-start gap-2"><span className="text-accent mt-1">▹</span> Contribution à la conception graphique des applications.</li>
                </ul>
              </div>
              <div className="hidden md:block w-[45%]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS - DASHBOARD (Grille de Maîtrise) */}
      <section id="skills" className="section-padding bg-slate relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 fade-up-section">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif italic text-accent mb-4">Compétences</h2>
              <p className="text-cream/60 font-mono">Expertise technique</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Skill 1 */}
            <div className="skill-card bg-primary rounded-[2rem] p-8 border border-white/5 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle className="skill-circle-progress" cx="40" cy="40" r="36" fill="none" stroke="#D4A843" strokeWidth="6" strokeLinecap="round" strokeDasharray="226.2" strokeDashoffset="226.2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="skill-percent font-mono text-2xl font-bold text-cream" data-target="95">0%</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Dev Full Stack</h3>
              <p className="text-sm text-cream/60">Django, Angular, Symfony, Spring Boot, ASP.NET</p>
            </div>

            {/* Skill 2 */}
            <div className="skill-card bg-primary rounded-[2rem] p-8 border border-white/5 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle className="skill-circle-progress" cx="40" cy="40" r="36" fill="none" stroke="#D4A843" strokeWidth="6" strokeLinecap="round" strokeDasharray="226.2" strokeDashoffset="226.2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="skill-percent font-mono text-2xl font-bold text-cream" data-target="90">0%</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Architecture & Conception</h3>
              <p className="text-sm text-cream/60">UML, MERISE, Design Patterns</p>
            </div>

            {/* Skill 3 */}
            <div className="skill-card bg-primary rounded-[2rem] p-8 border border-white/5 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle className="skill-circle-progress" cx="40" cy="40" r="36" fill="none" stroke="#D4A843" strokeWidth="6" strokeLinecap="round" strokeDasharray="226.2" strokeDashoffset="226.2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="skill-percent font-mono text-2xl font-bold text-cream" data-target="85">0%</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Bases de Données</h3>
              <p className="text-sm text-cream/60">MySQL, SQL Server, SQLite, Optimisation</p>
            </div>

            {/* Skill 4 */}
            <div className="skill-card bg-primary rounded-[2rem] p-8 border border-white/5 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle className="skill-circle-progress" cx="40" cy="40" r="36" fill="none" stroke="#D4A843" strokeWidth="6" strokeLinecap="round" strokeDasharray="226.2" strokeDashoffset="226.2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="skill-percent font-mono text-2xl font-bold text-cream" data-target="80">0%</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">DevOps & Cloud</h3>
              <p className="text-sm text-cream/60">Déploiement, Admin Linux, Cloud Computing</p>
            </div>

            {/* Skill 5 */}
            <div className="skill-card bg-primary rounded-[2rem] p-8 border border-white/5 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle className="skill-circle-progress" cx="40" cy="40" r="36" fill="none" stroke="#D4A843" strokeWidth="6" strokeLinecap="round" strokeDasharray="226.2" strokeDashoffset="226.2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="skill-percent font-mono text-2xl font-bold text-cream" data-target="90">0%</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Gestion de Projet</h3>
              <p className="text-sm text-cream/60">Agile, Scrum, GitHub, GitLab</p>
            </div>
            
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section-padding bg-primary relative">
        <div className="max-w-4xl mx-auto fade-up-section text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif italic text-accent mb-4">Formation</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="fade-up-section bg-slate rounded-[2rem] p-8 flex flex-col md:flex-row md:items-center justify-between border border-white/5 hover:border-accent/30 transition-colors duration-300">
            <div>
              <h3 className="text-2xl font-bold text-cream">Diplôme d'Ingénieur en Génie Logiciel (BAC+5)</h3>
              <p className="text-cream/60 mt-2">École Supérieure Polytechnique de Dakar / Université Cheikh Anta Diop</p>
            </div>
            <div className="mt-4 md:mt-0 font-mono text-accent bg-accent/10 px-4 py-2 rounded-full text-sm shrink-0">
              Obtenu avec mention
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding bg-slate relative">
        <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-serif italic text-accent mb-8">Travaillons ensemble.</h2>
          <p className="text-xl text-cream/80 mb-12 max-w-2xl mx-auto">
            Prêt à transformer vos idées en solutions logicielles performantes. Discutons de votre prochain projet.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16 contact-section">
            <a href="mailto:contact@matardieng.com" className="contact-icon interactive-link w-16 h-16 rounded-full bg-primary border border-white/10 flex items-center justify-center hover:border-accent text-cream hover:text-accent transition-all shadow-lg">
              <Mail size={24} />
            </a>
            <a href="tel:+221000000000" className="contact-icon interactive-link w-16 h-16 rounded-full bg-primary border border-white/10 flex items-center justify-center hover:border-accent text-cream hover:text-accent transition-all shadow-lg">
              <Phone size={24} />
            </a>
            <a href="#" className="contact-icon interactive-link w-16 h-16 rounded-full bg-primary border border-white/10 flex items-center justify-center hover:border-accent text-cream hover:text-accent transition-all shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" className="contact-icon interactive-link w-16 h-16 rounded-full bg-primary border border-white/10 flex items-center justify-center hover:border-accent text-cream hover:text-accent transition-all shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            </a>
          </div>
          
          <a href="mailto:contact@matardieng.com" className="btn-magnetic bg-accent text-primary px-10 py-5 text-xl inline-flex gap-3">
            Envoyer un message <ArrowRight />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary pt-20 pb-10 px-6 rounded-t-[4rem] border-t border-white/5 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif text-cream mb-2">Matar Fanta Dieng</h3>
            <p className="text-cream/50 text-sm">Fait avec le vibe coding © {new Date().getFullYear()}</p>
          </div>
          <div className="flex items-center gap-3 bg-slate px-4 py-2 rounded-full border border-white/5">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
            <span className="font-mono text-sm text-cream/70">En ligne et disponible</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
