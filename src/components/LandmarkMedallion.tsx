import { useState } from 'react';
import { Compass } from 'lucide-react';

interface LandmarkMedallionProps {
  src: string;
  alt: string;
  number: number;
  className?: string;
}

export function LandmarkMedallion({
  src,
  alt,
  number,
  className = 'w-20 h-20',
}: LandmarkMedallionProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative rounded-full bg-gradient-to-br from-[#0E4D7C] to-[#1F7F91] text-[#FAF9F6] flex flex-col items-center justify-center shrink-0 ring-2 ring-[#9A6B3B]/50 ${className}`}
        aria-label={alt}
      >
        <Compass className="w-5 h-5 opacity-80" strokeWidth={1.5} />
        <span className="text-xs font-semibold tabular-nums mt-0.5">{number}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 bg-[#EAE6DE] ring-1 ring-[#9A6B3B]/40 shadow-sm ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover scale-[1.06]"
      />
    </div>
  );
}
