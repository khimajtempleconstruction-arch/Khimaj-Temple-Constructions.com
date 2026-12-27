import { motion } from "motion/react";

interface MandalaProps {
  className?: string;
  size?: number;
  type?: "mandala" | "torana" | "shikhara";
}

export default function MandalaPattern({ className = "", size = 300, type = "mandala" }: MandalaProps) {
  if (type === "torana") {
    return (
      <div className={`pointer-events-none select-none opacity-[0.04] transition-opacity duration-1000 ${className}`}>
        <svg
          width={size}
          height={size / 2}
          viewBox="0 0 200 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-[#C5A059]"
        >
          {/* Torana Arch outline */}
          <path d="M10,95 L10,50 Q10,10 100,10 Q190,10 190,50 L190,95" />
          <path d="M25,95 L25,55 Q25,25 100,25 Q175,25 175,55 L175,95" strokeWidth="0.3" />
          {/* Carving details */}
          <path d="M10,50 L25,55 M100,10 L100,25" />
          <circle cx="100" cy="40" r="8" />
          <circle cx="50" cy="45" r="5" />
          <circle cx="150" cy="45" r="5" />
          {/* Pillars */}
          <line x1="5" y1="95" x2="30" y2="95" strokeWidth="1" />
          <line x1="170" y1="95" x2="195" y2="95" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (type === "shikhara") {
    return (
      <div className={`pointer-events-none select-none opacity-[0.03] transition-opacity duration-1000 ${className}`}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 150"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-[#C5A059]"
        >
          {/* Shikhara silhouette with Kalasha spire */}
          <path d="M50,10 L50,5 M46,5 L54,5 M48,3 H52 L50,1 Z" />
          {/* Spire structure */}
          <path d="M50,15 C52,15 54,12 50,10 C46,12 48,15 50,15 Z" fill="currentColor" fillOpacity="0.2" />
          {/* Main Shikhara tiers */}
          <path d="M50,15 Q68,45 75,140 L25,140 Q32,45 50,15 Z" />
          <path d="M50,25 Q64,50 70,140 M30,140 Q36,50 50,25" />
          <path d="M50,45 Q60,70 65,140 M35,140 Q40,70 50,45" />
          {/* Horizontal carving steps */}
          <line x1="40" y1="50" x2="60" y2="50" />
          <line x1="38" y1="65" x2="62" y2="65" />
          <line x1="34" y1="80" x2="66" y2="80" />
          <line x1="30" y1="100" x2="70" y2="100" />
          <line x1="27" y1="120" x2="73" y2="120" />
          {/* Ornate patterns inside */}
          <circle cx="50" cy="57" r="2" />
          <circle cx="50" cy="72" r="3" />
          <circle cx="50" cy="90" r="4" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`pointer-events-none select-none opacity-[0.03] transition-opacity duration-1000 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-[#C5A059]"
      >
        {/* Core circle */}
        <circle cx="100" cy="100" r="15" />
        <circle cx="100" cy="100" r="30" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="45" />
        <circle cx="100" cy="100" r="70" />
        <circle cx="100" cy="100" r="90" />

        {/* Ray Lines */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          const rad = (angle * Math.PI) / 180;
          const x1 = 100 + 45 * Math.cos(rad);
          const y1 = 100 + 45 * Math.sin(rad);
          const x2 = 100 + 90 * Math.cos(rad);
          const y2 = 100 + 90 * Math.sin(rad);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.5" />
          );
        })}

        {/* Small floral leaf stars on perimeter */}
        {Array.from({ length: 32 }).map((_, i) => {
          const angle = (i * 360) / 32;
          const rad = (angle * Math.PI) / 180;
          const cx = 100 + 70 * Math.cos(rad);
          const cy = 100 + 70 * Math.sin(rad);
          return (
            <circle key={i} cx={cx} cy={cy} r="2" fill="currentColor" fillOpacity="0.3" />
          );
        })}

        {/* Concentric diamond nodes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          const rad = (angle * Math.PI) / 180;
          const x1 = 100 + 20 * Math.cos(rad);
          const y1 = 100 + 20 * Math.sin(rad);
          const x2 = 100 + 95 * Math.cos(rad);
          const y2 = 100 + 95 * Math.sin(rad);
          return (
            <line key={`dia-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.3" strokeDasharray="5 2" />
          );
        })}
      </svg>
    </div>
  );
}
