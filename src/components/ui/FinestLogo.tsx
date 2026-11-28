import { useTheme } from '../../hooks/useTheme';

interface FinestLogoProps {
  className?: string;
}

/**
 * Renders the clean uploaded Finest Motor Trading crest in Light Mode,
 * and a crisp watermark-free vector crest matching the exact emblem in Dark Mode.
 */
export function FinestLogo({ className = '' }: FinestLogoProps) {
  const { theme } = useTheme();

  if (theme === 'light') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <img
          src="/images/finest-logo-light.png"
          alt="Finest Motor Trading (Pvt) Ltd Logo"
          className="h-11 w-auto object-contain mix-blend-multiply sm:h-12"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 220 120"
        className="h-10 w-auto sm:h-11"
        aria-label="Finest Motor Trading (Pvt) Ltd"
      >
        {/* Outer Silver Shield */}
        <path
          d="M110 8 L190 36 L176 82 L110 112 L44 82 L30 36 Z"
          fill="none"
          stroke="#C5C8CE"
          strokeWidth="3.5"
        />
        {/* Inner Gold Shield */}
        <path
          d="M110 16 L180 41 L168 78 L110 104 L52 78 L40 41 Z"
          fill="none"
          stroke="#C9A86A"
          strokeWidth="2.5"
        />
        {/* Aerodynamic Car Silhouette */}
        <path
          d="M52 46 C78 40, 108 30, 134 40 C150 46, 165 50, 174 56 C158 51, 140 48, 122 48"
          fill="none"
          stroke="#C9A86A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M58 53 C82 58, 125 58, 160 54"
          fill="none"
          stroke="#D4D7DD"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Dark Band for Wordmark */}
        <rect x="20" y="54" width="180" height="36" fill="#080808" fillOpacity="0.92" />
        <text
          x="110"
          y="74"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Outfit, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="5"
        >
          FINEST
        </text>
        <text
          x="110"
          y="87"
          textAnchor="middle"
          fill="#C9A86A"
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          fontSize="7.4"
          letterSpacing="1.6"
        >
          MOTOR TRADING (PVT) LTD
        </text>
      </svg>
    </div>
  );
}
