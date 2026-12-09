import { Link } from "react-router-dom";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

const Home = () => {
  const totalCoursesCount = courses.length;
  const featuredCourses = courses.filter((course) => course.isFeatured);
  const freeCoursesCount = courses.filter((course) => course.price === 0).length;

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      {/* Hero Banner */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-indigo-50 px-4 py-1 text-xs font-semibold text-indigo-600 ring-1 ring-indigo-200/70">
          CourseHub Platformasi
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Zamonaviy IT kasblarni{" "}
          <span className="text-indigo-600">amaliy kurslar</span> orqali
          egallang
        </h1>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          O&apos;zingizga mos yo&apos;nalishni tanlang, kurs tafsilotlari bilan
          tanishing va bugunoq o&apos;qishni boshlang.
        </p>

        <div className="mt-7 flex justify-center gap-3">
          <Link
            to="/courses"
            className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
          >
            Barcha kurslarga o&apos;tish →
          </Link>
        </div>
      </div>

      {/* Statistika bloki */}
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs">
          <p className="text-3xl font-bold text-indigo-600">{totalCoursesCount}</p>
          <p className="mt-1 text-sm text-slate-500">Jami kurslar</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs">
          <p className="text-3xl font-bold text-indigo-600">{featuredCourses.length}</p>
          <p className="mt-1 text-sm text-slate-500">Mashhur kurslar</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs">
          <p className="text-3xl font-bold text-emerald-600">{freeCoursesCount}</p>
          <p className="mt-1 text-sm text-slate-500">Bepul kurslar</p>
        </div>
      </div>

      {/* Mashhur kurslar ro'yxati */}
      <div className="mt-14">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Mashhur kurslar
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              O&apos;quvchilar eng ko&apos;p tanlayotgan yo&apos;nalishlar
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
