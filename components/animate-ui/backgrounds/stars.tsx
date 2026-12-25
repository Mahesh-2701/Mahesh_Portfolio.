"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
  type SpringOptions,
} from "framer-motion";

function generateStars(count: number, starColor: string): string {
  const shadows: string[] = [];
  // Deterministic pseudo-random generator for SSR/client hydration consistency
  let seed = count * 7919 + 104729;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const x = Math.floor(nextRand() * 2000);
    const y = Math.floor(nextRand() * 2000);
    shadows.push(`${x}px ${y}px ${starColor}`);
  }
  return shadows.join(", ");
}

interface StarLayerProps extends HTMLMotionProps<"div"> {
  count: number;
  size: number;
  duration: number;
  starColor: string;
  paused: boolean;
}

function StarLayer({
  count,
  size,
  duration,
  starColor,
  paused,
  style,
  ...props
}: StarLayerProps) {
  const boxShadow = React.useMemo(
    () => generateStars(count, starColor),
    [count, starColor]
  );

  return (
    <motion.div
      data-slot="star-layer"
      animate={paused ? undefined : { y: [0, -2000] }}
      transition={
        paused
          ? undefined
          : {
              repeat: Infinity,
              duration,
              ease: "linear",
            }
      }
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "2000px",
        willChange: "transform",
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          position: "absolute",
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          background: "transparent",
          boxShadow,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "2000px",
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          background: "transparent",
          boxShadow,
        }}
      />
    </motion.div>
  );
}

export interface StarsBackgroundProps extends React.ComponentProps<"div"> {
  factor?: number;
  speed?: number;
  transition?: SpringOptions;
  starColor?: string;
  pointerEvents?: boolean;
}

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    (callback) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", callback);
      return () => mq.removeEventListener("change", callback);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function StarsBackground({
  children,
  className = "",
  style,
  factor = 0.05,
  speed = 50,
  transition = { stiffness: 50, damping: 20 },
  starColor = "#fff",
  pointerEvents = true,
  ...props
}: StarsBackgroundProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [isPaused, setIsPaused] = React.useState(false);

  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const springX = useSpring(offsetX, transition);
  const springY = useSpring(offsetY, transition);

  React.useEffect(() => {
    const onVisibilityChange = () => {
      setIsPaused(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const observer = new IntersectionObserver((entries) => {
      const anyVisible = entries.some((entry) => entry.isIntersecting);
      setIsPaused(!anyVisible || document.hidden);
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
    };
  }, []);

  React.useEffect(() => {
    if (reducedMotion || factor === 0) {
      offsetX.set(0);
      offsetY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      offsetX.set(-(e.clientX - centerX) * factor);
      offsetY.set(-(e.clientY - centerY) * factor);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [factor, offsetX, offsetY, reducedMotion]);

  const pauseAnimations = reducedMotion || isPaused;

  return (
    <div
      ref={containerRef}
      data-slot="stars-background"
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: pointerEvents ? "auto" : "none",
        ...style,
      }}
      {...props}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: "-60px",
          x: reducedMotion ? 0 : springX,
          y: reducedMotion ? 0 : springY,
          pointerEvents: "none",
        }}
      >
        <StarLayer
          count={180}
          size={1}
          duration={speed}
          starColor={starColor}
          paused={pauseAnimations}
        />
        <StarLayer
          count={70}
          size={2}
          duration={speed * 2}
          starColor={starColor}
          paused={pauseAnimations}
        />
        <StarLayer
          count={35}
          size={3}
          duration={speed * 3}
          starColor={starColor}
          paused={pauseAnimations}
        />
      </motion.div>
      {children}
    </div>
  );
}
