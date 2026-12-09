# 🎓 FN4 — 6-Oy Amaliy Imtihon: `CourseHub` (IT Kurslar Platformasi)

**Davomiyligi:** 120 daqiqa (2 soat)  
**Maksimal ball:** 100 ball  
**Texnologiyalar:** React 19 + Vite + Tailwind CSS v4 + React Router DOM v7 (`.jsx`)

---

## ⚠️ Imtihon Qoidalari

1. **Ingliz tilida nomlash (Majburiy):** Barcha o'zgaruvchilar, state'lar, prop'lar, funksiyalar va komponent nomlari **faqat ingliz tilida** (`camelCase` / `PascalCase`) yozilishi shart (`search`, `selectedCategory`, `filteredCourses`, `isEnrolled`, `handleReset` va h.k.). O'zbekcha o'zgaruvchi nomlari ball ayrilishiga sabab bo'ladi.
2. **Sun'iy intellekt qoidasi:** Tayyor yechimni ko'chirish qat'iyan man etiladi — kodni o'zingiz tushunib yozishingiz tekshiriladi.
3. **Boshlang'ich dizayn tayyor:** Barcha sahifalarda Tailwind CSS konteynerlari va `src/data/courses.js` ma'lumotlari tayyor berilgan. Sizning vazifangiz **`TODO (Task 1..6)`** belgilangan joylardagi React va React Router mantiqini ulashdir.
4. **Qo'shimcha kutubxona o'rnatmang:** Loyihada kerakli barcha paketlar (`react`, `react-router-dom`, `tailwindcss`) allaqachon `package.json` ichida mavjud.

---

## 🚀 Loyihani Ishga Tushirish

```bash
npm install
npm run dev
```

*(Agar `yarn` ishlatsangiz: `yarn` va `yarn dev`)*

---

## 📌 Bajariladigan Topshiriqlar (Jami 100 ball)

### 🔹 Task 1: Layout, Marshrutlash va 404 Sahifa — **[15 ball]**
Fayllar: `src/layouts/MainLayout.jsx`, `src/routes/routes.jsx`, `src/pages/NotFound.jsx`

1. **`MainLayout.jsx`:**
   - `Header` va `Footer` komponentlarini import qiling.
   - `<Outlet />` joylashgan `<main>` tegining tepasiga `<Header />`, pastiga `<Footer />` joylashtiring.
2. **`routes.jsx`:**
   - `createBrowserRouter` ichidagi `MainLayout` ning `children` massiviga quyidagi marshrutlarni to'liq ulang:

| Manzil (`path`) | Komponent | Vazifasi |
| :--- | :--- | :--- |
| `index: true` (`/`) | `<Home />` | Bosh sahifa *(starterda ulangan)* |
| `"/courses"` | `<Courses />` | Barcha kurslar katalogi |
| `"/courses/:id"` | `<CourseDetail />` | Tanlangan kursning ichki sahifasi |
| `"/about"` | `<About />` | Biz haqimizda *(tayyor sahifa)* |
| `"*"` | `<NotFound />` | 404 — topilmagan manzillar uchun |

3. **`NotFound.jsx`:**
   - Yirik `404` yozuvi, `"Sahifa topilmadi"` sarlavhasi va Bosh sahifaga (`"/"`) qaytaruvchi `<Link>` (yoki `useNavigate`) tugmasini qo'shing.

---

### 🔹 Task 2: Navigatsiya (`Header`) va Reusable `Button` — **[15 ball]**
Fayllar: `src/components/Header.jsx`, `src/components/ui/Button.jsx`

1. **`Header.jsx`:**
   - `CourseHub.` logotipini `"/"` manziliga olib boruvchi `<Link>` ga aylantiring.
   - `<nav>` ichida 3 ta `<NavLink>` yarating:
     - `"/"` — **Bosh sahifa** *(Eslatma: har doim aktiv yonib qolmasligi uchun `end` atributini qo'shing!)*
     - `"/courses"` — **Kurslar**
     - `"/about"` — **Biz haqimizda**
   - `NavLink` ning `className={({ isActive }) => ...}` funksiyasi orqali aktiv bo'limni ko'k (`bg-indigo-600 text-white`) fonda ajratib ko'rsating *(fayl ichida izohda tayyor stil namunasi bor)*.
   - O'ng tomondagi `"Kurslarni ko'rish"` tugmasini `"/courses"` manziliga `<Link>` qilib ulang (`<a href>` ishlatmang!).
2. **`ui/Button.jsx`:**
   - Props sifatida `{ children, variant = "primary", type = "button", className = "", ...props }` qabul qilsin.
   - `variants[variant]` (agar topilmasa `variants.primary`), `baseClass` va tashqaridan kelgan `className` ni birlashtirsin.
   - `<button type={type} ...>` elementiga qolgan barcha `{...props}` larni (`onClick`, `disabled` va h.k.) uzatsin.

---

### 🔹 Task 3: Qayta Ishlatiluvchi `CourseCard` Komponenti — **[15 ball]**
Fayl: `src/components/CourseCard.jsx`

`CourseCard` komponenti `course` prop obyektini qabul qilib, quyidagilarni chiqarishi kerak:
1. `course.category` badge'i hamda `course.level` va `course.duration` (`"Boshlang'ich • 6 hafta"`).
2. **Shartli badge:** Agar `course.isFeatured === true` bo'lsa, `"★ Mashhur"` badge'i ko'rinsin.
3. Kurs nomi (`course.title`), qisqa tavsifi (`course.summary`) va darslar soni (`"${course.lessonsCount} ta dars"`).
4. **Shartli narx:** Agar `course.price === 0` bo'lsa `"Bepul"` (yashil rangda), aks holda `"550,000 so'm"` ko'rinishida narx chiqsin.
5. `"Batafsil →"` yozuvini `/courses/${course.id}` manziliga olib boruvchi `<Link>` qilib ulang.

---

### 🔹 Task 4: Bosh Sahifa — Dinamik Statistika va Mashhur Kurslar — **[15 ball]**
Fayl: `src/pages/Home.jsx`

1. Hero qismidagi `"Barcha kurslarga o'tish →"` tugmasini `"/courses"` ga `<Link>` bilan ulang.
2. Statistika kartalaridagi `0` raqamlari o'rniga `courses` massividan dinamik hisoblangan qiymatlarni chiqaring:
   - **Jami kurslar** soni (`courses.length`)
   - **Mashhur kurslar** soni (`isFeatured === true` bo'lganlar)
   - **Bepul kurslar** soni (`price === 0` bo'lganlar)
3. `"Mashhur kurslar"` bo'limida faqat `course.isFeatured` qiymati `true` bo'lgan kurslarni `.filter()` va `.map()` yordamida `<CourseCard key={course.id} course={course} />` orqali chiqaring.

---

### 🔹 Task 5: Kurslar Katalogi — Qidiruv, Kategoriya Filtri va `useRef` — **[20 ball]**
Fayl: `src/pages/Courses.jsx`

1. `useState` yordamida `search` (`""`) va `selectedCategory` (`"All"`), hamda `useRef(null)` yordamida `searchInputRef` yarating.
2. Qidiruv `<input>` elementiga `ref={searchInputRef}`, `value={search}` va `onChange` ni ulang.
3. `categories` massivini (`"All"`, `"Frontend"`, `"Backend"`, `"Fullstack"`, `"Mobile"`) `.map()` qilib, `<Button>` komponenti yordamida chiqaring:
   - Tanlangan kategoriyada `variant="primary"`, qolganlarida `variant="outline"` bo'lsin.
4. `courses` massivini **ham kategoriya, ham qidiruv matni** (`course.title.toLowerCase().includes(...)`) bo'yicha birgalikda filtrlang va `"Topilgan kurslar"` sonini dinamik ko'rsating.
5. `"Tozalash"` (`handleReset`) tugmasi bosilganda:
   - `search` ni `""` ga, `selectedCategory` ni `"All"` ga qaytarsin;
   - `searchInputRef.current?.focus()` orqali qidiruv inputiga avtomatik fokus bersin.
6. Agar filtr natijasida `0` ta kurs qolsa, `"Hech qanday kurs topilmadi"` xabari va `"Filtrlarni tozalash"` tugmasini chiqaring; aks holda kurslarni `<CourseCard />` orqali 3 ustunli gridda render qiling.

---

### 🔹 Task 6: Kurs Ichki Sahifasi — `useParams`, `useNavigate`, `useEffect` va Kursga Yozilish — **[20 ball]**
Fayl: `src/pages/CourseDetail.jsx`

1. `useParams()` yordamida `id` ni oling va `courses.find((item) => item.id === id)` orqali kursni toping *(eslatma: `courses.js` dagi `id` lar string formatida)*.
2. **Fallback holat:** Agar kurs topilmasa (masalan, `/courses/999`), dastur xato bermasdan `"Kurs topilmadi"` sahifasini va `"/courses"` ga qaytish `<Link>` havolasini chiqarsin.
3. **`useEffect` orqali `document.title`:**
   - Kurs ochilganda brauzer tab sarlavhasi `${course.title} — CourseHub` ga o'zgarsin (topilmasa `"Kurs topilmadi — CourseHub"`).
   - Komponentdan chiqib ketilganda (cleanup `return () => ...`) sarlavha `"CourseHub — IT Kurslar Platformasi"` ga qaytsin.
4. `"← Orqaga"` tugmasiga `useNavigate()` orqali `navigate(-1)` ni ulang.
5. Kursning barcha ma'lumotlari (`category`, `level`, `duration`, `lessonsCount`, `title`, `instructor`, `description`, shartli narx) hamda `course.tech` texnologiyalarini `.map()` + `key` bilan chiqaring.
6. `useState(false)` (`isEnrolled`) yordamida `"Kursga yozilish"` tugmasini interaktiv qiling:
   - Bosilganda `isEnrolled` holati o'zgarsin, tugma matni `"✓ Kursga yozildingiz"` ga aylansin va pastda `"Tabriklaymiz! Siz ushbu kursga muvaffaqiyatli yozildingiz."` tasdiq xabari ko'rinsin.

---

## ✅ Topshirishdan Oldin Tekshiruv Ro'yxati

- [ ] `npm run build` xatosiz bajarilmoqdami?
- [ ] Sahifalar o'rtasida o'tganda brauzer to'liq refresh bo'lmasdan (SPA) ishlayaptimi?
- [ ] Barcha `.map()` sikllarida unikal `key` berilganmi?
- [ ] Barcha o'zgaruvchi va funksiya nomlari ingliz tilidami?
- [ ] Topshirishda `node_modules` papkasini qo'shmang (faqat loyiha kodlarini `.zip` qiling yoki GitHub repo havolasini yuklang).
