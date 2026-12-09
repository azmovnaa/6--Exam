import { Link, NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) =>
  `rounded-full px-4 py-1.5 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-600 text-white shadow-sm"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          CourseHub<span className="text-indigo-600">.</span>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={linkStyle}>
            Bosh sahifa
          </NavLink>
          <NavLink to="/courses" className={linkStyle}>
            Kurslar
          </NavLink>
          <NavLink to="/about" className={linkStyle}>
            Biz haqimizda
          </NavLink>
        </nav>

        <div>
          <Link
            to="/courses"
            className="rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Kurslarni ko&apos;rish
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
