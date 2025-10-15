'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const aCmpnyRef = useRef([]);
  const ttsRef = useRef([]);

  const aCmpnyText = 'a.cmpny';
  const ttsText = 't-t-s';

useEffect(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',     // animation starts when hero reaches top
      end: '+=400',         // smooth scroll distance
      scrub: 1.2,           // adds natural smoothness
      markers: false,       // set to true to debug
    },
  });

  tl.to(aCmpnyRef.current, {
    y: -60,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out',
  });

  tl.fromTo(
    ttsRef.current,
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, stagger: .5, duration: 1, ease: 'power3.out' },
    '-=0.1' // overlaps slightly for a smooth blend
  );

  return () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}, []);

  return (
    <section className="hero">
      <div className="hero-overlay" />

      <h1 className="heroH1">
        {aCmpnyText.split('').map((char, i) => (
          <span key={i} ref={(el) => (aCmpnyRef.current[i] = el)}>
            {char}
          </span>
        ))}
      </h1>

      <h2 className="heroH2">
        {ttsText.split('').map((char, i) => (
          <span key={i} ref={(el) => (ttsRef.current[i] = el)}>
            {char}
          </span>
        ))}
      </h2>

      <div className="heroDesc">
        <h3>Free Text to Speech for All Languages</h3>
        <p>Powered by a.cmpny TTS — no sign-up required.</p>
      </div>

      <noscript>
        <p>
          Free Malayalam, Bangla, Tamil, and Hindi text-to-speech online
          converter. Natural voices by a.cmpny TTS.
        </p>
      </noscript>
    </section>
  );
}
