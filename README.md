# LearnUp - Zamonaviy Ta'lim Platformasi

LearnUP loyihasi zamonaviy texnologiyalar asosida O'zbek tilida interaktiv, sifatli va amaliy onlayn ta'lim platformasini yaratishni maqsad qilgan. Bu platforma orqali talabalar, maktab o'quvchilari va yoshlar zamonaviy kasblarni o'zlashtirishi mumkin bo'ladi. Loyiha "Texnologiya + Ta'lim (EduTech)" yo'nalishida faoliyat yuritadi.

## 🚀 Texnik Stack

- **Frontend Framework**: React.js 18+ with TypeScript
- **Styling**: Tailwind CSS 3+ with custom design system
- **State Management**: Zustand
- **Routing**: React Router v6
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios with interceptors
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Code Quality**: ESLint, Prettier

## 🎨 Dizayn Tizimi

### Ranglar
- **Asosiy rang**: #0066CC (Mohirdev ilhomida)
- **Yordamchi rang**: #10B981 (Yashil)
- **Ogohlantirish**: #F59E0B (Sariq)
- **Xatolik**: #EF4444 (Qizil)

### Tipografiya
- **Font oilasi**: Inter
- **O'lchamlar**: 12px dan 48px gacha

### Responsive Dizayn
- Mobile-first yondashuv
- Breakpointlar: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)

## 📁 Loyiha Tuzilishi

```
src/
├── components/
│   ├── ui/                 # Asosiy UI komponentlar
│   ├── forms/              # Form komponentlar
│   ├── layout/             # Layout komponentlar
│   └── features/           # Xususiy komponentlar
├── pages/                  # Sahifa komponentlar
├── hooks/                  # Maxsus hooklar
├── store/                  # State management
├── services/               # API xizmatlar
├── utils/                  # Yordamchi funksiyalar
├── types/                  # TypeScript turlari
├── constants/              # Konstantalar
└── assets/                 # Statik fayllar
```

## 🛠️ O'rnatish va Ishlatish

### Talablar
- Node.js 18+ 
- npm yoki yarn

### O'rnatish
```bash
# Repositoryni klonlash
git clone https://github.com/your-username/learnup-web-platform.git
cd learnup-web-platform

# Bog'liqliklarni o'rnatish
npm install

# Development serverini ishga tushirish
npm run dev

# Production build
npm run build

# Buildni ko'rish
npm run preview
```

### Mavjud Scriptlar
- `npm run dev` - Development serverini ishga tushirish
- `npm run build` - Production build yaratish
- `npm run preview` - Build natijasini ko'rish
- `npm run lint` - ESLint bilan kodni tekshirish
- `npm run format` - Prettier bilan kodni formatlash
- `npm run type-check` - TypeScript tiplarini tekshirish

## 🎯 Asosiy Xususiyatlar

### 👥 Foydalanuvchilar uchun
- **Ro'yxatdan o'tish va kirish** - Xavfsiz autentifikatsiya
- **Kurslarni ko'rish** - Kategoriyalar bo'yicha filtrlash va qidirish
- **Kurs tafsilotlari** - Batafsil ma'lumot va sharhlar
- **O'qish interfeysi** - Video player va progress kuzatish
- **Testlar** - Bilimlarni tekshirish
- **Sertifikatlar** - Tugatilgan kurslar uchun sertifikatlar
- **Profil boshqaruvi** - Shaxsiy ma'lumotlar va sozlamalar

### 👨‍🏫 O'qituvchilar uchun
- **Kurs yaratish** - Interaktiv kurslar yaratish
- **Kontent boshqaruvi** - Video, matn va testlar qo'shish
- **Talabalar kuzatish** - Progress va natijalarni ko'rish
- **Analitika** - Kurs statistikalarini ko'rish

### 👨‍💼 Adminlar uchun
- **Tizim boshqaruvi** - Foydalanuvchilar va kurslarni boshqarish
- **Analitika** - Platforma statistikalarini ko'rish
- **Sozlamalar** - Tizim sozlamalarini boshqarish

## 🎨 Komponentlar

### Asosiy UI Komponentlar
- **Button** - Turli variantlar va o'lchamlar
- **Input** - Form maydonlari
- **Card** - Kontent kartochkalari
- **Modal** - Dialog oynalar
- **Toast** - Bildirishnomalar

### Layout Komponentlar
- **Navbar** - Yuqori navigatsiya paneli
- **Sidebar** - Yon panel navigatsiya
- **Footer** - Pastki panel
- **Layout** - Asosiy layout struktura

## 🔧 Konfiguratsiya

### Environment Variables
```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=LearnUp
VITE_APP_VERSION=1.0.0
```

### Tailwind CSS
Loyihada maxsus ranglar va animatsiyalar bilan kengaytirilgan Tailwind CSS ishlatiladi.

### TypeScript
Qat'iy rejimda ishlaydi, barcha komponentlar to'liq tiplangan.

## 📱 Responsive Dizayn

Platforma barcha qurilmalarda yaxshi ishlaydi:
- **Mobile** (320px+)
- **Tablet** (768px+)
- **Desktop** (1024px+)
- **Large Desktop** (1280px+)

## 🚀 Performance

- **Code Splitting** - Sahifalar bo'yicha kod ajratish
- **Lazy Loading** - Rasmlar va komponentlarni kech yuklash
- **Memoization** - React.memo va useMemo ishlatish
- **Bundle Optimization** - Vite orqali optimallashtirilgan build

## 🔒 Xavfsizlik

- **XSS Protection** - Barcha foydalanuvchi kiritishlari tozalangan
- **CSRF Protection** - Token asosida himoya
- **Input Validation** - Zod orqali kuchli validatsiya
- **Secure Headers** - Xavfsizlik headerlari

## 🧪 Testing

- **Unit Tests** - Komponentlar uchun testlar
- **Integration Tests** - API integratsiyasi testlari
- **E2E Tests** - Foydalanuvchi oqimi testlari

## 📈 Monitoring

- **Error Tracking** - Xatoliklarni kuzatish
- **Performance Monitoring** - Ishlash ko'rsatkichlarini kuzatish
- **Analytics** - Foydalanuvchi harakatlarini kuzatish

## 🤝 Hissa Qo'shish

1. Repositoryni fork qiling
2. Feature branch yarating (`git checkout -b feature/amazing-feature`)
3. O'zgarishlarni commit qiling (`git commit -m 'Add amazing feature'`)
4. Branchga push qiling (`git push origin feature/amazing-feature`)
5. Pull Request yarating

## 📄 Litsenziya

Bu loyiha MIT litsenziyasi ostida tarqatiladi. Batafsil ma'lumot uchun [LICENSE](LICENSE) faylini ko'ring.

## 📞 Aloqa

- **Email**: adham29.09.2004@gmail.com
- **Telefon**: +998 (93 306 09 29)
- **Manzil**: Toshkent shahri, O'zbekiston

## 🙏 Minnatdorchilik

- [Mohirdev.uz](https://mohirdev.uz) - Dizayn ilhomlanishi uchun
- [React](https://reactjs.org) - Frontend framework
- [Tailwind CSS](https://tailwindcss.com) - CSS framework
- [Vite](https://vitejs.dev) - Build tool

---

**LearnUp** - Zamonaviy ta'lim platformasi 🚀
