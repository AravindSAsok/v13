import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const EffectsLayer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  opacity: 0.95;

  @media (max-width: 600px) {
    /* Mobile taps often land on opaque cards/content above the background.
       Keep the non-interactive canvas above the page so touch ripples remain visible. */
    z-index: 2;
    opacity: 0.42;
    mix-blend-mode: screen;
  }

  canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

const CursorLayer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 30;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255, 85, 85, 0.72);
  border-radius: 50%;
  background: rgba(255, 85, 85, 0.045);
  box-shadow: 0 0 22px rgba(255, 85, 85, 0.12), inset 0 0 10px rgba(255, 85, 85, 0.05);
  opacity: 0;
  pointer-events: none;
  transform: translate3d(-100px, -100px, 0) translate(-50%, -50%);
  transition: opacity 180ms ease, width 180ms ease, height 180ms ease, background 180ms ease;

  &:after {
    content: '';
    position: absolute;
    inset: 11px;
    border-radius: 50%;
    background: var(--gold);
    opacity: 0.55;
  }

  &.visible {
    opacity: 1;
  }
  &.pressed {
    width: 25px;
    height: 25px;
    background: rgba(255, 85, 85, 0.16);
  }

  @media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const ProgressTrack = styled.div`
  position: fixed;
  z-index: 40;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  pointer-events: none;
  background: rgba(255, 85, 85, 0.08);
`;

const ProgressFill = styled.div`
  width: 100%;
  height: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  background: linear-gradient(90deg, #a8323e, #ff5555, #ff8585);
  box-shadow: 0 0 12px rgba(255, 85, 85, 0.55);
  will-change: transform;
`;

const InteractiveBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext('2d', { alpha: true });
    if (!canvas || !ctx) {
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smallScreen = window.matchMedia('(max-width: 600px)').matches;
    const lowPower = smallScreen || (navigator.hardwareConcurrency || 8) <= 4;
    const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.5);
    // Wider spacing gives technical terms room to breathe instead of a dense binary matrix.
    const spacingX = smallScreen ? 82 : 108;
    const spacingY = smallScreen ? 54 : 72;
    const technicalTerms = [
      'React',
      'Next.js',
      'Python',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'FastAPI',
      'NestJS',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'AWS',
      'Docker',
      'Kubernetes',
      'GraphQL',
      'REST API',
      'WebSocket',
      'LangChain',
      'LangGraph',
      'RAG',
      'LLM',
      'AI Agents',
      'MCP',
      'Bedrock',
      'OpenAI',
      'Claude',
      'Gemini',
      'Vector DB',
      'Embeddings',
      'Prompting',
      'PyTorch',
      'TensorFlow',
      'Git',
      'Linux',
      'CI/CD',
      'Vercel',
      'Netlify',
      'OAuth',
      'JWT',
      'Microservices',
      'Serverless',
      'SQL',
    ];
    const frameInterval = lowPower ? 1000 / 30 : 1000 / 50;
    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let cells = [];
    let animationFrame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let ripples = [];
    let lastRippleAt = 0;
    let travelSinceRipple = 0;
    let lastTouchRippleAt = 0;
    let lastTouchRippleX = -1000;
    let lastTouchRippleY = -1000;

    const pointer = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      lastX: null,
      lastY: null,
    };

    const makeRipple = (x, y, movement = 0, click = false, delay = 0) => ({
      x,
      y,
      radius: click ? 14 - delay * 0.5 : 3,
      maxRadius: click ? 430 - delay * 10 : Math.max(175, Math.min(285, 175 + movement * 0.55)),
      speed: click ? 5.4 - delay * 0.08 : 3.9,
      strength: click ? 1.7 - delay * 0.14 : Math.min(1.3, 0.78 + movement / 180),
      decay: click ? 0.993 : 0.985,
      width: click ? 76 : 54,
      active: 1,
    });

    const addMovementRipple = (x, y, movement) => {
      ripples.push(makeRipple(x, y, movement));
      if (ripples.length > 14) {
        ripples.splice(0, ripples.length - 14);
      }
    };

    const addClickRipple = (x, y) => {
      // Three offset wave fronts create a soft, layered water disturbance.
      ripples.push(makeRipple(x, y, 0, true, 0));
      ripples.push(makeRipple(x, y, 0, true, 1));
      ripples.push(makeRipple(x, y, 0, true, 2));
      if (ripples.length > 14) {
        ripples.splice(0, ripples.length - 14);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(width / spacingX) + 1;
      rows = Math.ceil(height / spacingY) + 1;
      cells = Array.from({ length: columns * rows }, () => ({
        label: technicalTerms[Math.floor(Math.random() * technicalTerms.length)],
        phase: Math.random() * Math.PI * 2,
        speed: 0.00025 + Math.random() * 0.00065,
        flipAt: Math.random() * 5000,
      }));
      // eslint-disable-next-line no-use-before-define
      draw(elapsed, true);
    };

    const onMove = event => {
      const x = event.clientX;
      const y = event.clientY;
      pointer.targetX = x;
      pointer.targetY = y;

      if (pointer.lastX !== null) {
        const dx = x - pointer.lastX;
        const dy = y - pointer.lastY;
        const distance = Math.hypot(dx, dy);
        travelSinceRipple += distance;
        const now = performance.now();

        // Accumulate short mouse events so ordinary slow movement still
        // produces a continuous chain of small disturbances.
        if (travelSinceRipple >= 34 && now - lastRippleAt >= 24) {
          addMovementRipple(x, y, travelSinceRipple);
          travelSinceRipple = 0;
          lastRippleAt = now;
        }
      }
      pointer.lastX = x;
      pointer.lastY = y;
    };

    const triggerTouchRipple = (x, y) => {
      const now = performance.now();
      // Pointer Events and Touch Events can both fire for one physical tap.
      if (
        now - lastTouchRippleAt < 450 &&
        Math.hypot(x - lastTouchRippleX, y - lastTouchRippleY) < 36
      ) {
        return;
      }
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.x = x;
      pointer.y = y;
      pointer.lastX = x;
      pointer.lastY = y;
      travelSinceRipple = 0;
      lastTouchRippleAt = now;
      lastTouchRippleX = x;
      lastTouchRippleY = y;
      addClickRipple(x, y);
      // Even when the OS requests reduced motion, show a still tap response.
      if (reducedMotion) {
        // eslint-disable-next-line no-use-before-define
        draw(elapsed, false, 0);
      }
    };

    const onPointerDown = event => {
      if (event.pointerType === 'touch' || event.pointerType === 'pen') {
        triggerTouchRipple(event.clientX, event.clientY);
      }
    };

    // Fallback for mobile browsers/WebViews with incomplete Pointer Events support.
    const onTouchStart = event => {
      const touch = event.changedTouches && event.changedTouches[0];
      if (touch) {
        triggerTouchRipple(touch.clientX, touch.clientY);
      }
    };

    const onTouchMove = event => {
      const touch = event.changedTouches && event.changedTouches[0];
      if (!touch) {
        return;
      }
      const x = touch.clientX;
      const y = touch.clientY;
      pointer.targetX = x;
      pointer.targetY = y;
      if (pointer.lastX !== null && pointer.lastY !== null) {
        const distance = Math.hypot(x - pointer.lastX, y - pointer.lastY);
        travelSinceRipple += distance;
        if (travelSinceRipple >= 24) {
          addMovementRipple(x, y, travelSinceRipple);
          travelSinceRipple = 0;
        }
      }
      pointer.lastX = x;
      pointer.lastY = y;
    };

    const onTouchEnd = () => {
      pointer.lastX = null;
      pointer.lastY = null;
      travelSinceRipple = 0;
    };

    const onPointerUp = event => {
      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') {
        return;
      }
      pointer.lastX = null;
      pointer.lastY = null;
      travelSinceRipple = 0;
    };

    const onPointerLeave = () => {
      pointer.lastX = null;
      pointer.lastY = null;
      travelSinceRipple = 0;
    };

    const onClick = event => {
      // Browsers may synthesize click after pointerdown. Avoid drawing the
      // same touch ripple twice while retaining normal mouse-click ripples.
      const isRecentTouch = performance.now() - lastTouchRippleAt < 800;
      const isSameTouch =
        Math.hypot(event.clientX - lastTouchRippleX, event.clientY - lastTouchRippleY) < 48;
      if (isRecentTouch && isSameTouch) {
        return;
      }
      addClickRipple(event.clientX, event.clientY);
    };

    const draw = (time, staticFrame = false, deltaFactor = 1) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = smallScreen
        ? '9px "JetBrains Mono", monospace'
        : '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (!staticFrame) {
        pointer.x += (pointer.targetX - pointer.x) * 0.2;
        pointer.y += (pointer.targetY - pointer.y) * 0.2;
      }

      // Draw a visible travelling ring as well as the character-field distortion.
      if (ripples.length) {
        ripples.forEach(ripple => {
          const ringAlpha = Math.max(0, Math.min(0.5, ripple.active * 0.34));
          if (ringAlpha > 0.015) {
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 85, 85, ${ringAlpha})`;
            ctx.lineWidth = smallScreen ? 2.2 : 1.5;
            ctx.stroke();
          }
        });
      }

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < columns; col += 1) {
          const cell = cells[row * columns + col];
          if (!cell) {
            continue;
          }

          const baseX = col * spacingX + 5;
          const baseY = row * spacingY + 5;
          let displacementX = 0;
          let displacementY = 0;
          let influence = 0;
          let waveEnergy = 0;

          for (let i = 0; i < ripples.length; i += 1) {
            const ripple = ripples[i];
            const dx = baseX - ripple.x;
            const dy = baseY - ripple.y;
            const distance = Math.max(0.001, Math.hypot(dx, dy));
            const offset = distance - ripple.radius;
            const normalized = offset / ripple.width;
            const envelope = Math.exp(-0.5 * normalized * normalized);
            if (envelope < 0.012) {
              continue;
            }

            // A travelling sine wave, rather than a hard circular outline.
            const phase = offset * 0.09;
            const crest = Math.sin(phase) * envelope * ripple.strength * ripple.active;
            const push = Math.cos(phase * 0.72) * envelope * ripple.strength * ripple.active;
            const directionX = dx / distance;
            const directionY = dy / distance;

            // Radial displacement is deliberately visible at character scale,
            // while a small tangential component keeps the wave organic.
            const radial = push * 14 + crest * 5;
            const tangent = crest * 4;
            displacementX += directionX * radial - directionY * tangent;
            displacementY += directionY * radial + directionX * tangent;
            influence = Math.max(influence, envelope * ripple.strength * ripple.active);
            waveEnergy = Math.max(waveEnergy, Math.abs(crest));
          }

          const shimmer = (Math.sin(time * cell.speed + cell.phase) + 1) * 0.5;
          if (!staticFrame && time > cell.flipAt && shimmer > 0.94) {
            cell.label = technicalTerms[Math.floor(Math.random() * technicalTerms.length)];
            cell.flipAt = time + 2200 + Math.random() * 4200;
          }

          // Keep the technical labels visible on mobile, with a much stronger
          // contrast boost around each travelling ripple crest.
          const alpha = Math.min(
            0.78,
            (smallScreen ? 0.13 : 0.075) + shimmer * 0.045 + influence * 0.62 + waveEnergy * 0.24,
          );
          if (influence > 0.045) {
            ctx.fillStyle = `rgba(255, 105, 105, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(153, 174, 201, ${alpha})`;
          }
          ctx.fillText(cell.label, baseX + displacementX, baseY + displacementY, spacingX - 10);
        }
      }

      if (!staticFrame) {
        ripples = ripples.filter(
          ripple => ripple.radius < ripple.maxRadius && ripple.active > 0.018,
        );
        ripples.forEach(ripple => {
          ripple.radius += ripple.speed * deltaFactor;
          ripple.active *= Math.pow(ripple.decay, deltaFactor);
        });
      }
    };

    const animate = time => {
      animationFrame = window.requestAnimationFrame(animate);
      if (time - lastFrame < frameInterval) {
        return;
      }
      const delta = lastFrame ? Math.min(50, time - lastFrame) : 16.67;
      const deltaFactor = Math.min(2.5, Math.max(0.5, delta / 16.67));
      elapsed += delta;
      lastFrame = time;
      draw(elapsed, false, deltaFactor);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Always listen for direct taps. Reduced-motion users get a still tap
    // ring, while the continuous wave animation remains disabled for them.
    window.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
    if (!reducedMotion) {
      window.addEventListener('pointermove', onMove, { passive: true, capture: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true, capture: true });
      window.addEventListener('touchend', onTouchEnd, { passive: true, capture: true });
      window.addEventListener('touchcancel', onTouchEnd, { passive: true, capture: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      window.addEventListener('pointercancel', onPointerUp, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('click', onClick, { passive: true });
      animationFrame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointermove', onMove, true);
      window.removeEventListener('touchstart', onTouchStart, true);
      window.removeEventListener('touchmove', onTouchMove, true);
      window.removeEventListener('touchend', onTouchEnd, true);
      window.removeEventListener('touchcancel', onTouchEnd, true);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <EffectsLayer aria-hidden="true">
      <canvas ref={canvasRef} />
    </EffectsLayer>
  );
};

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!cursor || !finePointer || reducedMotion) {
      return undefined;
    }

    let x = -100;
    let y = -100;
    let targetX = -100;
    let targetY = -100;
    let frame = 0;

    const onMove = event => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add('visible');
    };
    const onLeave = () => cursor.classList.remove('visible');
    const onDown = () => cursor.classList.add('pressed');
    const onUp = () => cursor.classList.remove('pressed');
    const animate = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return <CursorLayer ref={cursorRef} aria-hidden="true" />;
};

const ScrollProgress = () => {
  const fillRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <ProgressTrack aria-hidden="true">
      <ProgressFill ref={fillRef} />
    </ProgressTrack>
  );
};

const InteractiveEffects = () => (
  <>
    <InteractiveBackground />
    <CustomCursor />
    <ScrollProgress />
  </>
);

export default InteractiveEffects;
