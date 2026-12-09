import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-8xl font-extrabold tracking-tight text-indigo-600">
        404
      </p>
      <p className="mt-4 text-lg font-semibold text-slate-700">
        Sahifa topilmadi
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Siz qidirayotgan manzil mavjud emas.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
      >
        Bosh sahifaga qaytish
      </Link>
    </section>
  );
};

export default NotFound;
