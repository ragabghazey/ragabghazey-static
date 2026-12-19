import PageStyle from "@/components/PageStyle";

// Header and footer for the article-style pages (service, case studies,
// privacy). Those pages use their own stylesheet, so this one is scoped to
// .ic-* classes and does not lean on style.css or main.js.

export function SiteHeader() {
  return (
    <>
      <PageStyle href="/css/inner-chrome.css" />
      <header className="ic-header">
        <div className="ic-inner">
          <a href="/" className="ic-logo" aria-label="الصفحة الرئيسية">
            Ragab<span>Ghazey</span>
          </a>
          <nav className="ic-nav" aria-label="القائمة">
            <a href="/#services">الخدمات</a>
            <a href="/#portfolio">أعمالي</a>
            <a href="/cv/">السيرة الذاتية</a>
          </nav>
          <a href="/#contact" className="ic-cta">
            <i className="fas fa-paper-plane"></i> تواصل معي
          </a>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="ic-footer">
      <div className="ic-inner ic-footer-inner">
        <div className="ic-footer-brand">
          <a href="/" className="ic-logo">
            Ragab<span>Ghazey</span>
          </a>
          <p>مطور منصات SaaS وأنظمة أعمال وأتمتة</p>
        </div>
        <nav className="ic-footer-links" aria-label="روابط">
          <a href="/">الرئيسية</a>
          <a href="/#services">الخدمات</a>
          <a href="/#portfolio">أعمالي</a>
          <a href="/cv/">السيرة الذاتية</a>
        </nav>
        <div className="ic-footer-contact">
          <a href="/whatsapp/" target="_blank" rel="noopener">
            <i className="fab fa-whatsapp"></i> واتساب
          </a>
          <a href="mailto:contact@ragabghazey.com">
            <i className="fas fa-envelope"></i> contact@ragabghazey.com
          </a>
        </div>
      </div>
      <div className="ic-inner ic-footer-bottom">
        <span>© 2026 رجب غازي. جميع الحقوق محفوظة.</span>
        <a href="/privacy/">سياسة الخصوصية</a>
      </div>
    </footer>
  );
}
