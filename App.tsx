
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Database, 
  ShieldCheck, 
  Cpu, 
  MessageSquare, 
  Phone, 
  Mail, 
  Linkedin,
  Trophy,
  ArrowRight,
  Code2,
  ClipboardCheck
} from 'lucide-react';
import { COACHING_EXP, PLAYING_EXP, EDUCATION, SERVICES, REFERENCES } from './constants';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl heading-font">RT</div>
          <span className="hidden sm:block heading-font tracking-wider text-xl">Rob Tomlin</span>
        </div>
        
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#philosophy" className="text-sm font-medium hover:text-blue-500 transition-colors">Philosophy</a>
          <a href="#coaching" className="text-sm font-medium hover:text-blue-500 transition-colors">Coaching</a>
          <a href="#digital" className="text-sm font-medium hover:text-blue-500 transition-colors">AI Services</a>
          <a href="#playing" className="text-sm font-medium hover:text-blue-500 transition-colors">Pedigree</a>
          <a href="#contact" className="px-5 py-2 bg-blue-600 rounded-full text-sm font-bold hover:bg-blue-700 transition-colors">Contact</a>
        </nav>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass py-6 flex flex-col items-center gap-6 border-t border-white/10">
          <a href="#philosophy" onClick={() => setIsMenuOpen(false)}>Philosophy</a>
          <a href="#coaching" onClick={() => setIsMenuOpen(false)}>Coaching</a>
          <a href="#digital" onClick={() => setIsMenuOpen(false)}>AI Services</a>
          <a href="#playing" onClick={() => setIsMenuOpen(false)}>Pedigree</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="px-8 py-3 bg-blue-600 rounded-full">Contact</a>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
    {/* Background Decorations */}
    <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-xs font-bold text-blue-400 uppercase tracking-widest">
            <Cpu className="w-3 h-3" /> NCAA D1 Coach & AI Specialist
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight heading-font">
            Bridging <span className="text-gradient">Tactical</span> Excellence with <span className="text-blue-500">AI Efficiency.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed">
            The Hybrid Coach. Fusing the elite standards of English football with 
            the cutting-edge future of US Collegiate data analytics and organizational leadership.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#contact" className="px-8 py-4 bg-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all transform hover:-translate-y-1">
              Hire as Coach <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#digital" className="px-8 py-4 glass rounded-xl font-bold flex items-center justify-center gap-2 border border-white/10 hover:bg-white/5 transition-all">
              Automate My Front Office
            </a>
          </div>
        </div>
        
        <div className="lg:col-span-7 relative group">
          <div className="absolute inset-0 accent-gradient opacity-20 blur-3xl group-hover:opacity-30 transition-opacity" />
          <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-video glass transform group-hover:scale-[1.02] transition-transform duration-500">
            <img 
              src="https://images.squarespace-cdn.com/content/v1/53066f91e4b01e403f0b240a/1438902882524-K2J0G72YTVQG2Y607P5N/image-asset.jpeg" 
              alt="Estadio BBVA Monterrey with Cerro de la Silla Backdrop" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-1">Current Base</p>
                  <h3 className="text-2xl font-bold heading-font">Florida Atlantic University</h3>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-yellow-500 heading-font">NCAA D1</div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Athletic Excellence</p>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative tag */}
          <div className="absolute -bottom-4 -right-4 glass px-6 py-3 rounded-xl border border-white/10 hidden md:block">
            <p className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-500" /> Tactical Innovation
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Philosophy = () => (
  <section id="philosophy" className="py-24 bg-zinc-950/50">
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold heading-font">The Hybrid Philosophy</h2>
        <div className="h-1 w-24 bg-blue-600 mx-auto rounded-full" />
        <p className="text-gray-400">Winning in the modern era requires a triad of expertise: Technical tactical mastery, data-driven decision making, and elite organizational culture.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "Data-First Analytics", icon: <Database />, desc: "Leveraging a Master’s in Data Analytics to turn complex scouting reports into actionable recruitment strategies.", color: "text-blue-500" },
          { title: "Organizational Grit", icon: <ShieldCheck />, desc: "Applying Master's level Organizational Behavior theory to manage locker room dynamics and coach-athlete relationships.", color: "text-yellow-500" },
          { title: "English Tradition", icon: <Trophy />, desc: "Rooted in the Oxford United youth system and FA coaching licenses, bringing old-school grit to modern US collegiate sports.", color: "text-blue-500" }
        ].map((item, i) => (
          <div key={i} className="p-8 rounded-2xl glass border border-white/5 hover:border-blue-500/50 transition-all group">
            <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
              {React.cloneElement(item.icon as React.ReactElement, { className: "w-8 h-8" })}
            </div>
            <h3 className="text-2xl font-bold mb-4 heading-font">{item.title}</h3>
            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CoachingTimeline = () => (
  <section id="coaching" className="py-24">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold heading-font">Coaching Portfolio</h2>
          <p className="text-gray-400 mt-2 italic">Elite development across the NCAA landscape.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 glass rounded-lg flex items-center gap-2 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider">NCAA D1</span>
          </div>
          <div className="px-4 py-2 glass rounded-lg flex items-center gap-2 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-xs font-bold uppercase tracking-wider">NCAA D2</span>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        {COACHING_EXP.map((exp, i) => (
          <div key={i} className="group relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600/20 group-hover:bg-blue-600 transition-colors hidden md:block" />
            <div className="md:pl-12 grid md:grid-cols-4 gap-8">
              <div className="col-span-1">
                <span className="text-blue-500 font-bold heading-font tracking-widest">{exp.period}</span>
                <h4 className="text-xl font-bold mt-2">{exp.organization}</h4>
              </div>
              <div className="col-span-3 glass p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
                <h3 className="text-3xl font-bold mb-6 heading-font text-gradient">{exp.role}</h3>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {exp.description.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-400">
                      <ChevronRight className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const DigitalSuite = () => (
  <section id="digital" className="py-24 bg-gradient-to-b from-transparent to-blue-950/20">
    <div className="container mx-auto px-6">
      <div className="glass p-12 rounded-[2rem] border border-blue-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Cpu className="w-48 h-48" />
        </div>
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6 leading-tight">
              The Digital Assistant <span className="text-blue-500">Suite</span>
            </h2>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              Modern coaching staff shouldn't spend 20 hours a week on spreadsheets. 
              I design custom automation workflows that allow coaches to focus on the game, 
              not the busywork.
            </p>
            <div className="space-y-6">
              {SERVICES.map((s, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="shrink-0 w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300">
                    {s.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 heading-font">{s.title}</h4>
                    <p className="text-gray-400 text-sm">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass p-8 rounded-3xl border border-white/10 aspect-square flex flex-col justify-center items-center text-center space-y-8">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full" />
              <Code2 className="w-24 h-24 text-blue-500 relative z-10" />
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-bold heading-font">Scale Your Front Office</h3>
              <p className="text-gray-400">Custom solutions for NCAA Recruiting, Scheduling, and Performance Tracking.</p>
              <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PlayingPedigree = () => (
  <section id="playing" className="py-24 overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold heading-font mb-4">Playing Pedigree</h2>
        <p className="text-gray-400">From the professional youth system in England to the top of the US collegiate game.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PLAYING_EXP.map((exp, i) => (
          <div key={i} className="group relative overflow-hidden rounded-2xl glass border border-white/5 aspect-square p-8 hover:border-blue-500/50 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-150 transition-all duration-700">
              <Trophy className="w-32 h-32" />
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-blue-500 font-black">{exp.period}</span>
                <h4 className="text-xl font-bold mt-2 leading-tight">{exp.organization}</h4>
                <p className="text-sm text-gray-400 mt-2 font-medium">{exp.role}</p>
              </div>
              <ul className="text-xs text-gray-500 space-y-1">
                {exp.description.map((d, j) => <li key={j}>• {d}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Credentials = () => (
  <section className="py-24 glass border-y border-white/5">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
      <div>
        <h3 className="text-3xl font-bold heading-font mb-8 flex items-center gap-3">
          <ClipboardCheck className="text-blue-500" /> Academic Foundation
        </h3>
        <div className="space-y-6">
          {EDUCATION.map((edu, i) => (
            <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <h4 className="text-xl font-bold heading-font text-gradient">{edu.degree}</h4>
              <p className="text-gray-400">{edu.school} • <span className="text-xs uppercase tracking-wider">{edu.period}</span></p>
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-3xl font-bold heading-font mb-8 flex items-center gap-3">
          <Trophy className="text-yellow-500" /> Coaching Badges
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "FA Wales C License", date: "April 2023", icon: "🏴󠁧󠁢󠁷󠁬󠁳󠁿" },
            { label: "English FA Level 2", date: "May 2015", icon: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
            { label: "English FA Level 1", date: "May 2014", icon: "⚽" },
            { label: "Data Analytics Cert", date: "Ongoing", icon: "📊" }
          ].map((badge, i) => (
            <div key={i} className="p-6 rounded-xl glass border border-white/5 text-center flex flex-col items-center gap-3 group">
              <span className="text-4xl group-hover:scale-110 transition-transform">{badge.icon}</span>
              <div className="space-y-1">
                <h5 className="font-bold text-sm uppercase tracking-wider">{badge.label}</h5>
                <p className="text-[10px] text-gray-500 font-bold">{badge.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="pt-24 pb-12 bg-black border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-3 gap-16 mb-20">
        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-2xl heading-font">RT</div>
            <span className="heading-font tracking-wider text-2xl">Rob Tomlin</span>
          </div>
          <p className="text-gray-400">
            Available for collegiate coaching positions and custom AI/Data consulting for sports organizations. 
            Let's build the future of the game together.
          </p>
          <div className="flex gap-4">
            <a href="https://linkedin.com" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:robtomlin.coaching@gmail.com" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Mail className="w-5 h-5" /></a>
            <a href="tel:+13047415338" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><Phone className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-bold heading-font mb-8">Professional Network</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {REFERENCES.map((ref, i) => (
              <div key={i} className="p-6 rounded-xl glass border border-white/5 hover:border-white/10 transition-all">
                <h5 className="font-bold text-lg mb-1">{ref.name}</h5>
                <p className="text-xs text-blue-500 font-bold uppercase tracking-widest mb-4">{ref.title}</p>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Phone className="w-4 h-4" /> {ref.phone}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:row justify-between items-center pt-12 border-t border-white/5 gap-6">
        <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.2em]">© 2025 Rob Tomlin • The Hybrid Coach</p>
        <div className="flex gap-8 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Collegiate Compliance</a>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="selection:bg-blue-500/30">
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <CoachingTimeline />
        <DigitalSuite />
        <PlayingPedigree />
        <Credentials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
