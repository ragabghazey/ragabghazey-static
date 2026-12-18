// One stylesheet per page. React hoists the <link> into <head> in the exported
// HTML, so it loads before first paint like a static link would.
export default function PageStyle({ href }: { href: string }) {
  return <link rel="stylesheet" href={href} precedence="page" />;
}
