export function VotritLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-sans text-xl font-extrabold tracking-[0.08em] uppercase text-foreground select-none ${className}`}
      aria-label="VOTRIT"
    >
      <span>VOTR</span>
      <span className="relative inline-flex flex-col items-center">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -top-2.5 h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path
            d="M8 0C8.6 5.2 10.8 7.4 16 8C10.8 8.6 8.6 10.8 8 16C7.4 10.8 5.2 8.6 0 8C5.2 7.4 7.4 5.2 8 0Z"
            fill="#B8FF00"
          />
        </svg>
        <span>I</span>
      </span>
      <span>T</span>
    </span>
  );
}
