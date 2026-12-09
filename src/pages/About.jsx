import { Link } from "react-router-dom";

const About = () => {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full bg-indigo-50 px-4 py-1 text-xs font-semibold text-indigo-600 ring-1 ring-indigo-200/70">
          Biz haqimizda
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Amaliy bilim orqali kelajak kasblarini o&apos;rgatamiz
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          CourseHub — zamonaviy dasturlash yo&apos;nalishlarini real loyihalar va
          tushunarli tizim asosida o&apos;rganish uchun yaratilgan o&apos;quv
          platformasi.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            01 • Amaliyot
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">
            Real loyihalar
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Har bir modul yakunida portfolio uchun tayyor web-ilovalar yoziladi.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            02 • Mentorlar
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">
            Tajribali ustozlar
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Darslar IT kompaniyalarda faoliyat yurituvchi mutaxassislar tomonidan
            olib boriladi.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            03 • Hamjamiyat
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">
            Jamoaviy rivojlanish
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Git va GitHub yordamida jamoaviy ishlash ko&apos;nikmalari
            shakllantiriladi.
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/courses"
          className="inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          Barcha kurslarni ko&apos;rish →
        </Link>
      </div>
    </section>
  );
};

export default About;
