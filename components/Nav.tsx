import PageStyle from "@/components/PageStyle";

// The same header on every page. On the home page the links are in-page
// anchors; elsewhere they point back to the home page sections. The language
// switch only appears where the page has an English version (home, CV).
export default function Nav({
  home = false,
  langSwitch = true,
}: {
  home?: boolean;
  langSwitch?: boolean;
}) {
  const at = home ? "#" : "/#";
  return (
    <>
      <PageStyle href="/css/site-chrome.css" />
      <nav className="navbar" id="navbar">
        <div className="container">
          <a href={home ? "#home" : "/"} className="logo">
            <span className="logo-text">Ragab</span>
            <span className="logo-accent">Ghazey</span>
          </a>
          <ul className="nav-links" id="navLinks">
            <li><a href={home ? "#home" : "/"} data-translate="nav_home">الرئيسية</a></li>
            <li><a href={`${at}services`} data-translate="nav_services">الخدمات</a></li>
            <li><a href={`${at}portfolio`} data-translate="nav_portfolio">أعمالي</a></li>
            <li><a href={`${at}process`} data-translate="nav_process">إزاي بشتغل</a></li>
            <li><a href={`${at}testimonials`} data-translate="nav_testimonials">التقييمات</a></li>
            <li><a href="/cv/" data-translate="nav_cv">السيرة الذاتية</a></li>
            <li><a href={`${at}contact`} data-translate="nav_contact">تواصل معي</a></li>
          </ul>
          {langSwitch ? (
            <button className="lang-switcher" id="langSwitcher" aria-label="Switch language">
              <i className="fas fa-globe"></i>
              <span>English</span>
            </button>
          ) : (
            // Arabic-only page: an invisible placeholder keeps the links in the
            // same place as on the other pages.
            <span className="lang-switcher" aria-hidden="true" style={{ visibility: "hidden" }}>
              <i className="fas fa-globe"></i>
              <span>English</span>
            </span>
          )}
          <button className="nav-toggle" id="navToggle" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      {!home && <div className="navbar-spacer" aria-hidden="true" />}
    </>
  );
}
