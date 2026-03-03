import { useEffect, useRef, useState } from "react";

const CloudBackground = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    const handleScroll = () => {
      setScroll(window.scrollY);
    };

    const animate = () => {
      setMouse((prev) => ({
        x: prev.x + (mouseRef.current.x - prev.x) * 0.05,
        y: prev.y + (mouseRef.current.y - prev.y) * 0.05,
      }));
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const layers = [
    { src: "/images/cloud1.png", speed: 0.02, scrollSpeed: 0.1, opacity: 0.6, scale: 1.3 },
    { src: "/images/cloud2.png", speed: 0.04, scrollSpeed: 0.15, opacity: 0.5, scale: 1.5 },
    { src: "/images/cloud3.png", speed: 0.06, scrollSpeed: 0.05, opacity: 0.3, scale: 1.2 },
  ];

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, hsl(210 25% 96%) 0%, hsl(210 20% 93%) 40%, hsl(200 20% 90%) 100%)",
        }}
      />

      {/* Mountain layer */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate(${mouse.x * 8}px, ${mouse.y * 5 - scroll * 0.08}px)`,
          transition: "transform 0.1s linear",
        }}
      >
        <img
          src="/images/mountains.png"
          alt=""
          className="absolute w-full h-full object-cover opacity-40"
          style={{ top: "10%" }}
        />
      </div>

      {/* Cloud layers */}
      {layers.map((layer, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            transform: `translate(${mouse.x * layer.speed * 100}px, ${
              mouse.y * layer.speed * 60 - scroll * layer.scrollSpeed
            }px) scale(${layer.scale})`,
            transition: "transform 0.1s linear",
          }}
        >
          <img
            src={layer.src}
            alt=""
            className="absolute w-full h-full object-cover"
            style={{ opacity: layer.opacity }}
          />
        </div>
      ))}

      {/* Fog overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 60%, transparent 30%, hsl(210 20% 95% / 0.7) 100%)",
        }}
      />
    </div>
  );
};

export default CloudBackground;
