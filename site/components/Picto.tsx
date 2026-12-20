// Pictogrammes des 12 thèmes (traits simples, couleur héritée).
const P: Record<string, React.ReactNode> = {
  "01": <><circle cx="12" cy="12" r="8.5" /><path d="M15 8.6a4.2 4.2 0 1 0 0 6.8M7.5 10.8h5.5M7.5 13.2h5.5" /></>,
  "02": <><rect x="3.5" y="7.5" width="17" height="11.5" rx="2" /><path d="M9 7.5V5.8c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3v1.7M3.5 12.5h17" /></>,
  "03": <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8v8M8 12h8" /></>,
  "04": <><path d="M7 3.5h10M7 20.5h10M8 3.5c0 4 8 5 8 8.5s-8 4.5-8 8.5M16 3.5c0 4-8 5-8 8.5s8 4.5 8 8.5" /></>,
  "05": <><path d="M12 6.5c-2-1.6-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6-.1-8 1.5zM12 6.5v13" /></>,
  "06": <><path d="M5 19c0-8 5-13.5 14-14 .5 9-5 14-13 14zM5 19c3-4 6-6.5 9.5-8.5" /></>,
  "07": <><path d="M12 3.5l7.5 3v5.5c0 4.5-3.2 7.6-7.5 9-4.3-1.4-7.5-4.5-7.5-9V6.5z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  "08": <><path d="M4 8h13l-3-3M20 16H7l3 3" /></>,
  "09": <><path d="M4 11l8-6.5 8 6.5M6 9.5V19.5h12V9.5M10 19.5v-5h4v5" /></>,
  "10": <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z" /></>,
  "11": <><path d="M4 9.5L12 4.5l8 5M5 20h14M6.5 10v8M10 10v8M14 10v8M17.5 10v8" /></>,
  "12": <><rect x="6.5" y="6.5" width="11" height="11" rx="1.5" /><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3M10 10h4v4h-4z" /></>,
};

export default function Picto({ num, taille = 28 }: { num: string; taille?: number }) {
  return (
    <svg className="picto" width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[num]}
    </svg>
  );
}
