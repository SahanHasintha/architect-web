import React, { useEffect, useRef } from 'react';

interface CelebrationBackgroundProps {
  className?: string;
}

const CelebrationBackground: React.FC<CelebrationBackgroundProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width || window.innerWidth;
      canvas.height = rect.height || 400;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;
      type: 'confetti' | 'sparkle' | 'dot' | 'hammer' | 'gear' | 'brick' | 'triangle';
      rotation: number;
      rotationSpeed: number;
    }> = [];

    // Colors for particles (more vibrant pastel and brand colors)
    const colors = [
      '#3B82F6', // Blue
      '#8B5CF6', // Purple
      '#F59E0B', // Amber
      '#EC4899', // Pink
      '#10B981', // Green
      '#6366F1', // Indigo
      '#F97316', // Orange
      '#EF4444', // Red
      '#06B6D4', // Cyan
      '#84CC16', // Lime
    ];

    // Create new particle
    const createParticle = () => {
      const type: 'confetti' | 'sparkle' | 'dot' | 'hammer' | 'gear' | 'brick' | 'triangle' = 
        Math.random() < 0.2 ? 'confetti' : 
        Math.random() < 0.4 ? 'sparkle' : 
        Math.random() < 0.6 ? 'hammer' :
        Math.random() < 0.75 ? 'gear' :
        Math.random() < 0.85 ? 'brick' :
        Math.random() < 0.95 ? 'triangle' : 'dot';
      const size = type === 'confetti' ? Math.random() * 6 + 8 : 
                   type === 'sparkle' ? Math.random() * 4 + 7 : 
                   type === 'hammer' ? Math.random() * 4 + 6 :
                   type === 'gear' ? Math.random() * 3 + 5 :
                   type === 'brick' ? Math.random() * 5 + 6 :
                   type === 'triangle' ? Math.random() * 4 + 5 :
                   Math.random() * 3 + 7;
      
      return {
        x: Math.random() * canvas.width, // Entire width of screen
        y: -10,
        vx: (Math.random() - 0.5) * 0.3,
        vy: Math.random() * 0.3 + 0.1,
        size,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: Math.random() * 400 + 300,
        type,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
      };
    };

    // Force initial particles to be visible
    for (let i = 0; i < 20; i++) {
      particles.push(createParticle());
    }

    // Draw confetti piece
    const drawConfetti = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      // Draw rectangular confetti
      ctx.fillStyle = particle.color;
      ctx.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
      
      ctx.restore();
    };

    // Draw sparkle
    const drawSparkle = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      ctx.strokeStyle = particle.color;
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';
      
      // Draw 4-pointed star
      const size = particle.size;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.stroke();
      
      ctx.restore();
    };

    // Draw dot
    const drawDot = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // Draw hammer
    const drawHammer = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      ctx.fillStyle = particle.color;
      // Hammer head
      ctx.fillRect(-particle.size/2, -particle.size/3, particle.size, particle.size/2);
      // Hammer handle
      ctx.fillRect(-particle.size/6, particle.size/6, particle.size/3, particle.size/2);
      
      ctx.restore();
    };

    // Draw gear
    const drawGear = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      ctx.fillStyle = particle.color;
      const radius = particle.size / 2;
      const teeth = 8;
      
      ctx.beginPath();
      for (let i = 0; i < teeth; i++) {
        const angle = (i * Math.PI * 2) / teeth;
        const x1 = Math.cos(angle) * radius;
        const y1 = Math.sin(angle) * radius;
        const x2 = Math.cos(angle + Math.PI / teeth) * (radius * 0.7);
        const y2 = Math.sin(angle + Math.PI / teeth) * (radius * 0.7);
        
        if (i === 0) {
          ctx.moveTo(x1, y1);
        } else {
          ctx.lineTo(x1, y1);
        }
        ctx.lineTo(x2, y2);
      }
      ctx.closePath();
      ctx.fill();
      
      // Center circle
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.3, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    };

    // Draw brick
    const drawBrick = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      ctx.fillStyle = particle.color;
      ctx.fillRect(-particle.size/2, -particle.size/3, particle.size, particle.size * 0.6);
      
      // Brick lines
      ctx.strokeStyle = particle.color;
      ctx.lineWidth = 1;
      ctx.strokeRect(-particle.size/2, -particle.size/3, particle.size, particle.size * 0.6);
      ctx.beginPath();
      ctx.moveTo(-particle.size/4, -particle.size/3);
      ctx.lineTo(-particle.size/4, particle.size/5);
      ctx.moveTo(particle.size/4, -particle.size/3);
      ctx.lineTo(particle.size/4, particle.size/5);
      ctx.stroke();
      
      ctx.restore();
    };

    // Draw triangle (construction warning)
    const drawTriangle = (particle: typeof particles[0]) => {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.moveTo(0, -particle.size/2);
      ctx.lineTo(-particle.size/2, particle.size/2);
      ctx.lineTo(particle.size/2, particle.size/2);
      ctx.closePath();
      ctx.fill();
      
      ctx.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Add a subtle background to make particles more visible
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add new particles sparingly
      if (Math.random() < 0.2) {
        particles.push(createParticle());
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.rotationSpeed;
        particle.life++;

        // Apply gentle wind effect
        particle.vx += (Math.random() - 0.5) * 0.01;

        // Draw particle based on type
        const alpha = Math.max(0, 1 - particle.life / particle.maxLife);
        ctx.globalAlpha = alpha * 0.6; // Balanced opacity

        switch (particle.type) {
          case 'confetti':
            drawConfetti(particle);
            break;
          case 'sparkle':
            drawSparkle(particle);
            break;
          case 'dot':
            drawDot(particle);
            break;
          case 'hammer':
            drawHammer(particle);
            break;
          case 'gear':
            drawGear(particle);
            break;
          case 'brick':
            drawBrick(particle);
            break;
          case 'triangle':
            drawTriangle(particle);
            break;
        }

        // Remove old particles
        if (particle.life >= particle.maxLife || particle.y > canvas.height + 10) {
          particles.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ 
        zIndex: 1,
        width: '100%',
        height: '100%',
        minHeight: '400px'
      }}
    />
  );
};

export default CelebrationBackground;
