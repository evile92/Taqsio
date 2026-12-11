# Taqsio

<div align="center">

<img src="public/logo.png" alt="Taqsio Logo" width="160" />

![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-5.0-purple?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Ready-green?style=for-the-badge&logo=pwa&logoColor=white)

**تطبيق طقس بسيط وخفيف بتصميم عصري وسماء متغيرة ليلاً ونهاراً**  
*A clean, lightweight weather app with dynamic day & night skies.*

</div>

---

## نظرة عامة | Overview

**Taqsio** هو تطبيق ويب تقدمي (PWA) خفيف ومخصص لمتابعة حالة الطقس بوضوح وبساطة، مع سماء ديناميكية تتغير تلقائياً حسب وقت المدينة وحالة الجو (نجوم وهلال ليلاً، شمس ساطعة أو سحب أو أمطار أو ثلوج نهاراً وليلاً)، ودعم كامل للغتين العربية والإنجليزية من داخل الإعدادات.

---

## الميزات الرئيسية | Key Features

* **سماء حية متغيرة ليلاً ونهاراً:** خلفية جوية تتفاعل مع الطقس الفعلي ووقت المدينة المحلي، مع أيقونات طقس متدرجة وناعمة.
* **الطقس الحالي:** عرض درجة الحرارة الحالية، الحرارة المحسوسة، والدرجتين العظمى والصغرى.
* **توقعات 24 ساعة:** شريط أفقي سلس يعرض درجات الحرارة والأيقونات ونسبة هطول الأمطار ساعة بساعة.
* **توقعات 10 أيام:** قائمة واضحة بدرجات الحرارة العظمى والصغرى وحالة الطقس لعشرة أيام.
* **الظروف الحالية المفصلة:**
  * الرياح مع السرعة والاتجاه على البوصلة
  * الرطوبة مع نقطة الندى ومقياس بصري
  * مؤشر الأشعة فوق البنفسجية (UV Index)
  * الضغط الجوي بوحدة مليبار
  * بطاقة الشروق والغروب مع مسار الشمس وموقعي الفجر والغسق
* **تفاصيل الساعات:** تبويبات للتبديل السريع بين الأمطار والرياح والرطوبة خلال الـ 12 ساعة القادمة.
* **البحث الذكي وتحديد الموقع:** بحث فوري عن المدن عبر Open-Meteo Geocoding API، مع حفظ المدن المفضلة والأخيرة ودعم GPS.
* **إعدادات داخلية نظيفة:** التبديل بين العربية (`RTL`) والإنجليزية (`LTR`) ووحدات القياس (`°C / km/h` أو `°F / mph`) وتحديث البيانات دون ازدحام الشاشة الرئيسية.

---

## التقنيات المستخدمة | Tech Stack

| التقنية | الاستخدام |
| :--- | :--- |
| **React 18** | بناء واجهة المستخدم وإدارة الحالة |
| **Vite 5** | بيئة التطوير وبناء نسخة الإنتاج |
| **TailwindCSS 3** | تنسيق الواجهة والأنماط المتجاوبة |
| **Lucide React** | أيقونات الواجهة |
| **Open-Meteo API** | جلب بيانات الطقس والتوقعات والبحث عن المدن |

---

## هيكلة المشروع | Project Structure

```text
Mizaji-qpp/
├── public/
│   ├── manifest.json          # إعدادات تطبيق الـ PWA
│   ├── sw.js                  # Service Worker للتخزين المؤقت
│   ├── logo.png               # شعار Taqsio الرسمي
│   ├── favicon.png            # أيقونة المتصفح (64x64)
│   ├── apple-touch-icon.png   # أيقونة أجهزة Apple (180x180)
│   ├── icon-192.png           # أيقونة التطبيق (192x192)
│   ├── icon-512.png           # أيقونة التطبيق (512x512)
│   └── icon-maskable-512.png  # أيقونة PWA المتكيفة (512x512)
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.jsx
│   │   │   └── SettingsModal.jsx
│   │   ├── location/
│   │   │   └── LocationSearchModal.jsx
│   │   └── weather/
│   │       ├── DailyForecastGrid.jsx
│   │       ├── HeroWeather.jsx
│   │       ├── HourlyDetailsCard.jsx
│   │       ├── HourlyForecastList.jsx
│   │       ├── WeatherIcon.jsx
│   │       ├── WeatherMetricsGrid.jsx
│   │       └── WeatherScene.jsx
│   ├── constants/
│   │   └── translations.js
│   ├── hooks/
│   │   ├── useLocation.js
│   │   └── useWeather.js
│   ├── utils/
│   │   └── weatherHelpers.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── package.json
```

---

## التثبيت والتشغيل | Installation & Setup

```bash
npm install
npm run dev
```

لإنشاء نسخة الإنتاج:

```bash
npm run build
```

---

## الترخيص | License

هذا المشروع مرخص تحت رخصة **MIT License**.
