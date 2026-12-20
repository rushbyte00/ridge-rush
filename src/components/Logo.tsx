import { useMemo } from "react";

export default function Logo({ size = 44, withRing = true }: { size?: number; withRing?: boolean }) {
  const id = useMemo(() => "lr" + Math.random().toString(36).slice(2, 7), []);
  return (
    <svg
      className="logo"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Ridge Rush"
    >
      <defs>
        <linearGradient id={id + "b"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38344f" />
          <stop offset=".6" stopColor="#1e1b2c" />
          <stop offset="1" stopColor="#100e19" />
        </linearGradient>
        <linearGradient id={id + "a"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd75e" />
          <stop offset=".55" stopColor="#ff9a3c" />
          <stop offset="1" stopColor="#ff4d29" />
        </linearGradient>
        <clipPath id={id + "c"}>
          <rect x="2" y="2" width="60" height="60" rx="14" />
        </clipPath>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="15" fill="#0a0911" />
      <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#${id}b)`} />
      <g clipPath={`url(#${id}c)`}>
        <path
          d="M2 52c7-9 12-13 18-13 7 0 9 7 16 7 8 0 11-6 26-6v22H2Z"
          fill="#2a2440"
        />
        <path
          d="M2 52c7-9 12-13 18-13 7 0 9 7 16 7 8 0 11-6 26-6"
          fill="none"
          stroke="#a9e63c"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="45" cy="22" r="8.4" fill={`url(#${id}a)`} />
        <circle cx="45" cy="22" r="8.4" fill="none" stroke="#ffd75e" strokeWidth="1.2" opacity=".6" />
        <path
          d="M45 17.2l1.6 3.4 3.7.4-2.8 2.6.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.6 3.7-.4z"
          fill="#fff6cf"
        />
      </g>
      {withRing && (
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          fill="none"
          stroke="#fff"
          strokeOpacity=".15"
          strokeWidth="1.2"
        />
      )}
    </svg>
  );
}
