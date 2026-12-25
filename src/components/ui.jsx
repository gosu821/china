import React from 'react';
import { Mic, Square } from 'lucide-react';

/** Round talk button: pulses while listening. */
export function MicButton({ on, onClick, label, disabled }) {
  return (
    <span className="relative grid place-items-center">
      {on && <span aria-hidden className="pulse absolute w-20 h-20 rounded-full bg-speak-400" />}
      <button type="button" aria-label={label} disabled={disabled} onClick={onClick} className="mic-big clay-speak relative grid w-20 h-20 place-items-center rounded-full">
        {on ? <Square className="w-7 h-7" fill="currentColor" /> : <Mic className="w-9 h-9" />}
      </button>
    </span>
  );
}

const MOUTH = { idle: 'M22 42c5 4 15 4 20 0', listen: 'M27 43c3 2 7 2 10 0', think: 'M26 43h12' };

/** The AI's face changes while it listens or thinks. */
export function Face({ state }) {
  const up = state === 'think';
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={`w-16 h-16 transition-transform duration-300 ${state === 'listen' ? 'rotate-6' : up ? '-rotate-6' : ''}`}>
      <rect x="4" y="6" width="56" height="52" rx="20" fill="#4F46E5" />
      <circle cx={up ? 27 : 23} cy={up ? 23 : 28} r={state === 'listen' ? 5.5 : 4.5} fill="#fff" />
      <circle cx={up ? 45 : 41} cy={up ? 23 : 28} r={state === 'listen' ? 5.5 : 4.5} fill="#fff" />
      <path d={MOUTH[state]} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Wave() {
  return (
    <span aria-hidden className="flex h-12 w-16 items-center justify-center gap-1">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <span key={i} className="wave h-full w-1.5 rounded-full bg-speak-400" style={{ animationDelay: `${i * 0.09}s` }} />
      ))}
    </span>
  );
}
