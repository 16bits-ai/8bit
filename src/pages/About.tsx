import React, { useState, useEffect } from 'react';
import ParallaxBackground from '../components/ParallaxBackground';
import airbnbLogo from '../assets/projects/Airbnb.png';
import mcgillLogo from '../assets/projects/McGill.png';
import tableauLogo from '../assets/projects/Tableau.png';
import stanfordLogo from '../assets/projects/Stanford.png';
import presenceLogo from '../assets/projects/Presence.png';
import a16zLogo from '../assets/projects/a16z.png';

const About: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    
    const checkSafari = () => {
      const isSafariBrowser = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
      setIsSafari(isSafariBrowser);
    };
    
    checkMobile();
    checkSafari();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[var(--paper)]">
      <ParallaxBackground color="var(--accent)" variant="dots" />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <h1
          className="text-5xl md:text-7xl font-bold mb-12 text-center"
          style={{
            fontFamily: '"Press Start 2P", cursive',
            color: 'var(--accent)',
            textShadow: (isMobile || isSafari) ? 'var(--glow-text)' : 'var(--glow-text)',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale'
          }}
        >
          ABOUT ME
        </h1>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Experience Section */}
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                fontFamily: '"Press Start 2P", cursive',
                color: 'var(--accent)',
                textShadow: (isMobile || isSafari) ? 'var(--glow-text)' : 'var(--glow-text)',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale'
              }}
            >
              EXPERIENCE
            </h2>
            <div className="space-y-6">
              {/* a16z */}
              <div
                className="border-4 border-[var(--accent)] bg-[var(--panel)] p-6"
                style={{
                  fontFamily: '"Press Start 2P", cursive',
                  color: 'var(--accent)',
                  lineHeight: '1.8'
                }}
              >
                <div className="flex items-start gap-4 mb-3">
                  <img
                    src={a16zLogo}
                    alt="a16z logo"
                    className="w-20 h-12 object-cover pixelated flex-shrink-0"
                    style={{
                      imageRendering: 'pixelated',
                      filter: 'var(--glow-drop)'
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl mb-1">PARTNER, ENGINEERING</h3>
                    <p className="text-xs opacity-80">Andreessen Horowitz (a16z)</p>
                    <p className="text-xs opacity-80">2026-Present</p>
                  </div>
                </div>
                <ul className="text-xs md:text-sm space-y-2 mt-4 list-none">
                  <li>• Working for the people who created JavaScript and Mozilla.</li>
                </ul>
              </div>

              {/* Presence */}
              <div
                className="border-4 border-[var(--accent)] bg-[var(--panel)] p-6"
                style={{
                  fontFamily: '"Press Start 2P", cursive',
                  color: 'var(--accent)',
                  lineHeight: '1.8'
                }}
              >
                <div className="flex items-start gap-4 mb-3">
                <img
                  src={presenceLogo}
                  alt="Presence logo"
                  className="pixelated flex-shrink-0"
                  width={72}
                  height={60}
                  style={{
                    imageRendering: 'pixelated',
                    filter: 'var(--glow-drop)',
                  }}
                />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl mb-1">HEAD OF ENGINEERING</h3>
                    <p className="text-xs opacity-80">Presence (VC-backed startup)</p>
                    <p className="text-xs opacity-80">San Francisco, USA • 2022-2025</p>
                  </div>
                </div>
                <ul className="text-xs md:text-sm space-y-2 mt-4 list-none">
                  <li>• Led 20-person eng team. Shipped PMF, scaled to $M+ ARR, raised $10M+.</li>
                  <li>• Built cross-platform apps (Web/Mobile/CV) with modern stack.</li>
                </ul>
              </div>

              {/* Airbnb */}
              <div
                className="border-4 border-[var(--accent)] bg-[var(--panel)] p-6"
                style={{
                  fontFamily: '"Press Start 2P", cursive',
                  color: 'var(--accent)',
                  lineHeight: '1.8'
                }}
              >
                <div className="flex items-start gap-4 mb-3">
                  <img
                    src={airbnbLogo}
                    alt="Airbnb logo"
                    className="h-12 w-auto pixelated flex-shrink-0"
                    style={{
                      imageRendering: 'pixelated',
                      filter: 'var(--glow-drop)'
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl mb-1">SOFTWARE ENGINEER II</h3>
                    <p className="text-xs opacity-80">Airbnb</p>
                    <p className="text-xs opacity-80">Remote • 2020-2022</p>
                  </div>
                </div>
                <ul className="text-xs md:text-sm space-y-2 mt-4 list-none">
                  <li>• Built agent tools + chatbot. BERT model for classification.</li>
                  <li>• Maintained airbnb/visx (20k+ ⭐). React 18/19 migration.</li>
                  <li>• 2021 Hackathon Winner : 3D Earth.</li>
                </ul>
              </div>

              {/* Tableau */}
              <div
                className="border-4 border-[var(--accent)] bg-[var(--panel)] p-6"
                style={{
                  fontFamily: '"Press Start 2P", cursive',
                  color: 'var(--accent)',
                  lineHeight: '1.8'
                }}
              >
                <div className="flex items-start gap-4 mb-3">
                  <img
                    src={tableauLogo}
                    alt="Tableau logo"
                    className="h-12 w-auto pixelated flex-shrink-0"
                    style={{
                      imageRendering: 'pixelated',
                      filter: 'var(--glow-drop)'
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl mb-1">SOFTWARE ENGINEER</h3>
                    <p className="text-xs opacity-80">Tableau Software</p>
                    <p className="text-xs opacity-80">Seattle, USA and Vancouver, Canada • 2017-2020</p>
                  </div>
                </div>
                <ul className="text-xs md:text-sm space-y-2 mt-4 list-none">
                  <li>• Built Tableau Public (millions of users). Feature lead: hashtags, search, serverless image gen. Migrated to TS/React/Redux. Set up CI/CD. DX++</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{
                fontFamily: '"Press Start 2P", cursive',
                color: 'var(--accent)',
                textShadow: (isMobile || isSafari) ? 'var(--glow-text)' : 'var(--glow-text)',
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale'
              }}
            >
              EDUCATION
            </h2>
            <div className="space-y-6">
              {/* Stanford */}
              <div
                className="border-4 border-[var(--accent)] bg-[var(--panel)] p-6"
                style={{
                  fontFamily: '"Press Start 2P", cursive',
                  color: 'var(--accent)',
                  lineHeight: '1.8'
                }}
              >
                <div className="flex items-start gap-4">
                  <img
                    src={stanfordLogo}
                    alt="Stanford logo"
                    className="h-12 w-auto pixelated flex-shrink-0"
                    style={{
                      imageRendering: 'pixelated',
                      filter: 'var(--glow-drop)'
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl mb-1">M.S. LEARNING, DESIGN, TECHNOLOGY</h3>
                    <p className="text-xs opacity-80">Stanford • Dec 2025 - Aug 2026</p>
                  </div>
                </div>
              </div>

              {/* McGill */}
              <div
                className="border-4 border-[var(--accent)] bg-[var(--panel)] p-6"
                style={{
                  fontFamily: '"Press Start 2P", cursive',
                  color: 'var(--accent)',
                  lineHeight: '1.8'
                }}
              >
                <div className="flex items-start gap-4">
                  <img
                    src={mcgillLogo}
                    alt="McGill logo"
                    className="h-12 w-auto pixelated flex-shrink-0"
                    style={{
                      imageRendering: 'pixelated',
                      filter: 'var(--glow-drop)'
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl mb-1">B.A. Computer Science, Music</h3>
                    <p className="text-xs opacity-80">McGill • Sep 2013 - Apr 2018</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
