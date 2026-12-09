export const categories = ["All", "Frontend", "Backend", "Fullstack", "Mobile"];

export const courses = [
  {
    id: "1",
    title: "React va Tailwind CSS Asoslari",
    category: "Frontend",
    level: "Boshlang'ich",
    duration: "6 hafta",
    lessonsCount: 24,
    price: 0,
    instructor: "Sardor Alimov",
    isFeatured: true,
    summary:
      "Zamonaviy komponentlar, props, state va Tailwind CSS yordamida tezkor interfeyslar qurishni o'rganing.",
    description:
      "Ushbu amaliy kursda siz React 19 ekotizimi, JSX sintaksisi, qayta ishlatiluvchi UI komponentlar, useState/useEffect hooklari hamda React Router yordamida ko'p sahifali SPA ilovalar yaratishni bosqichma-bosqich o'zlashtirasiz.",
    tech: ["React 19", "JSX", "Tailwind CSS", "React Router", "Vite"],
  },
  {
    id: "2",
    title: "Node.js va Express Backend",
    category: "Backend",
    level: "O'rta",
    duration: "8 hafta",
    lessonsCount: 32,
    price: 550000,
    instructor: "Jasur Karimov",
    isFeatured: true,
    summary:
      "REST API arxitekturasi, middleware, ma'lumotlar bazasi va server xavfsizligi bo'yicha to'liq amaliyot.",
    description:
      "Server tomonida ishlovchi barqaror web-ilovalarni noldan yozishni o'rganasiz. Kurs davomida Express.js marshrutlari, foydalanuvchi autentifikatsiyasi va PostgreSQL bilan ishlash amaliy loyihalar orqali ko'rsatiladi.",
    tech: ["Node.js", "Express", "REST API", "PostgreSQL", "JWT"],
  },
  {
    id: "3",
    title: "JavaScript Algoritmlar va DOM",
    category: "Frontend",
    level: "Boshlang'ich",
    duration: "4 hafta",
    lessonsCount: 18,
    price: 0,
    instructor: "Madina Rustamova",
    isFeatured: false,
    summary:
      "Massiv metodlari, obyektlar, asinxron JavaScript va brauzer DOM daraxti bilan ishlash ko'nikmalari.",
    description:
      "Har qanday frameworkni o'rganishdan oldin mustahkam JavaScript poydevori zarur. Bu bepul kursda map, filter, reduce, Promise, eventlar va interaktiv DOM ilovalarini yozish chuqur tahlil qilinadi.",
    tech: ["JavaScript ES6+", "Array Methods", "DOM", "Events"],
  },
  {
    id: "4",
    title: "Fullstack Web Dasturlash Bootcamp",
    category: "Fullstack",
    level: "Yuqori",
    duration: "12 hafta",
    lessonsCount: 48,
    price: 890000,
    instructor: "Bekzod Nurmatov",
    isFeatured: true,
    summary:
      "Frontend va Backend qismlarini yagona real startap loyihasida birlashtirish va deploy qilish.",
    description:
      "Frontend interfeysidan tortib ma'lumotlar bazasi va servergacha bo'lgan to'liq zanjirni mustaqil qurish kursi. Jamoaviy Git/GitHub ishlash qoidalari va production muhitiga chiqarishni o'z ichiga oladi.",
    tech: ["React", "Node.js", "PostgreSQL", "Git & GitHub", "Tailwind CSS"],
  },
  {
    id: "5",
    title: "React Native Mobil Ilovalar",
    category: "Mobile",
    level: "O'rta",
    duration: "8 hafta",
    lessonsCount: 28,
    price: 650000,
    instructor: "Dilshod Tursunov",
    isFeatured: false,
    summary:
      "React bilimlaringiz yordamida iOS va Android uchun yagona kod bazasida mobil ilovalar yarating.",
    description:
      "Web dasturchilar uchun mobil dasturlashga eng qulay o'tish kursi. Expo muhiti, mobil navigatsiya, ekranlararo parametr uzatish va telefon qurilmasi imkoniyatlaridan foydalanish o'rgatiladi.",
    tech: ["React Native", "Expo", "Mobile UI", "Navigation"],
  },
  {
    id: "6",
    title: "SQL va Ma'lumotlar Bazasi Loyihalash",
    category: "Backend",
    level: "Boshlang'ich",
    duration: "5 hafta",
    lessonsCount: 20,
    price: 420000,
    instructor: "Aziza Xolmatova",
    isFeatured: false,
    summary:
      "Jadvallar o'rtasidagi bog'lanishlar, murakkab JOIN so'rovlar va ma'lumotlarni to'g'ri strukturalash.",
    description:
      "Dasturning yuragi — to'g'ri loyihalangan ma'lumotlar bazasi. Ushbu kursda relyatsion jadvallar tuzish, birga-ko'p va ko'pga-ko'p bog'lanishlar hamda tezkor SQL so'rovlar yozishni o'rganasiz.",
    tech: ["SQL", "PostgreSQL", "ERD", "Database Design"],
  },
];
