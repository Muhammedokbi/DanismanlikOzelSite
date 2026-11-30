// El çizimi alt çizgi
export function Scribble({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 7 C 50 2, 110 10, 198 3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
