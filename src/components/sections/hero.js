import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import backendAiIllustration from '../../images/backend-ai-illustration.svg';
import { usePrefersReducedMotion } from '@hooks';

const HeroSection = styled.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(300px, 0.8fr);
  align-items: center;
  gap: clamp(28px, 5vw, 76px);
  min-height: 100vh;
  padding: 125px 0 90px;
  max-width: 1180px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 25px;
    padding-top: 145px;
  }

  .hero-copy {
    position: relative;
    z-index: 2;
    opacity: 0;
    transform: translateY(22px);
    transition: opacity 800ms ease, transform 800ms cubic-bezier(0.2, 0.7, 0.2, 1);

    &.ready {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 24px;
    color: var(--gold);
    font: 500 12px var(--font-mono);
    letter-spacing: 0.12em;
    text-transform: uppercase;

    &:before {
      content: '';
      display: inline-block;
      width: 34px;
      height: 1px;
      background: var(--gold);
      box-shadow: 0 0 12px rgba(255, 85, 85, 0.65);
    }
  }

  h1 {
    margin: 0;
    color: var(--lightest-slate);
    font: 800 clamp(48px, 7.2vw, 92px) / 0.98 var(--font-display);
    letter-spacing: -0.065em;

    span {
      display: block;
      color: var(--gold);
      font-weight: 700;
    }
  }

  h2 {
    margin: 23px 0 0;
    color: #aab4c4;
    font: 600 clamp(19px, 2.5vw, 27px) / 1.35 var(--font-display);
    letter-spacing: -0.025em;
  }

  .intro {
    max-width: 630px;
    margin: 24px 0 0;
    color: var(--slate);
    font-size: clamp(15px, 1.3vw, 17px);
    line-height: 1.85;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 13px;
    margin-top: 34px;

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      padding: 0 22px;
      border: 1px solid rgba(255, 85, 85, 0.7);
      border-radius: 6px;
      color: var(--gold);
      font: 500 12px var(--font-mono);
      letter-spacing: 0.03em;
      transition: var(--transition);

      &:hover {
        color: var(--navy);
        background: var(--gold);
        box-shadow: 0 8px 28px rgba(255, 85, 85, 0.18);
        transform: translateY(-2px);
      }

      &.secondary {
        border-color: rgba(142, 160, 185, 0.28);
        color: var(--light-slate);
        &:hover {
          border-color: var(--gold);
          color: var(--gold);
          background: transparent;
        }
      }
    }
  }

  .proof-row {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    margin-top: 48px;
    padding-top: 23px;
    border-top: 1px solid rgba(142, 160, 185, 0.16);

    div {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    strong {
      color: var(--lightest-slate);
      font: 700 23px var(--font-display);
    }
    span {
      color: var(--slate);
      font: 10px var(--font-mono);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
  }

  .hero-art {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;

    &:before {
      content: '';
      position: absolute;
      width: min(88%, 430px);
      aspect-ratio: 1;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 85, 85, 0.12), rgba(255, 85, 85, 0) 68%);
      filter: blur(12px);
    }

    img {
      position: relative;
      width: 100%;
      max-width: 460px;
      filter: grayscale(0.72) sepia(0.24) saturate(0.72) hue-rotate(320deg)
        drop-shadow(0 22px 55px rgba(0, 0, 0, 0.28));
      animation: float-art 7s ease-in-out infinite;
    }
  }

  @keyframes float-art {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  @media (max-width: 900px) {
    .hero-art {
      max-width: 420px;
      margin: 0 auto;
    }
    .hero-art img {
      max-height: 340px;
      object-fit: contain;
    }
  }

  @media (max-width: 480px) {
    min-height: auto;
    padding: 130px 0 70px;
    .proof-row {
      gap: 18px;
      margin-top: 34px;
    }
    .proof-row strong {
      font-size: 20px;
    }
    .hero-actions a {
      min-height: 46px;
      padding: 0 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-copy {
      opacity: 1;
      transform: none;
      transition: none;
    }
    .hero-art img {
      animation: none;
    }
  }
`;

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
    } else {
      const timer = window.setTimeout(() => setMounted(true), 100);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [reducedMotion]);

  return (
    <HeroSection id="home">
      <div className={`hero-copy ${mounted ? 'ready' : ''}`}>
        <p className="eyebrow">
          AI/ML Platform & Backend Engineer &#183; Thiruvananthapuram, India
        </p>
        <h1>
          Aravind <span>S Asok.</span>
        </h1>
        <h2>Engineering reliable backends. Building useful AI.</h2>
        <p className="intro">
          I build production APIs, data platforms and LLM-powered applications. With 5+ years across
          backend engineering and applied AI, I turn complex workflows into dependable software.
        </p>
        <div className="hero-actions">
          <a href="#contact">
            Start a conversation <span aria-hidden="true">&nbsp;&#8599;</span>
          </a>
          <a
            className="secondary"
            href="https://github.com/AravindSAsok"
            target="_blank"
            rel="noopener noreferrer">
            Explore GitHub
          </a>
        </div>
        <div className="proof-row">
          <div>
            <strong>5+ yrs</strong>
            <span>Engineering experience</span>
          </div>
          <div>
            <strong>69%</strong>
            <span>API latency reduced</span>
          </div>
          <div>
            <strong>800 &#8594; 250</strong>
            <span>Response time &#183; ms</span>
          </div>
        </div>
      </div>
      <div className="hero-art">
        <img
          src={backendAiIllustration}
          alt="Illustration of connected backend services, data stores and AI workflows"
        />
      </div>
    </HeroSection>
  );
};

export default Hero;
