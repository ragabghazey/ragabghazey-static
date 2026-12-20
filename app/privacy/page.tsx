import type { Metadata } from "next";
import PageStyle from "@/components/PageStyle";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية — ما الذي يُجمع عند زيارة الموقع، ولماذا، ولكم من الوقت يُحتفظ به.",
  alternates: { canonical: "https://ragabghazey.com/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageStyle href="/css/privacy.css" />
      <Nav langSwitch={false} />

      <div className="wrap">
        <a href="/" className="back">→ العودة للموقع</a>

        <h1>سياسة الخصوصية</h1>
        <p className="updated">آخر تحديث: ٩ سبتمبر ٢٠٢٦</p>

        <p>
          هذا موقع شخصي لعرض أعمالي. لا يستخدم Google Analytics ولا أي أداة تتبّع تابعة لطرف ثالث،
          ولا يضع ملفات تعريف ارتباط (كوكيز) للتتبّع. كل ما يُسجَّل يبقى على خادمي، ولا يُباع
          ولا يُشارَك مع أي جهة.
        </p>

        <h2>ما الذي يُسجَّل عند زيارتك</h2>
        <div className="scroll">
          <table>
            <thead>
            <tr><th>البيان</th><th>لماذا</th><th>مدة الاحتفاظ</th></tr>
            </thead>
            <tbody>
            <tr><td>عنوان IP</td><td>معرفة الزيارات المتكررة والحماية من إساءة الاستخدام</td><td><b>90 يوماً</b> ثم يُمحى</td></tr>
            <tr><td>الدولة والمدينة</td><td>معرفة من أين يأتي الزوار</td><td>حتى 400 يوم</td></tr>
            <tr><td>الجهاز والمتصفح ولغته</td><td>تحسين عرض الموقع</td><td>حتى 400 يوم</td></tr>
            <tr><td>الصفحة والمصدر الذي جئت منه</td><td>معرفة المحتوى المفيد</td><td>حتى 400 يوم</td></tr>
            <tr><td>مدة بقائك ومقدار تمريرك للصفحة</td><td>معرفة ما إذا كان المحتوى يُقرأ</td><td>حتى 400 يوم</td></tr>
            <tr><td>ضغطك على روابط مثل واتساب أو السيرة الذاتية</td><td>معرفة ما يبحث عنه الزوار</td><td>حتى 400 يوم</td></tr>
          </tbody>
          </table>
        </div>

        <div className="note">
          عنوان الـ IP هو البيان الوحيد الذي يمكن أن يشير إلى شخص بعينه، ولذلك له أقصر مدة احتفاظ:
          يُمحى تلقائياً بعد 90 يوماً، وتبقى الزيارة نفسها مسجَّلة بدونه.
        </div>

        <h2>نموذج التواصل</h2>
        <p>
          عندما ترسل رسالة عبر النموذج، أحتفظ بالاسم والبريد الإلكتروني والموضوع ونص الرسالة
          وعنوان IP الذي أُرسلت منه، لأتمكن من الرد عليك وللحماية من الرسائل المزعجة.
          تصلني الرسالة أيضاً على بريدي عبر خدمة إرسال البريد.
        </p>

        <h2>ما لا يحدث هنا</h2>
        <ul>
          <li>لا توجد كوكيز للتتبّع أو الإعلانات.</li>
          <li>لا تُشارَك بياناتك مع مُعلنين أو شركات تحليلات.</li>
          <li>لا يُرسَل عنوانك إلى أي خدمة خارجية — تحديد الدولة والمدينة يتم من قاعدة بيانات على الخادم نفسه.</li>
        </ul>

        <h2>حقوقك</h2>
        <p>
          يمكنك أن تطلب معرفة ما هو مسجَّل عنك أو حذفه، بمراسلتي على{" "}
          <a href="mailto:contact@ragabghazey.com">contact@ragabghazey.com</a>.
          سأستجيب خلال مدة معقولة. إذا كنت تزور الموقع من داخل الاتحاد الأوروبي، فالأساس القانوني
          للتسجيل أعلاه هو المصلحة المشروعة في تشغيل الموقع وحمايته وفهم استخدامه.
        </p>
      </div>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
