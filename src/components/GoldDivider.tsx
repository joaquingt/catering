interface GoldDividerProps {
  className?: string;
}

export default function GoldDivider({ className = "w-16 mx-auto my-8" }: GoldDividerProps) {
  return <div role="separator" className={`h-px bg-gold ${className}`} />;
}
