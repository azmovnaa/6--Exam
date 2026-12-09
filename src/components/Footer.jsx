import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div>
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900"
          >
            CourseHub<span className="text-indigo-600">.</span>
          </Link>
          <p className="mt-1 text-xs text-slate-500">
            Zamonaviy kasblar va IT kurslar platformasi.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link to="/" className="transition hover:text-indigo-600">
            Bosh sahifa
          </Link>
          <Link to="/courses" className="transition hover:text-indigo-600">
            Kurslar
          </Link>
          <Link to="/about" className="transition hover:text-indigo-600">
            Biz haqimizda
          </Link>
        </div>

        <p className="text-xs text-slate-400">
          © 2026 CourseHub. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
