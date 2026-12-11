export default function Card({ children, className = "", as: Element = "article" }) {
  return (
    <Element className={`rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 dark:border-slate-800 dark:bg-[#25211E]/70 dark:shadow-glow ${className}`}>
      {children}
    </Element>
  );
}