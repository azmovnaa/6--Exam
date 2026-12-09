import { useRef, useState } from "react";
import { categories, courses } from "../data/courses";
import CourseCard from "../components/CourseCard";
import Button from "../components/ui/Button";

const Courses = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const searchInputRef = useRef(null);

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("All");
    searchInputRef.current?.focus();
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      {/* Sarlavha */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-600">
            Katalog
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Barcha IT kurslar
          </h1>
        </div>

        <p className="text-sm font-medium text-slate-500">
          Topilgan kurslar:{" "}
          <strong className="text-slate-900">{filteredCourses.length}</strong> ta
        </p>
      </div>

      {/* Qidiruv va Kategoriya filtri paneli */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            ref={searchInputRef}
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Kurs nomini qidiring (masalan: React, Node, SQL)..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />

          <Button variant="ghost" onClick={handleReset}>
            Tozalash
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "primary" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Natijalar ro'yxati yoki Bo'sh holat (Empty State) */}
      <div className="mt-8">
        {filteredCourses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm text-slate-500">Hech qanday kurs topilmadi</p>
            <Button className="mt-4" onClick={handleReset}>
              Filtrlarni tozalash
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;
