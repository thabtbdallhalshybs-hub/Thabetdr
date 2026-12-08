# CLAUDE.md — موقع د. أمجد الصهيبي (Next.js)
المكدس: Next.js 15 (App Router) + React 19 + TypeScript + three + @react-three/fiber. عربي RTL، الجوال أولاً.
البنية: lib/site.config.ts (كل البيانات) · lib/anatomy.ts, geometry.ts, hooks.ts · components/scene-context.tsx (حالة المشهد) · components/three/* (Canvas, ToothModel, JawModel, CameraController, Particles) · components/Experience.tsx (مراقب الأقسام) · الأقسام التفاعلية · app/api/request/route.ts (واجهة خلفية).
قواعد دائمة: لا اختلاق لبيانات العيادة/المؤهلات/التقييمات؛ لا نجاح قبل استجابة فعلية؛ الإرسال ≠ تأكيد الموعد؛ الأسرار على الخادم فقط (.env.example)؛ لا localStorage لبيانات صحية؛ احترم prefers-reduced-motion؛ لا ملف ضخم واحد ولا تكرار.
أوامر: npm install · npm run dev · npm run typecheck · npm run build.
عند الاستئناف: اقرأ PROJECT_STATE.md ثم TASKS.md وافحص الملفات قبل افتراض الاكتمال. لا تعِد البناء من الصفر.
