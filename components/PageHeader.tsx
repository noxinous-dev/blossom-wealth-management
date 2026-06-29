type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-charcoal text-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">
          Blossom Wealth Management
        </p>
        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-white/80 max-w-2xl text-lg">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
