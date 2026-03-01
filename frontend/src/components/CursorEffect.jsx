import React, { useEffect, useRef, useState } from 'react';

export const CursorEffect = () => {
    const canvasRef = useRef(null);
    const frameRef = useRef(null);
    const particlesRef = useRef([]);
    const pointerRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2, hue: 0 });
    const ringRef = useRef(null);
    const dotRef = useRef(null);
    const [enabled, setEnabled] = useState(true);
    const [isHover, setIsHover] = useState(false);
    const [isDown, setIsDown] = useState(false);
    const isDownRef = useRef(false);

    useEffect(() => {
        const coarse = window.matchMedia('(pointer: coarse)').matches;
        const small = window.matchMedia('(max-width: 1024px)').matches;
        if (coarse || small) {
            setEnabled(false);
            return undefined;
        }

        document.body.classList.add('cursor-fx-active');

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const spawnParticle = (x, y, burst = 2) => {
            const list = particlesRef.current;
            for (let i = 0; i < burst; i += 1) {
                const hue = (pointerRef.current.hue + Math.random() * 60) % 360;
                const angle = Math.random() * Math.PI * 2;
                const speed = 0.4 + Math.random() * 2.8;
                list.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 0.35,
                    life: 1,
                    size: 7 + Math.random() * 22,
                    hue,
                    alpha: 0.14 + Math.random() * 0.24,
                });
            }
            if (list.length > 420) {
                list.splice(0, list.length - 420);
            }
        };

        const animate = () => {
            const { x, y } = pointerRef.current;
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            const particles = particlesRef.current;
            for (let i = particles.length - 1; i >= 0; i -= 1) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.012;
                p.vx *= 0.985;
                p.life -= 0.012;
                p.size *= 0.992;

                if (p.life <= 0.02 || p.size < 0.7) {
                    particles.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.fillStyle = `hsla(${p.hue}, 100%, 62%, ${p.alpha * p.life})`;
                ctx.shadowBlur = 22;
                ctx.shadowColor = `hsla(${p.hue}, 100%, 60%, 0.65)`;
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }

            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            }
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            }

            frameRef.current = requestAnimationFrame(animate);
        };

        const onMouseMove = (e) => {
            pointerRef.current.x = e.clientX;
            pointerRef.current.y = e.clientY;
            pointerRef.current.hue = (pointerRef.current.hue + 4.5) % 360;
            spawnParticle(e.clientX, e.clientY, isDownRef.current ? 6 : 3);
        };

        const onMouseOver = (e) => {
            const interactive = e.target.closest('a, button, input, textarea, select, [role="button"]');
            setIsHover(!!interactive);
        };

        const onMouseDown = (e) => {
            isDownRef.current = true;
            setIsDown(true);
            spawnParticle(e.clientX, e.clientY, 28);
        };

        const onMouseUp = () => {
            isDownRef.current = false;
            setIsDown(false);
        };

        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseover', onMouseOver);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        frameRef.current = requestAnimationFrame(animate);

        return () => {
            document.body.classList.remove('cursor-fx-active');
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseover', onMouseOver);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, []);

    if (!enabled) return null;

    return (
        <>
            <canvas ref={canvasRef} className="cursor-smoke-canvas" />
            <div ref={ringRef} className={`cursor-fx-ring ${isHover ? 'is-hover' : ''} ${isDown ? 'is-down' : ''}`} />
            <div ref={dotRef} className="cursor-fx-dot" />
        </>
    );
};
