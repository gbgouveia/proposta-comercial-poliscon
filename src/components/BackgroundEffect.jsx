import React, { useEffect, useRef } from 'react';

const BackgroundEffect = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const particleCount = window.innerWidth < 768 ? 40 : 100;
    const connectionDistance = 120;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Track mouse
    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Initialize particles
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        this.baseAlpha = Math.random() * 0.5 + 0.2;
        this.alpha = this.baseAlpha;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Interaction with mouse
        const dx = this.x - mouseRef.current.x;
        const dy = this.y - mouseRef.current.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 200) {
          const force = (200 - distance) / 200;
          this.x += (dx / distance) * force * 1.5;
          this.y += (dy / distance) * force * 1.5;
          this.alpha = Math.min(1, this.baseAlpha + force * 0.5);
        } else {
          this.alpha = Math.max(this.baseAlpha, this.alpha - 0.01);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 194, 120, ${this.alpha})`; // gold accent
        ctx.shadowBlur = this.size * 2;
        ctx.shadowColor = '#C99638';
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation Loop
    const render = () => {
      // Easing for mouse position
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw mesh gradient glows behind particles
      // Glow 1: Top Right (Blue/Cyan)
      const grad1 = ctx.createRadialGradient(
        canvas.width * 0.8, canvas.height * 0.2, 50,
        canvas.width * 0.8, canvas.height * 0.2, canvas.width * 0.5
      );
      grad1.addColorStop(0, 'rgba(11, 26, 48, 0.5)');
      grad1.addColorStop(0.5, 'rgba(10, 29, 55, 0.2)');
      grad1.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Glow 2: Bottom Left (Gold/Bronze)
      const grad2 = ctx.createRadialGradient(
        canvas.width * 0.1, canvas.height * 0.8, 50,
        canvas.width * 0.1, canvas.height * 0.8, canvas.width * 0.6
      );
      grad2.addColorStop(0, 'rgba(201, 150, 56, 0.12)');
      grad2.addColorStop(0.5, 'rgba(201, 150, 56, 0.03)');
      grad2.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Glow 3: Under the mouse
      const gradMouse = ctx.createRadialGradient(
        mouseRef.current.x, mouseRef.current.y, 10,
        mouseRef.current.x, mouseRef.current.y, window.innerWidth < 768 ? 100 : 250
      );
      gradMouse.addColorStop(0, 'rgba(236, 194, 120, 0.07)');
      gradMouse.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = gradMouse;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(236, 194, 120, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default BackgroundEffect;
