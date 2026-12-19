import type { Metadata } from "next";
import PageStyle from "@/components/PageStyle";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "دراسة حالة: منصة بيانات بـ150 ألف منتج",
  description: "دراسة حالة لعميل (بدون ذكر الهوية): بناء قاعدة بيانات منتجات بأكثر من 150 ألف صنف — استخراج قابل للاستئناف، تنظيف وتوحيد، وإزالة تكرار.",
  alternates: { canonical: "https://ragabghazey.com/work/data-platform/" },
  openGraph: {
    type: "article",
    url: "https://ragabghazey.com/work/data-platform/",
    title: "دراسة حالة: منصة بيانات بـ150 ألف منتج",
    description: "من كتالوج منتشر على آلاف الصفحات إلى قاعدة بيانات واحدة نظيفة قابلة للتحديث.",
    images: [{ url: "https://ragabghazey.com/images/og-image.png", width: 1200, height: 630 }],
  },
};

export default function CaseDataPlatformPage() {
  return (
    <>
      <PageStyle href="/css/page-base.css" />
      <Nav langSwitch={false} />

      <div className="wrap">
        <a href="/#portfolio" className="back">→ العودة للأعمال</a>

        <span className="eyebrow">دراسة حالة · مشروع عميل (بدون ذكر الهوية)</span>
        <h1>منصة بيانات منتجات — أكثر من 150 ألف صنف</h1>
        <p className="lede">
          بناء قاعدة بيانات منتجات كاملة من مصدر عام ضخم: استخراج قابل للاستئناف بمعدل حظر صفر،
          ثم تنظيف وتوحيد وإزالة تكرار، وتسليم جاهز للربط بنظام العميل.
        </p>

        <div className="callout">
          <b>ملاحظة:</b> هذه دراسة حالة لمشروع عميل، ولذلك لا تتضمن اسم العميل ولا المصدر
          ولا أي بيانات خاصة. المعروض هنا هو نطاق العمل والأسلوب التقني والنتيجة فقط.
        </div>

        <h2>المشكلة</h2>
        <p>
          العميل كان محتاج كتالوج منتجات كامل لتحليل السوق والأسعار. البيانات كانت متاحة للعموم
          لكنها <b>منتشرة على عشرات الآلاف من الصفحات</b>، كل صفحة فيها جزء من المعلومة.
        </p>
        <ul>
          <li>الجمع اليدوي مستحيل عملياً على هذا الحجم</li>
          <li>المحاولات السابقة كانت تتوقف بعد ساعات وتبدأ من الصفر</li>
          <li>الحلول المعتمدة على بروكسيات مكلفة وغير مستقرة</li>
        </ul>

        <h2>الحل</h2>
        <p>نظام استخراج مصمَّم ليشتغل لأيام متواصلة بدون تدخل:</p>
        <ul>
          <li><b>استئناف بعد الانقطاع:</b> يسجّل تقدّمه أولاً بأول، فالتوقف لأي سبب يكمل من نفس النقطة بدل إعادة كل شيء</li>
          <li><b>التحكم في وتيرة الطلبات بدل البروكسيات:</b> فواصل زمنية محسوبة بين الطلبات حقّقت <b>معدل حظر صفر</b> — وهذا أرخص وأكثر استقراراً من شراء بروكسيات</li>
          <li><b>فصل الاستخراج عن المعالجة:</b> الخام يُحفظ كما هو، والتنظيف يعمل عليه لاحقاً، فأي تعديل في قواعد التنظيف لا يستدعي إعادة الاستخراج</li>
        </ul>

        <h2>المعالجة</h2>
        <p>الاستخراج هو نصف الشغل فقط؛ البيانات الخام لا تصلح للاستخدام مباشرة:</p>
        <ul>
          <li><b>التوحيد:</b> صيغ الأسعار والوحدات والتصنيفات تُردّ إلى شكل واحد</li>
          <li><b>إزالة التكرار:</b> المنتج الواحد قد يظهر بعدة صيغ للاسم — يُكشف ويُدمج بدل أن يُحسب مرتين</li>
          <li><b>التحقق:</b> السجلات الناقصة أو غير المنطقية تُعلَّم بدل أن تمرّ بصمت</li>
          <li><b>البنية:</b> جداول مفهرسة للبحث السريع، مع تصدير جاهز للاستخدام</li>
        </ul>

        <div className="stats">
          <div className="stat"><div className="n">150K+</div><div className="l">سجل في القاعدة</div></div>
          <div className="stat"><div className="n">0%</div><div className="l">معدل الحظر</div></div>
          <div className="stat"><div className="n">قابل للاستئناف</div><div className="l">بعد أي انقطاع</div></div>
        </div>

        <h2>النتيجة</h2>
        <p>
          العميل استلم قاعدة بيانات واحدة نظيفة بدل آلاف الصفحات، <b>قابلة للتحديث بإعادة تشغيل
          واحدة</b> بدل إعادة بناء من الصفر. ونفس الأسلوب طُبّق بعدها على مجالات أخرى — قواعد
          بيانات دوائية وكتالوجات بقالة بالباركود وأدلة منشآت.
        </p>

        <h2>المكدس التقني</h2>
        <div className="stack">
          <span className="chip">Python</span>
          <span className="chip">Rate limiting</span>
          <span className="chip">Resumable jobs</span>
          <span className="chip">Pandas</span>
          <span className="chip">PostgreSQL</span>
          <span className="chip">CSV / Excel export</span>
        </div>

        <div className="end">
          <p>محتاج قاعدة بيانات من مصدر منتشر؟</p>
          <a href="/#contact" className="btn btn-primary">
            <i className="fas fa-paper-plane"></i> ابدأ مشروع
          </a>
        </div>
      </div>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
