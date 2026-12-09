import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-midnight dark:text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:py-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}