export const Card = ({
  children,
  className = "",
}: React.HTMLAttributes<HTMLDivElement>) => (
  <section
    className={`bg-white border-b border-[color:var(--border)] rounded-lg shadow-sm ${className}`}
  >
    {children}
  </section>
);

export const CardHeader = ({
  children,
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className="border-b border-gray-300 px-6 py-4">{children}</div>
);

export const CardTitle = ({
  children,
  className = "",
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>
);

export const CardContent = ({
  children,
  className = "",
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`px-6 py-4 ${className}`}>{children}</div>
);
