interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="group border border-gold/20 bg-dark p-8 transition-all duration-300 hover:scale-[1.02] hover:border-gold/60">
      {icon && (
        <div className="mb-5 text-gold transition-colors duration-300 group-hover:text-gold-light">
          {icon}
        </div>
      )}
      <h3 className="mb-3 font-heading text-2xl font-light text-cream">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-cream/60">{description}</p>
    </div>
  );
}
