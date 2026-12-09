import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import Button from "../components/ui/Button";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEnrolled, setIsEnrolled] = useState(false);

  const course = courses.find((item) => item.id === id);

  useEffect(() => {
    document.title = course
      ? `${course.title} — CourseHub`
      : "Kurs topilmadi — CourseHub";

    return () => {
      document.title = "CourseHub — IT Kurslar Platformasi";
    };
  }, [course]);

  // Fallback: kurs topilmasa (masalan /courses/999)
  if (!course) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Kurs topilmadi</h1>
        <p className="mt-2 text-sm text-slate-500">
          Siz izlayotgan kurs mavjud emas yoki o&apos;chirilgan.
        </p>
        <Link
          to="/courses"
          className="mt-8 inline-block rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          ← Kurslarga qaytish
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
      >
        ← Orqaga
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        {/* Yuqori meta ma'lumotlar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-600">
            {course.category} • {course.level}
          </span>

          <span className="text-sm font-medium text-slate-500">
            Davomiyligi: {course.duration} • {course.lessonsCount} ta dars
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          {course.title}
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-500">
          Mentor: <span className="text-slate-800">{course.instructor}</span>
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {course.description}
        </p>

        {/* O'rgatiladigan texnologiyalar */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            O&apos;rgatiladigan texnologiyalar
          </h2>

          <div className="mt-3 flex flex-wrap gap-2">
            {course.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Pastki panel: Kurs narxi va Kursga yozilish tugmasi */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Kurs narxi
            </p>
            {course.price === 0 ? (
              <p className="mt-0.5 text-2xl font-bold text-emerald-600">Bepul</p>
            ) : (
              <p className="mt-0.5 text-2xl font-bold text-slate-900">
                {course.price.toLocaleString("en-US")} so&apos;m
              </p>
            )}
          </div>

          <div>
            <Button
              variant={isEnrolled ? "ghost" : "primary"}
              onClick={() => setIsEnrolled(!isEnrolled)}
              className="px-6 py-2.5"
            >
              {isEnrolled ? "✓ Kursga yozildingiz" : "Kursga yozilish"}
            </Button>
          </div>
        </div>

        {isEnrolled && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            Tabriklaymiz! Siz ushbu kursga muvaffaqiyatli yozildingiz.
          </div>
        )}
      </div>
    </section>
  );
};

export default CourseDetail;
