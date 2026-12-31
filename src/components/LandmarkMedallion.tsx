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
        className={`relative rounded-full bg-gradient-to-br from-[#165B73] to-[#4D6A4D] text-[#FFFDF9] flex flex-col items-center justify-center shrink-0 ring-2 ring-[#8C6A48]/45 ${className}`}
        aria-label={alt}
      >
        <Compass className="w-5 h-5 opacity-85" strokeWidth={1.5} />
        <span className="text-xs font-semibold tabular-nums mt-0.5">{number}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 bg-[#EFE8D9] ring-1 ring-[#8C6A48]/40 shadow-sm ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={360}
        height={360}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover scale-[1.06]"
      />
    </div>
  );
}
