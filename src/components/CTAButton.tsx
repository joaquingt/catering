import Link from "next/link";

interface CTAButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "outline" | "filled";
  className?: string;
}

export default function CTAButton({
  children,
  href,
  variant = "outline",
  className = "",
}: CTAButtonProps) {
  const base =
    "inline-block px-8 py-3 text-sm uppercase tracking-[0.2em] font-medium transition-all duration-300 ease-out";

  const variants = {
    outline:
      "border border-gold text-gold hover:bg-gold hover:text-dark-deeper",
    filled:
      "bg-gold text-dark-deeper hover:bg-gold-dark",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
