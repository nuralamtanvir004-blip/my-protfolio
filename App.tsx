import { useEffect, useRef, useState } from 'react';

// Matrix Rain Component
const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]|/\\!@#$%^&*0123456789';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.95 ? '#ffffff' : '#00ff41';
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="matrix-canvas" />;
};

// Terminal Typing Component
const TerminalTyping = ({ lines }: { lines: string[] }) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= lines.length) return;
    if (currentChar < lines[currentLine].length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLine] = (newLines[currentLine] || '') + lines[currentLine][currentChar];
          return newLines;
        });
        setCurrentChar(c => c + 1);
      }, 40);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, lines]);

  return (
    <div className="space-y-1">
      {displayedLines.map((line, i) => (
        <div key={i} className="flex items-start gap-2">
          <span style={{ color: '#00ffff' }}>{'>'}</span>
          <span style={{ color: '#00ff41', fontFamily: 'Share Tech Mono, monospace' }}>{line}</span>
        </div>
      ))}
      {currentLine < lines.length && (
        <div className="flex items-start gap-2">
          <span style={{ color: '#00ffff' }}>{'>'}</span>
          <span style={{ color: '#00ff41', fontFamily: 'Share Tech Mono, monospace' }}>
            {displayedLines[currentLine] || ''}
            <span className="cursor-blink" />
          </span>
        </div>
      )}
    </div>
  );
};

// Skill Bar Component
const SkillBar = ({ skill, level, delay }: { skill: string; level: number; delay: number }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span style={{ color: '#00ff41', fontFamily: 'Share Tech Mono, monospace', fontSize: '13px' }}>{skill}</span>
        <span style={{ color: '#00ffff', fontFamily: 'Share Tech Mono, monospace', fontSize: '13px' }}>{level}%</span>
      </div>
      <div style={{ background: 'rgba(0,255,65,0.1)', height: '6px', borderRadius: '3px', border: '1px solid rgba(0,255,65,0.2)' }}>
        <div
          className="skill-bar-fill"
          style={{
            width: `${width}%`,
            height: '100%',
            borderRadius: '3px',
            transition: `width 1.5s ease ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

// Glitch Title Component
const GlitchTitle = ({ text }: { text: string }) => {
  return (
    <div className="relative inline-block">
      <span
        className="glitch-text"
        data-text={text}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 900,
          color: '#00ff41',
          textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41',
          fontSize: 'inherit',
        }}
      >
        {text}
      </span>
    </div>
  );
};

// Section Title
const SectionTitle = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="text-center mb-12">
    <div style={{ color: '#00ffff', fontFamily: 'Share Tech Mono', fontSize: '13px', marginBottom: '8px' }}>
      {'// '}{subtitle}
    </div>
    <h2 style={{
      fontFamily: 'Orbitron, sans-serif',
      fontSize: 'clamp(24px, 4vw, 36px)',
      fontWeight: 700,
      color: '#00ff41',
      textShadow: '0 0 20px rgba(0,255,65,0.5)',
    }}>
      {title}
    </h2>
    <div style={{ height: '2px', background: 'linear-gradient(90deg, transparent, #00ff41, transparent)', marginTop: '12px', width: '200px', margin: '12px auto 0' }} />
  </div>
);

// Nav Component
const Navbar = ({ activeSection }: { activeSection: string }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = ['home', 'about', 'skills', 'interests', 'contact'];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className="navbar fixed top-0 left-0 right-0 z-50">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '8px', height: '8px', background: '#00ff41', borderRadius: '50%', boxShadow: '0 0 10px #00ff41', animation: 'statusPulse 2s infinite' }} />
          <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '16px', fontWeight: 700, color: '#00ff41', textShadow: '0 0 10px #00ff41' }}>
            N4T_DEV
          </span>
          <span style={{ fontFamily: 'Share Tech Mono', fontSize: '12px', color: '#4a9960' }}>v1.0.0</span>
        </div>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '8px' }} className="hidden md:flex">
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '13px',
                padding: '6px 14px',
                background: activeSection === item ? 'rgba(0,255,65,0.15)' : 'transparent',
                border: `1px solid ${activeSection === item ? '#00ff41' : 'rgba(0,255,65,0.2)'}`,
                color: activeSection === item ? '#00ff41' : '#4a9960',
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
                textShadow: activeSection === item ? '0 0 8px #00ff41' : 'none',
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.color = '#00ff41';
                (e.target as HTMLButtonElement).style.borderColor = '#00ff41';
              }}
              onMouseLeave={e => {
                if (activeSection !== item) {
                  (e.target as HTMLButtonElement).style.color = '#4a9960';
                  (e.target as HTMLButtonElement).style.borderColor = 'rgba(0,255,65,0.2)';
                }
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'transparent', border: '1px solid rgba(0,255,65,0.4)', padding: '6px 10px', cursor: 'pointer', color: '#00ff41' }}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(0,5,0,0.98)', borderTop: '1px solid rgba(0,255,65,0.2)', padding: '16px 24px' }}>
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                fontFamily: 'Share Tech Mono',
                fontSize: '14px',
                padding: '10px 0',
                background: 'transparent',
                border: 'none',
                color: '#00ff41',
                cursor: 'pointer',
                textTransform: 'uppercase',
                borderBottom: '1px solid rgba(0,255,65,0.1)',
              }}
            >
              {'> '}{item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

// Main App
export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [bootComplete, setBootComplete] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootText, setBootText] = useState<string[]>([]);

  // Boot sequence
  const bootLines = [
    'INITIALIZING SYSTEM...',
    'LOADING KERNEL MODULES...',
    'ESTABLISHING SECURE CONNECTION...',
    'BYPASSING FIREWALL [████████] 100%',
    'DECRYPTING USER PROFILE...',
    'ACCESS GRANTED: NUR ALAM TANVIR',
    'LOADING PORTFOLIO...',
  ];

  useEffect(() => {
    let lineIdx = 0;
    const addLine = () => {
      if (lineIdx < bootLines.length) {
        setBootText(prev => [...prev, bootLines[lineIdx]]);
        lineIdx++;
        setBootProgress(Math.floor((lineIdx / bootLines.length) * 100));
        setTimeout(addLine, 400);
      } else {
        setTimeout(() => setBootComplete(true), 600);
      }
    };
    setTimeout(addLine, 300);
  }, []);

  // Section observer
  useEffect(() => {
    if (!bootComplete) return;
    const sections = ['home', 'about', 'skills', 'interests', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, [bootComplete]);

  const terminalLines = [
    'whoami',
    'nur_alam_tanvir',
    'cat /etc/identity',
    'HSC Candidate | Tech Explorer | Biker',
    'ping life --status',
    'ALIVE | LEARNING | EXPLORING',
  ];

  const skills = [
    { skill: 'Technology Exploration', level: 90 },
    { skill: 'Problem Solving', level: 85 },
    { skill: 'Digital Research', level: 88 },
    { skill: 'Networking Fundamentals', level: 75 },
    { skill: 'Linux / Command Line', level: 70 },
    { skill: 'Cybersecurity Basics', level: 72 },
    { skill: 'Programming (Learning)', level: 65 },
    { skill: 'Bike Mechanics & Riding', level: 95 },
  ];

  // Boot screen
  if (!bootComplete) {
    return (
      <div style={{
        position: 'fixed', inset: 0, background: '#000',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', fontFamily: 'Share Tech Mono, monospace',
      }}>
        <MatrixRain />
        <div style={{ position: 'relative', zIndex: 10, width: '90%', maxWidth: '600px' }}>
          <div style={{
            border: '1px solid rgba(0,255,65,0.4)',
            background: 'rgba(0,10,0,0.95)',
            padding: '30px',
            borderRadius: '6px',
          }}>
            <div style={{ color: '#00ffff', fontSize: '11px', marginBottom: '20px', textAlign: 'center' }}>
              ██████████████████████████████████████████
              <br />
              ██  N4T PORTFOLIO SYSTEM - BOOT SEQUENCE  ██
              <br />
              ██████████████████████████████████████████
            </div>
            <div style={{ minHeight: '200px' }}>
              {bootText.map((line, i) => (
                <div key={i} style={{ color: '#00ff41', fontSize: '13px', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#00ffff' }}>[OK]</span> {line}
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '12px', color: '#4a9960' }}>
                <span>SYSTEM BOOT</span>
                <span>{bootProgress}%</span>
              </div>
              <div style={{ background: 'rgba(0,255,65,0.1)', height: '8px', border: '1px solid rgba(0,255,65,0.3)', borderRadius: '4px' }}>
                <div style={{
                  width: `${bootProgress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #003300, #00ff41)',
                  borderRadius: '4px',
                  boxShadow: '0 0 10px rgba(0,255,65,0.5)',
                  transition: 'width 0.4s ease',
                }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#000', minHeight: '100vh', position: 'relative' }}>
      <MatrixRain />
      <div className="scanlines" />

      <Navbar activeSection={activeSection} />

      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', paddingTop: '64px' }} className="grid-bg">
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px', width: '100%', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'center' }}>

            {/* Left content */}
            <div className="fade-in-up">
              {/* Status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <div className="status-online" />
                <span style={{ fontFamily: 'Share Tech Mono', fontSize: '12px', color: '#4a9960' }}>
                  SYSTEM ONLINE — BANGLADESH
                </span>
              </div>

              {/* Terminal prompt */}
              <div style={{ fontFamily: 'Share Tech Mono', fontSize: '13px', color: '#4a9960', marginBottom: '10px' }}>
                root@n4t:~$ <span style={{ color: '#00ffff' }}>./identify --user</span>
              </div>

              {/* Name */}
              <div style={{ marginBottom: '8px', fontSize: 'clamp(32px, 6vw, 60px)', lineHeight: 1.1 }}>
                <GlitchTitle text="NUR ALAM" />
              </div>
              <div style={{ marginBottom: '20px', fontSize: 'clamp(28px, 5vw, 52px)', lineHeight: 1.1 }}>
                <span style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 700,
                  color: '#00ffff',
                  textShadow: '0 0 10px #00ffff, 0 0 20px #00ffff',
                }}>
                  TANVIR
                </span>
              </div>

              {/* Roles */}
              <div style={{ fontFamily: 'Share Tech Mono', fontSize: '14px', color: '#4a9960', marginBottom: '30px', lineHeight: '1.8' }}>
                <span style={{ color: '#00ffff' }}>{'>'}</span> HSC Candidate<span style={{ color: '#00ff41', animation: 'blink 1s infinite' }}>_</span><br />
                <span style={{ color: '#00ffff' }}>{'>'}</span> Tech Explorer<span style={{ color: '#00ff41', animation: 'blink 1.2s infinite' }}>_</span><br />
                <span style={{ color: '#00ffff' }}>{'>'}</span> Biker & Adventurer<span style={{ color: '#00ff41', animation: 'blink 0.8s infinite' }}>_</span>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <button
                  className="neon-btn"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ padding: '12px 28px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}
                >
                  [CONTACT]
                </button>
                <button
                  className="neon-btn"
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ padding: '12px 28px', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', borderColor: '#00ffff', color: '#00ffff' }}
                >
                  [EXPLORE]
                </button>
              </div>
            </div>

            {/* Right - Photo + Terminal */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }} className="float-anim">
              {/* Photo */}
              <div style={{ position: 'relative' }}>
                {/* Corner decorations */}
                <div style={{ position: 'absolute', top: '-12px', left: '-12px', width: '30px', height: '30px', borderTop: '3px solid #00ffff', borderLeft: '3px solid #00ffff', zIndex: 3 }} />
                <div style={{ position: 'absolute', top: '-12px', right: '-12px', width: '30px', height: '30px', borderTop: '3px solid #00ffff', borderRight: '3px solid #00ffff', zIndex: 3 }} />
                <div style={{ position: 'absolute', bottom: '-12px', left: '-12px', width: '30px', height: '30px', borderBottom: '3px solid #00ff41', borderLeft: '3px solid #00ff41', zIndex: 3 }} />
                <div style={{ position: 'absolute', bottom: '-12px', right: '-12px', width: '30px', height: '30px', borderBottom: '3px solid #00ff41', borderRight: '3px solid #00ff41', zIndex: 3 }} />

                {/* Scan line effect */}
                <div style={{
                  position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,65,0.03) 3px, rgba(0,255,65,0.03) 4px)',
                }} />

                <img
                  src="/photo.jpg"
                  alt="Nur Alam Tanvir"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.src = 'https://images.pexels.com/photos/9607393/pexels-photo-9607393.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=340&w=260';
                  }}
                  style={{
                    width: '260px',
                    height: '340px',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                    filter: 'contrast(1.1) brightness(0.9) saturate(0.8)',
                    border: '2px solid rgba(0,255,65,0.5)',
                    boxShadow: '0 0 30px rgba(0,255,65,0.3), 0 0 60px rgba(0,255,65,0.1)',
                  }}
                />

                {/* Overlay green tint */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to bottom, transparent 60%, rgba(0,20,0,0.6))',
                  zIndex: 1,
                  pointerEvents: 'none',
                }} />

                {/* Name tag on photo */}
                <div style={{
                  position: 'absolute', bottom: '0', left: '0', right: '0', zIndex: 4,
                  background: 'rgba(0,10,0,0.85)',
                  padding: '8px 12px',
                  borderTop: '1px solid rgba(0,255,65,0.5)',
                }}>
                  <div style={{ fontFamily: 'Share Tech Mono', fontSize: '11px', color: '#4a9960' }}>ID://USER_VERIFIED</div>
                  <div style={{ fontFamily: 'Orbitron', fontSize: '12px', fontWeight: 700, color: '#00ff41' }}>NUR ALAM TANVIR</div>
                </div>
              </div>

              {/* Mini terminal */}
              <div className="terminal" style={{ width: '100%', maxWidth: '320px', padding: '16px', fontSize: '12px' }}>
                <div className="terminal-header">
                  <div className="terminal-dot" style={{ background: '#ff5f56' }} />
                  <div className="terminal-dot" style={{ background: '#ffbd2e' }} />
                  <div className="terminal-dot" style={{ background: '#27c93f' }} />
                  <span style={{ marginLeft: '8px', color: '#4a9960', fontSize: '11px' }}>n4t@terminal:~</span>
                </div>
                <div style={{ padding: '12px' }}>
                  <TerminalTyping lines={terminalLines} />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div style={{ textAlign: 'center', marginTop: '60px', animation: 'float 2s ease-in-out infinite' }}>
            <div style={{ fontFamily: 'Share Tech Mono', fontSize: '11px', color: '#4a9960', marginBottom: '8px' }}>SCROLL DOWN</div>
            <div style={{ color: '#00ff41', fontSize: '20px' }}>▼</div>
          </div>
        </div>

        {/* Decorative elements */}
        <div style={{ position: 'absolute', top: '20%', right: '5%', fontFamily: 'Share Tech Mono', fontSize: '11px', color: 'rgba(0,255,65,0.2)', lineHeight: '1.6', zIndex: 1 }}>
          {['01001110', '01010101', '01010010', '00100000', '01000001', '01001100', '01000001', '01001101'].map((b, i) => (
            <div key={i}>{b}</div>
          ))}
        </div>
        <div style={{ position: 'absolute', top: '40%', left: '3%', fontFamily: 'Share Tech Mono', fontSize: '10px', color: 'rgba(0,255,255,0.15)', lineHeight: '1.6', zIndex: 1 }}>
          {['FIREWALL: ACTIVE', 'VPN: CONNECTED', 'TOR: ENABLED', 'TRACE: NONE', 'STATUS: GHOST'].map((t, i) => (
            <div key={i}>{t}</div>
          ))}
        </div>
      </section>

      {/* ═══════════════ ABOUT SECTION ═══════════════ */}
      <section id="about" style={{ padding: '100px 24px', position: 'relative', zIndex: 2 }}>
        <div className="section-divider" style={{ marginBottom: '80px' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <SectionTitle title="ABOUT_ME.exe" subtitle="user profile loaded" />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>

            {/* Identity card */}
            <div className="hack-card" style={{ padding: '28px', borderRadius: '4px' }}>
              <div style={{ fontFamily: 'Share Tech Mono', color: '#00ffff', fontSize: '12px', marginBottom: '16px' }}>
                {'// IDENTITY_CARD.json'}
              </div>
              <div style={{ fontFamily: 'Share Tech Mono', fontSize: '13px', lineHeight: '2', color: '#4a9960' }}>
                {[
                  { key: 'name', val: '"Nur Alam Tanvir"', col: '#00ff41' },
                  { key: 'alias', val: '"N4T"', col: '#00ffff' },
                  { key: 'status', val: '"HSC Candidate"', col: '#00ff41' },
                  { key: 'origin', val: '"Bangladesh 🇧🇩"', col: '#00ff41' },
                  { key: 'class', val: '"Student"', col: '#00ffff' },
                  { key: 'mode', val: '"Explorer Mode: ON"', col: '#00ff41' },
                ].map(({ key, val, col }) => (
                  <div key={key} style={{ borderBottom: '1px solid rgba(0,255,65,0.08)', paddingBottom: '4px' }}>
                    <span style={{ color: '#4a9960' }}>"</span>
                    <span style={{ color: '#00ffff' }}>{key}</span>
                    <span style={{ color: '#4a9960' }}>" : </span>
                    <span style={{ color: col }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="hack-card" style={{ padding: '28px', borderRadius: '4px' }}>
              <div style={{ fontFamily: 'Share Tech Mono', color: '#00ffff', fontSize: '12px', marginBottom: '16px' }}>
                {'// BIO.txt — decrypted'}
              </div>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '16px', color: '#a0d0a0', lineHeight: '1.8' }}>
                <p style={{ marginBottom: '14px' }}>
                  আমি <span style={{ color: '#00ff41' }}>Nur Alam Tanvir</span>, একজন উৎসাহী HSC Candidate এবং passionate tech explorer যিনি technology-র রহস্যময় জগতকে ভালোবাসেন।
                </p>
                <p style={{ marginBottom: '14px' }}>
                  I live and breathe <span style={{ color: '#00ffff' }}>technology</span>, always curious about how systems work — from hardware to software, from networks to cybersecurity.
                </p>
                <p>
                  When I'm not behind a screen, you'll find me on the road — <span style={{ color: '#00ff41' }}>riding my bike</span>, feeling the wind, and exploring new horizons. Life is short — ride fast, think deep.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { icon: '🎓', label: 'Education', val: 'HSC Candidate' },
                { icon: '🔍', label: 'Passion', val: 'Tech Explorer' },
                { icon: '🏍️', label: 'Hobby', val: 'Biker' },
                { icon: '🌍', label: 'Location', val: 'Bangladesh' },
                { icon: '📱', label: 'Contact', val: '+8801568806493' },
                { icon: '📧', label: 'Email', val: 'Gmail Connected' },
              ].map((stat, i) => (
                <div key={i} className="hack-card" style={{ padding: '16px', borderRadius: '4px', textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '6px' }}>{stat.icon}</div>
                  <div style={{ fontFamily: 'Share Tech Mono', fontSize: '10px', color: '#4a9960', marginBottom: '4px', textTransform: 'uppercase' }}>{stat.label}</div>
                  <div style={{ fontFamily: 'Orbitron', fontSize: '11px', color: '#00ff41', fontWeight: 600 }}>{stat.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SKILLS SECTION ═══════════════ */}
      <section id="skills" style={{ padding: '100px 24px', position: 'relative', zIndex: 2, background: 'rgba(0,5,0,0.5)' }}>
        <div className="section-divider" style={{ marginBottom: '80px' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <SectionTitle title="SKILL_MATRIX.sys" subtitle="analyzing capabilities" />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>

            {/* Skill bars */}
            <div className="hack-card" style={{ padding: '28px', borderRadius: '4px' }}>
              <div style={{ fontFamily: 'Share Tech Mono', color: '#00ffff', fontSize: '12px', marginBottom: '20px' }}>
                {'// CAPABILITY_SCAN — running...'}
              </div>
              {skills.map((s, i) => (
                <SkillBar key={s.skill} skill={s.skill} level={s.level} delay={i * 150} />
              ))}
            </div>

            {/* Tech stack */}
            <div>
              <div className="hack-card" style={{ padding: '28px', borderRadius: '4px', marginBottom: '20px' }}>
                <div style={{ fontFamily: 'Share Tech Mono', color: '#00ffff', fontSize: '12px', marginBottom: '20px' }}>
                  {'// TOOLS_AND_TECH'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {['Linux', 'Kali Linux', 'Terminal', 'Networking', 'Python (Basic)', 'HTML/CSS', 'Android', 'VPN/TOR', 'Bash', 'OSINT', 'WiFi Analysis', 'CTF (Learning)'].map(tech => (
                    <span key={tech} style={{
                      fontFamily: 'Share Tech Mono',
                      fontSize: '11px',
                      padding: '5px 10px',
                      border: '1px solid rgba(0,255,65,0.3)',
                      color: '#00ff41',
                      background: 'rgba(0,255,65,0.05)',
                      cursor: 'default',
                    }}
                      onMouseEnter={e => {
                        (e.target as HTMLElement).style.background = 'rgba(0,255,65,0.15)';
                        (e.target as HTMLElement).style.boxShadow = '0 0 10px rgba(0,255,65,0.3)';
                      }}
                      onMouseLeave={e => {
                        (e.target as HTMLElement).style.background = 'rgba(0,255,65,0.05)';
                        (e.target as HTMLElement).style.boxShadow = 'none';
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="hack-card" style={{ padding: '24px', borderRadius: '4px', borderLeft: '3px solid #00ffff' }}>
                <div style={{ fontFamily: 'Share Tech Mono', color: '#4a9960', fontSize: '11px', marginBottom: '12px' }}>{'// SYSTEM_QUOTE'}</div>
                <div style={{ fontFamily: 'Rajdhani', fontSize: '16px', color: '#a0d0a0', lineHeight: '1.7', fontStyle: 'italic' }}>
                  "The quieter you become, the more you are able to hear. In the digital world, knowledge is the ultimate weapon. Keep learning, keep exploring."
                </div>
                <div style={{ fontFamily: 'Orbitron', fontSize: '11px', color: '#00ffff', marginTop: '10px' }}>— N4T Philosophy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ INTERESTS SECTION ═══════════════ */}
      <section id="interests" style={{ padding: '100px 24px', position: 'relative', zIndex: 2 }}>
        <div className="section-divider" style={{ marginBottom: '80px' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <SectionTitle title="INTEREST_LOG.dat" subtitle="passion modules detected" />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>

            {/* Biker Card */}
            <div className="hack-card" style={{ padding: '0', borderRadius: '6px', overflow: 'hidden', cursor: 'default' }}>
              <img
                src="https://images.pexels.com/photos/33153044/pexels-photo-33153044.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400"
                alt="Biker"
                style={{ width: '100%', height: '200px', objectFit: 'cover', filter: 'brightness(0.6) hue-rotate(80deg) saturate(0.8)', display: 'block' }}
              />
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '24px' }}>🏍️</span>
                  <span style={{ fontFamily: 'Orbitron', fontSize: '14px', fontWeight: 700, color: '#00ff41' }}>BIKER_SOUL</span>
                </div>
                <p style={{ fontFamily: 'Rajdhani', fontSize: '14px', color: '#a0d0a0', lineHeight: '1.7' }}>
                  Two wheels, one heart. Riding isn't just a hobby — it's freedom. Every road is a new adventure, every curve a new challenge. Feel the wind, own the road.
                </p>
                <div style={{ marginTop: '12px', fontFamily: 'Share Tech Mono', fontSize: '11px', color: '#4a9960' }}>
                  STATUS: ACTIVE | PASSION_LEVEL: ████████ 95%
                </div>
              </div>
            </div>

            {/* Tech Explorer Card */}
            <div className="hack-card" style={{ padding: '0', borderRadius: '6px', overflow: 'hidden', cursor: 'default' }}>
              <div style={{
                width: '100%', height: '200px',
                background: 'linear-gradient(135deg, #001100, #002200, #001100)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '2px', padding: '10px', opacity: 0.3 }}>
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} style={{
                      background: Math.random() > 0.5 ? '#00ff41' : 'transparent',
                      height: '100%', borderRadius: '1px',
                      animation: `blink ${0.5 + Math.random() * 2}s infinite`,
                    }} />
                  ))}
                </div>
                <span style={{ fontSize: '60px', position: 'relative', zIndex: 1 }}>💻</span>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '24px' }}>🔭</span>
                  <span style={{ fontFamily: 'Orbitron', fontSize: '14px', fontWeight: 700, color: '#00ffff' }}>TECH_EXPLORER</span>
                </div>
                <p style={{ fontFamily: 'Rajdhani', fontSize: '14px', color: '#a0d0a0', lineHeight: '1.7' }}>
                  Diving deep into the world of technology — from cybersecurity to programming, from hardware to AI. Always learning, always discovering new frontiers in the digital realm.
                </p>
                <div style={{ marginTop: '12px', fontFamily: 'Share Tech Mono', fontSize: '11px', color: '#4a9960' }}>
                  STATUS: ACTIVE | PASSION_LEVEL: ████████ 90%
                </div>
              </div>
            </div>

            {/* Student Card */}
            <div className="hack-card" style={{ padding: '0', borderRadius: '6px', overflow: 'hidden', cursor: 'default' }}>
              <div style={{
                width: '100%', height: '200px',
                background: 'linear-gradient(135deg, #000011, #000022, #001122)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0,255,255,0.1) 0%, transparent 70%)',
                }} />
                <span style={{ fontSize: '60px', position: 'relative', zIndex: 1 }}>🎓</span>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '24px' }}>📚</span>
                  <span style={{ fontFamily: 'Orbitron', fontSize: '14px', fontWeight: 700, color: '#00ff41' }}>HSC_CANDIDATE</span>
                </div>
                <p style={{ fontFamily: 'Rajdhani', fontSize: '14px', color: '#a0d0a0', lineHeight: '1.7' }}>
                  Currently pursuing HSC with dedication and focus. Balancing academics with passion for technology and adventure. The journey of a thousand miles begins with a single step.
                </p>
                <div style={{ marginTop: '12px', fontFamily: 'Share Tech Mono', fontSize: '11px', color: '#4a9960' }}>
                  STATUS: IN_PROGRESS | FOCUS_LEVEL: ███████_ 85%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CONTACT SECTION ═══════════════ */}
      <section id="contact" style={{ padding: '100px 24px', position: 'relative', zIndex: 2, background: 'rgba(0,5,0,0.5)' }}>
        <div className="section-divider" style={{ marginBottom: '80px' }} />
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <SectionTitle title="CONTACT.sh" subtitle="establishing secure channel" />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '40px' }}>

            {/* Contact info */}
            <div className="hack-card" style={{ padding: '30px', borderRadius: '4px' }}>
              <div style={{ fontFamily: 'Share Tech Mono', color: '#00ffff', fontSize: '12px', marginBottom: '20px' }}>
                {'// SECURE_CHANNELS'}
              </div>

              {[
                {
                  icon: '📱',
                  label: 'MOBILE',
                  value: '+8801568806493',
                  link: 'tel:+8801568806493',
                  color: '#00ff41',
                },
                {
                  icon: '📧',
                  label: 'EMAIL',
                  value: 'nuralamtanvir004@gmail.com',
                  link: 'mailto:nuralamtanvir004@gmail.com',
                  color: '#00ffff',
                },
                {
                  icon: '🌐',
                  label: 'STATUS',
                  value: 'ONLINE — Bangladesh',
                  link: null,
                  color: '#00ff41',
                },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '16px',
                  marginBottom: '20px', paddingBottom: '20px',
                  borderBottom: '1px solid rgba(0,255,65,0.1)',
                }}>
                  <span style={{ fontSize: '24px', flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Share Tech Mono', fontSize: '10px', color: '#4a9960', marginBottom: '4px' }}>{item.label}</div>
                    {item.link ? (
                      <a href={item.link} style={{
                        fontFamily: 'Share Tech Mono',
                        fontSize: '13px',
                        color: item.color,
                        textDecoration: 'none',
                        wordBreak: 'break-all',
                      }}
                        onMouseEnter={e => (e.target as HTMLElement).style.textDecoration = 'underline'}
                        onMouseLeave={e => (e.target as HTMLElement).style.textDecoration = 'none'}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span style={{ fontFamily: 'Share Tech Mono', fontSize: '13px', color: item.color }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Terminal contact form */}
            <div className="terminal" style={{ padding: '0' }}>
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#ff5f56' }} />
                <div className="terminal-dot" style={{ background: '#ffbd2e' }} />
                <div className="terminal-dot" style={{ background: '#27c93f' }} />
                <span style={{ marginLeft: '8px', color: '#4a9960', fontSize: '11px' }}>n4t@contact:~</span>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ fontFamily: 'Share Tech Mono', fontSize: '12px', color: '#4a9960', lineHeight: '1.8' }}>
                  <div style={{ color: '#00ffff' }}>$ init --contact --secure</div>
                  <div>Establishing encrypted connection...</div>
                  <div style={{ color: '#00ff41' }}>✓ Connection established</div>
                  <div style={{ color: '#00ff41' }}>✓ Identity verified: N4T</div>
                  <div style={{ marginTop: '16px', color: '#00ffff' }}>$ cat message.txt</div>
                  <div style={{ marginTop: '8px', color: '#a0d0a0', fontFamily: 'Rajdhani', fontSize: '14px', lineHeight: '1.7' }}>
                    "Whether you want to collaborate on a tech project, talk about bikes, or just connect — I'm always open to new connections. Reach out through any channel."
                  </div>
                  <div style={{ marginTop: '16px', color: '#00ffff' }}>$ ./send_message.sh --target N4T</div>
                  <div style={{ color: '#00ff41' }}>READY TO RECEIVE...</div>
                  <span className="cursor-blink" />
                </div>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <a
                href="tel:+8801568806493"
                className="neon-btn"
                style={{ padding: '14px 32px', fontSize: '13px', letterSpacing: '2px', textDecoration: 'none', display: 'inline-block' }}
              >
                📱 CALL NOW
              </a>
              <a
                href="mailto:nuralamtanvir004@gmail.com"
                className="neon-btn"
                style={{ padding: '14px 32px', fontSize: '13px', letterSpacing: '2px', textDecoration: 'none', display: 'inline-block', borderColor: '#00ffff', color: '#00ffff' }}
              >
                📧 EMAIL ME
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer style={{
        borderTop: '1px solid rgba(0,255,65,0.2)',
        padding: '30px 24px',
        position: 'relative', zIndex: 2,
        background: 'rgba(0,3,0,0.8)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Orbitron', fontSize: '18px', fontWeight: 700, color: '#00ff41', textShadow: '0 0 10px #00ff41', marginBottom: '8px' }}>
            NUR ALAM TANVIR
          </div>
          <div style={{ fontFamily: 'Share Tech Mono', fontSize: '12px', color: '#4a9960', marginBottom: '16px' }}>
            HSC Candidate | Tech Explorer | Biker | Bangladesh 🇧🇩
          </div>
          <div className="section-divider" style={{ marginBottom: '16px', maxWidth: '300px' }} />
          <div style={{ fontFamily: 'Share Tech Mono', fontSize: '11px', color: 'rgba(74,153,96,0.5)' }}>
            © 2025 N4T_DEV — All systems operational | <span style={{ color: '#00ff41' }}>ONLINE</span>
          </div>
          <div style={{ fontFamily: 'Share Tech Mono', fontSize: '10px', color: 'rgba(74,153,96,0.3)', marginTop: '6px' }}>
            root@n4t:~$ uptime — running since birth | packet_loss: 0%
          </div>
        </div>
      </footer>
    </div>
  );
}
