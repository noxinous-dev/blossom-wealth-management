type TeamCardProps = {
  name: string;
  credentials: string;
  title: string;
  phone?: string;
  email?: string;
  bio: string | React.ReactNode;
  placeholder?: boolean;
};

export default function TeamCard({
  name,
  credentials,
  title,
  phone,
  email,
  bio,
  placeholder,
}: TeamCardProps) {
  return (
    <article className="bg-white border border-gray-100 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-primary to-primary-dark h-2" />
      <div className="p-6 md:p-8">
        <h3 className="font-display text-2xl text-charcoal">
          {name}, {credentials}
        </h3>
        <p className="text-primary text-sm uppercase tracking-wider mt-1 mb-4">
          {title}
        </p>
        {(phone || email) && (
          <div className="text-sm text-charcoal/70 space-y-1 mb-6 pb-6 border-b border-gray-100">
            {phone && (
              <p>
                Phone:{" "}
                <a
                  href={`tel:${phone.replace(/\./g, "")}`}
                  className="text-primary hover:underline"
                >
                  {phone}
                </a>
              </p>
            )}
            {email && (
              <p>
                Email:{" "}
                <a
                  href={`mailto:${email}`}
                  className="text-primary hover:underline"
                >
                  {email}
                </a>
              </p>
            )}
          </div>
        )}
        {placeholder ? (
          <p className="text-charcoal/60 italic text-sm">
            Bio content coming soon.
          </p>
        ) : (
          <div className="prose prose-sm max-w-none text-charcoal/80 space-y-4">
            {bio}
          </div>
        )}
      </div>
    </article>
  );
}
