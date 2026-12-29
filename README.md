# قهوة فيشاوي القاهرة — Fishawy Cairo Coffee

React + TypeScript + Vite + Tailwind.

```bash
npm install
npm run dev      # تشغيل محلي
npm run build    # بناء النسخة النهائية في dist/
```

## أين أعدّل؟
- `src/shared/contactInfo.ts` — رقم الهاتف/واتساب والإيميل (مكان واحد لكل الموقع).
- `src/shared/socials.ts` — روابط السوشيال ولينك الخريطة.
- `src/shared/heroConfig.ts` — فيديو الهيرو (اختياري).
- `src/shared/heritage.tsx` — الزخارف التراثية (العقد، الفاصل، شريط الأروقة).
- `src/index.css` — نقشة المشربية `.pattern-star` وألوان الهوية.
- `src/i18n/locales/*/translation.json` — كل النصوص (عربي/إنجليزي).
- `src/shared/menu-data/menuData.ts` — المنيو والأسعار.
- `src/assets/images/` — الصور (بصيغة WebP، وتُربط من `src/assets/images.ts`).

## الأنيميشن
- `src/shared/motion/` — سكرول ناعم (Lenis)، شريط تقدّم، ظهور الكلمات، شريط نصوص متحرك.
- `src/shared/Routes/AllRoutes.tsx` — ستارة الانتقال بين الصفحات.
- الحركة بتتقلّل تلقائيًا لمن يفعّل "تقليل الحركة" في نظامه.
- مكتبة جديدة: `lenis` → شغّل `npm install` بعد استبدال الملفات.

## الخلفيات والانتقالات (المرحلة 2)
- `src/shared/motion/GoldDust.tsx` — ذرات ذهبية طايرة (Canvas).
- `src/shared/motion/AuroraBg.tsx` — بقع ضوء نحاسية/فيروزية بتتحرك ببطء.
- `src/shared/motion/PatternParallax.tsx` — نقشة المشربية بتتحرك مع السكرول.
- `src/shared/motion/BannerFX.tsx` — فينييت + ذرات + نقشة على بانرات الصفحات.
- `src/shared/motion/CursorGlow.tsx` / `Magnetic.tsx` — هالة تتبع الماوس وزرار مغناطيسي.
- `src/shared/Routes/AllRoutes.tsx` — انتقال بين الصفحات بـ 5 شرائط + تحميل مسبق للصفحات.
- `src/index.css` — `.grain` حبيبات ورق خفيفة فوق الموقع.

## الهيرو
- الفنجان والعقد: `src/pages/Landing page/components/CoffeePour.tsx` (اللوجو على الفنجان من `src/assets/images/fishawy_sign.webp`).

## الدارك مود والأداء
- `src/index.css` — ألوان الدارك مود، `color-scheme: dark` للتاريخ/الوقت، السكرول بألوان الهوية، وانتقال ناعم عند تبديل الثيم (`.theme-switching`).
- الذرات الذهبية بتقلّل عددها تلقائيًا على الموبايل والأجهزة الضعيفة وبتقف لما التاب يتخبّى.
- أي رابط غير موجود بيرجّع للرئيسية.

## شاشة الافتتاح وقسم الحكاية
- `src/pages/Landing page/components/Intro.tsx` — جملة افتتاحية + زرار "شوف الحكاية" (بتظهر مرة واحدة في الجلسة على الصفحة الرئيسية).
- `src/pages/Landing page/components/StorySection.tsx` — رحلة الحكاية (3 فصول). نصوصها في ملفات الترجمة: `intro_*` و`story*` — راجعها وعدّلها بكلامك.

## الأداء والموبايل
- `src/shared/perf.ts` — أدوات (الموبايل / إيقاف الأنيميشن خارج الشاشة).
- الأنيميشن المتكرر (الخلفيات، النجوم، الشريط، البخار) بقى CSS خفيف وبيقف خارج الشاشة.
- على الموبايل: الذرات الذهبية والنجوم والحبيبات مقفولة، والسكرول الأصلي للنظام (من غير Lenis).
- `whileInView` كله بـ `amount: "some"` — الأقسام الطويلة كانت ما بتظهرش على الموبايل.
