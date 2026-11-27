import React from 'react';
import { motion } from 'motion/react';
import type { MagoMood } from './MagoCompanion';

interface WalkingMagoRobotProps {
  mode?: 'patrol' | 'stepping';
  mood?: MagoMood;
  className?: string;
}

const RobotSvgBody: React.FC<{ mood?: MagoMood; walking?: boolean }> = ({
  mood = 'happy',
  walking = true,
}) => {
  const isCelebrate = mood === 'celebrate';
  const isEncourage = mood === 'encourage';

  return (
    <svg
      viewBox="0 0 120 132"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      {/* U-Magnet Spring Antenna */}
      <motion.g
        style={{ transformOrigin: '60px 26px' }}
        animate={walking ? { rotate: [-6, 6, -6] } : { rotate: 0 }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M 56 26 Q 60 22 64 26 M 56 22 Q 60 18 64 22"
          fill="none"
          stroke="#64748B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="52" y="25" width="16" height="4" rx="2" fill="#FACC15" />
        {/* Red Left Pole + Silver Tip */}
        <path
          d="M 50 7 L 50 14 A 10 10 0 0 0 60 22"
          fill="none"
          stroke="#EF4444"
          strokeWidth="6"
          strokeLinecap="butt"
        />
        <rect x="47" y="4" width="6" height="4" rx="1" fill="#CBD5E1" />
        {/* Blue Right Pole + Silver Tip */}
        <path
          d="M 70 7 L 70 14 A 10 10 0 0 1 60 22"
          fill="none"
          stroke="#2563EB"
          strokeWidth="6"
          strokeLinecap="butt"
        />
        <rect x="67" y="4" width="6" height="4" rx="1" fill="#CBD5E1" />
      </motion.g>

      {/* Left Stepping Leg */}
      <motion.g
        style={{ transformOrigin: '48px 94px' }}
        animate={walking ? { rotate: [-22, 22, -22] } : { rotate: 0 }}
        transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="44" y="92" width="8" height="16" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
        <rect x="39" y="105" width="18" height="11" rx="5.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        <ellipse cx="48" cy="117" rx="6" ry="3.5" fill="#1E40AF" />
      </motion.g>

      {/* Right Stepping Leg */}
      <motion.g
        style={{ transformOrigin: '72px 94px' }}
        animate={walking ? { rotate: [22, -22, 22] } : { rotate: 0 }}
        transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="68" y="92" width="8" height="16" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
        <rect x="63" y="105" width="18" height="11" rx="5.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        <ellipse cx="72" cy="117" rx="6" ry="3.5" fill="#1E40AF" />
      </motion.g>

      {/* Left Arm (Swinging) */}
      <motion.g
        style={{ transformOrigin: '34px 68px' }}
        animate={walking ? { rotate: [20, -20, 20] } : { rotate: 0 }}
        transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M 35 69 Q 22 76 20 88"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="20" cy="89" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
      </motion.g>

      {/* Torso */}
      <rect x="34" y="61" width="52" height="36" rx="16" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
      <path
        d="M 36 74 Q 60 88 84 74 L 84 68 Q 84 61 70 61 L 50 61 Q 36 61 36 68 Z"
        fill="#FACC15"
      />
      {/* Chest Lights */}
      <circle cx="45" cy="68" r="2.2" fill="#22D3EE" />
      <circle cx="75" cy="68" r="2.2" fill="#34D399" />

      {/* Center Chest Gear Badge */}
      <circle cx="60" cy="76" r="9.5" fill="#0F172A" stroke="#7DD3FC" strokeWidth="2" />
      <motion.g
        style={{ transformOrigin: '60px 76px' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="60" cy="76" r="4.2" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="3 2" />
      </motion.g>

      {/* Head */}
      <rect x="30" y="27" width="60" height="36" rx="16" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
      {/* Ear Caps */}
      <rect x="26" y="39" width="5" height="12" rx="2.5" fill="#FACC15" />
      <rect x="89" y="39" width="5" height="12" rx="2.5" fill="#FACC15" />
      {/* Visor */}
      <rect x="37" y="33" width="46" height="24" rx="10" fill="#0F172A" />

      {/* Eyes & Smile */}
      {isCelebrate ? (
        <>
          <path d="M 44 45 Q 48 40 52 45" fill="none" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" />
          <path d="M 68 45 Q 72 40 76 45" fill="none" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" />
          <path d="M 53 49 Q 60 56 67 49" fill="none" stroke="#5EEAD4" strokeWidth="2.8" strokeLinecap="round" />
        </>
      ) : isEncourage ? (
        <>
          <circle cx="48" cy="44" r="3.8" fill="#5EEAD4" />
          <circle cx="72" cy="44" r="3.8" fill="#5EEAD4" />
          <path d="M 54 51 Q 60 53 66 51" fill="none" stroke="#5EEAD4" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="48" cy="44" rx="4.2" ry="4.8" fill="#5EEAD4" />
          <ellipse cx="72" cy="44" rx="4.2" ry="4.8" fill="#5EEAD4" />
          <path d="M 54 50 Q 60 55 66 50" fill="none" stroke="#5EEAD4" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {/* Right Arm + Magnifying Glass (Swinging opposite phase) */}
      <motion.g
        style={{ transformOrigin: '86px 68px' }}
        animate={walking ? { rotate: [-18, 18, -18] } : { rotate: 0 }}
        transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M 85 69 Q 96 76 98 86"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="98" cy="87" r="5.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        {/* Magnifying Glass */}
        <rect x="96" y="74" width="5" height="17" rx="2.5" fill="#0284C7" />
        <circle cx="99" cy="63" r="11.5" fill="#E0F2FE" fillOpacity="0.85" stroke="#FACC15" strokeWidth="3.5" />
        <path d="M 94 58 Q 97 55 102 57" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};

export const WalkingMagoRobot: React.FC<WalkingMagoRobotProps> = ({
  mode = 'patrol',
  mood = 'happy',
  className = '',
}) => {
  if (mode === 'stepping') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <motion.div
          animate={{ x: [-4, 4, -4], y: [0, -2, 0, -2, 0] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full p-1"
        >
          <RobotSvgBody mood={mood} walking />
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`relative h-44 sm:h-48 w-full overflow-visible bg-transparent ${className}`}>
      {/* Patrolling MAGO Robot walking freely */}
      <div className="relative flex h-full w-full items-center justify-center">
        <motion.div
          animate={{
            x: [-58, 58, 58, -58, -58],
            scaleX: [1, 1, -1, -1, 1],
          }}
          transition={{
            duration: 7.5,
            times: [0, 0.45, 0.5, 0.95, 1],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-36 w-36 sm:h-40 sm:w-40 drop-shadow-[0_12px_16px_rgba(7,89,133,0.45)]"
        >
          <motion.div
            animate={{ y: [0, -5, 0, -5, 0] }}
            transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full"
          >
            <RobotSvgBody mood={mood} walking />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
