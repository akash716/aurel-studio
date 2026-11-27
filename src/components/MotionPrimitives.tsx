import { ReactNode, RefObject, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, Variants } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CINEMATIC_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: CINEMATIC_EASE,
    },
  },
};

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.1,
  delayChildren = 0.04,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function AnimatedContent({ children, delay = 0, className = '' }: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.8, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageReveal({ children, delay = 0, className = '' }: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.25, clipPath: 'inset(7% 0% 0% 0%)', scale: 1.03 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.95, delay, ease: CINEMATIC_EASE }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function MaskedHeading({
  children,
  delay = 0,
  className = '',
}: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay, ease: CINEMATIC_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function CinematicSectionHeader({
  eyebrow,
  title,
  description,
  className = '',
  eyebrowClassName = 'text-[#A58B63]',
  titleClassName = 'text-section-display mt-3 font-serif font-light',
  descriptionClassName = 'mt-3 max-w-md text-sm text-[#77736D] sm:text-base',
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return (
      <div className={className}>
        <p className={`text-[11px] font-medium tracking-[0.22em] uppercase ${eyebrowClassName}`}>
          {eyebrow}
        </p>
        <h2 className={titleClassName}>{title}</h2>
        {description && <p className={descriptionClassName}>{description}</p>}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
      className={className}
    >
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.65, ease: CINEMATIC_EASE },
          },
        }}
        className={`text-[11px] font-medium tracking-[0.22em] uppercase ${eyebrowClassName}`}
      >
        {eyebrow}
      </motion.p>

      <div className="overflow-hidden">
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: '28%' },
            visible: {
              opacity: 1,
              y: '0%',
              transition: { duration: 0.85, ease: CINEMATIC_EASE },
            },
          }}
          className={titleClassName}
        >
          {title}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, ease: CINEMATIC_EASE },
            },
          }}
          className={descriptionClassName}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    setOffset({ x, y });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: reducedMotion ? undefined : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

export function CustomViewCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('View');
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(coarse);
    if (coarse || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest('[data-cursor]');
      if (trigger) {
        setVisible(true);
        setLabel(trigger.getAttribute('data-cursor') || 'View');
      } else {
        setVisible(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (isTouch || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 28}px, ${pos.y - 28}px, 0) scale(${visible ? 1 : 0.6})`,
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[70] flex h-14 w-14 items-center justify-center rounded-full border border-[#F5F1E9]/40 bg-[#141412]/85 text-[10px] font-medium tracking-[0.18em] text-[#F5F1E9] uppercase backdrop-blur-sm transition-[opacity,transform] duration-200 ease-out"
    >
      {label}
    </div>
  );
}

export function HeroParallaxLayer({
  targetRef,
  children,
  className = '',
  distancePercent = 8,
}: {
  targetRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  className?: string;
  distancePercent?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${distancePercent}%`]);

  if (reducedMotion) {
    return <div className={`absolute inset-0 ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      style={{ y }}
      className={`absolute -inset-y-[12%] right-0 left-0 will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxBackgroundLayer({
  targetRef,
  children,
  className = '',
  shiftPercent = 6,
}: {
  targetRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  className?: string;
  shiftPercent?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${shiftPercent}%`, `${shiftPercent}%`]);

  if (reducedMotion) {
    return <div className={`absolute inset-0 ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      style={{ y }}
      className={`absolute -inset-y-[10%] right-0 left-0 will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
