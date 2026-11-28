import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  variant?: 'primary' | 'secondary' | 'ghost';
  ariaLabel?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  strength = 0.22,
  variant = 'primary',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { hasFinePointer, prefersReducedMotion } = useDeviceCapabilities();

  const canMagnet = hasFinePointer && !prefersReducedMotion && !disabled;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#E5CFA3] via-[#C9A86A] to-[#B08D50] text-[#080808] font-semibold shadow-[0_8px_24px_rgba(201,168,106,0.22)] hover:shadow-[0_12px_32px_rgba(201,168,106,0.38)]'
      : variant === 'secondary'
        ? 'border border-black/15 bg-black/[0.04] text-[#111214] hover:border-[#9A7437] hover:bg-black/[0.08] dark:border-white/20 dark:bg-white/[0.04] dark:text-white dark:hover:border-[#C9A86A]/70 dark:hover:bg-white/[0.08]'
        : 'border border-black/10 bg-transparent text-zinc-700 hover:border-black/30 hover:text-black dark:border-white/10 dark:text-zinc-200 dark:hover:border-white/30 dark:hover:text-white';

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-xs uppercase tracking-[0.2em] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${variantClasses} ${className}`;

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const content = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
