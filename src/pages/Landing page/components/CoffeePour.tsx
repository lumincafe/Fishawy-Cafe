import { motion } from "framer-motion";
import { images } from "../../../assets/images";

export type PourVariant = "coffee" | "tea";

const T = 6.4; // مدة المشهد بالثواني

export default function CoffeePour({ variant }: { variant: PourVariant }) {
  const tea = variant === "tea";
  const id = (s: string) => `${s}-${variant}`;
  const surfaceY = tea ? 262 : 270;
  const liquid = tea ? "#8A2E12" : "#4A2412";
  const base = { duration: T, ease: "easeInOut" as const };

  return (
    <svg viewBox="0 0 400 480" className="w-full h-full" role="img" aria-label="Pouring coffee">
      <defs>
        <radialGradient id={id("glow")} cx="50%" cy="60%" r="50%">
          <stop offset="0" stopColor="#C9A15B" stopOpacity="0.35" />
          <stop offset="1" stopColor="#C9A15B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("cup")} x1="0" x2="1">
          <stop offset="0" stopColor="#E3D2B0" />
          <stop offset="0.45" stopColor="#FBF6EC" />
          <stop offset="1" stopColor="#D9C6A0" />
        </linearGradient>
        <linearGradient id={id("cop")} x1="0" x2="1">
          <stop offset="0" stopColor="#9E7336" />
          <stop offset="0.5" stopColor="#E0BC7A" />
          <stop offset="1" stopColor="#9E7336" />
        </linearGradient>
        <linearGradient id={id("tea")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#B5451B" />
          <stop offset="1" stopColor="#6A1E0C" />
        </linearGradient>
        <clipPath id={id("glass")}>
          <path d="M150 230 C158 270 172 290 172 305 C172 322 160 350 158 385 L242 385 C240 350 228 322 228 305 C228 290 242 270 250 230 Z" />
        </clipPath>
      </defs>

      <circle cx="200" cy="290" r="165" fill={`url(#${id("glow")})`} />
      <ellipse cx="200" cy="412" rx="150" ry="14" fill="#2A1810" opacity="0.18" />

      {/* saucer */}
      <ellipse cx="200" cy="400" rx="135" ry="22" fill={`url(#${id("cop")})`} />
      <ellipse cx="200" cy="395" rx="95" ry="12" fill="#2A1810" opacity="0.15" />

      {tea ? (
        <g>
          <path d="M150 230 C158 270 172 290 172 305 C172 322 160 350 158 385 L242 385 C240 350 228 322 228 305 C228 290 242 270 250 230 Z" fill="#FBF6EC" fillOpacity="0.4" />
          <g clipPath={`url(#${id("glass")})`}>
            <motion.rect
              x="140" width="120" fill={`url(#${id("tea")})`}
              initial={{ y: 385, height: 0 }}
              animate={{ y: [385, 385, 262, 262], height: [0, 0, 123, 123] }}
              transition={{ ...base, times: [0, 0.17, 0.6, 1] }}
            />
            <rect x="140" y="298" width="120" height="8" fill={`url(#${id("cop")})`} />
          </g>
          <path d="M150 230 C158 270 172 290 172 305 C172 322 160 350 158 385 L242 385 C240 350 228 322 228 305 C228 290 242 270 250 230 Z" fill="none" stroke="#C9A15B" strokeWidth="3" />
          <path d="M162 245 C168 275 180 292 180 308" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M290 298 C345 285 352 355 272 352" fill="none" stroke="#E3D2B0" strokeWidth="14" strokeLinecap="round" />
          <path d="M110 270 C110 340 150 387 200 387 C250 387 290 340 290 270 Z" fill={`url(#${id("cup")})`} />
          <path d="M108 289 L292 289" stroke={`url(#${id("cop")})`} strokeWidth="5" opacity="0.9" />
          <motion.image
            href={images.fishawySign}
            x="144" y="299" width="112" height="58"
            preserveAspectRatio="xMidYMid meet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          />
          <ellipse cx="200" cy="270" rx="90" ry="16" fill="#2A1810" stroke={`url(#${id("cop")})`} strokeWidth="5" />
          <motion.ellipse
            cx="200" cy="271" rx="80" ry="12" fill="#5A2E16"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{ ...base, times: [0, 0.15, 0.22, 1] }}
          />
        </g>
      )}

      {/* stream */}
      <motion.path
        d={`M200 -10 L200 ${surfaceY}`}
        stroke={liquid} strokeWidth="9" strokeLinecap="round" fill="none"
        initial={{ pathLength: 0, pathOffset: 0 }}
        animate={{ pathLength: [0, 0, 1, 1, 1, 1], pathOffset: [0, 0, 0, 0, 1, 1] }}
        transition={{ ...base, times: [0, 0.05, 0.17, 0.56, 0.67, 1] }}
      />

      {/* splash + ripples while pouring */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
        transition={{ ...base, times: [0, 0.17, 0.19, 0.56, 0.6, 1] }}
      >
        {[-34, -18, 16, 32].map((dx, i) => (
          <motion.circle
            key={dx} r="3.5" fill={liquid} cx={200}
            animate={{ cx: [200, 200 + dx], cy: [surfaceY, surfaceY - 38, surfaceY + 4], opacity: [1, 1, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18, ease: "easeOut" }}
          />
        ))}
        <motion.ellipse
          cx="200" cy={surfaceY} rx="14" ry="4" fill="none" stroke={liquid} strokeWidth="2"
          animate={{ rx: [10, 46], ry: [3, 10], opacity: [0.8, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }}
        />
      </motion.g>

      {/* steam */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1] }}
        transition={{ ...base, times: [0, 0.6, 0.68, 1] }}
      >
        {[-26, 0, 26].map((dx, i) => (
          <motion.path
            key={dx}
            d={`M${200 + dx} ${surfaceY - 14} q -12 -20 0 -40 t 0 -40`}
            fill="none" stroke="#C9A15B" strokeWidth="4" strokeLinecap="round"
            animate={{ y: [0, -34], opacity: [0, 0.75, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}
      </motion.g>
    </svg>
  );
}