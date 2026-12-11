export default function Card({ children, className = "", as: Element = "article" }) {
  return (
    <Element className={`rounded-xl border border-slate-200/70 bg-white p-6 shadow-sm transition-colors duration-200 hover:border-copper-500/40 dark:border-slate-800 dark:bg-[#25211E]/70 dark:shadow-none ${className}`}>
      {children}
    </Element>
  );
}