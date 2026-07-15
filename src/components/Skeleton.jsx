export default function Skeleton({ className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-black/[0.06] ${className}`}>
      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
    </div>
  );
}
