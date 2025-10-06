'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const aCmpnyRef = useRef([]);
  const ttsRef = useRef([]);

  const aCmpnyText = 'a.cpmny';
  const ttsText = 't-t-s';


  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: aCmpnyRef.current[0],
        start: 'top 35%',
        end: '+=150',
        scrub: 0.3,
      },
    });

    timeline.to(aCmpnyRef.current, {
      y: -20,
      opacity: 0,
      stagger: 0.25,
      duration: 0.8,
      ease: 'back.out(1.2)',
    });

    timeline.fromTo(
      ttsRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.5, duration: 1, ease: 'back.out(1.2)' },
      0
    );

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div className="hero">
      <h1 className="heroH1">
        {aCmpnyText.split('').map((char, i) => (
          <span key={i} ref={(el) => (aCmpnyRef.current[i] = el)}>
            {char}
          </span>
        ))}
      </h1>

      <h1 className="heroH2">
        {ttsText.split('').map((char, i) => (
          <span key={i} ref={(el) => (ttsRef.current[i] = el)}>
            {char}
          </span>
        ))}
      </h1>

      {/* SEO description for search engines */}
      <div className="heroDesc">
        <h2>Free Text to Speech for ALL Languages 🇮🇳</h2>
        <p>
          No sign-up required.
        </p>
      </div>

    <noscript>
    <p>Free Malayalam, Bangla, Tamil, and Hindi text-to-speech online converter. Natural voices by a.cmpny TTS.</p>
    </noscript>
    </div>
  );
}
