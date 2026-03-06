import GoldDivider from "./GoldDivider";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  as?: "h1" | "h2";
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = true,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {subtitle && (
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
          {subtitle}
        </p>
      )}
      <Tag
        className={`font-heading text-4xl font-light leading-tight md:text-5xl ${
          light ? "text-cream" : "text-dark"
        }`}
      >
        {title}
      </Tag>
      <GoldDivider className={`mt-6 w-10 ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
