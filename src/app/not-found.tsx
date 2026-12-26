import ArchPrint from "./v3/arch-print";
import { site } from "@/data/site";
import "./v3/press.css";
import "./not-found.css";

export const metadata = { title: "404 — Page not found | " + site.name };

export default function NotFound() {
  return <div className="press lost">
    <header className="sheet mast">
      <a href="/" className="press-brand">{site.brand.toUpperCase()}<sup>✳</sup></a>
      <small>Error 404</small>
    </header>
    <main className="sheet">
      <h1>Page not<br/><i>found.</i></h1>
      <ArchPrint missing />
      <div className="lost-links">
        <a href="/" className="round-link solid">← Back home</a>
        <a href="/#projects" className="round-link">View projects ↗</a>
      </div>
    </main>
    <footer className="sheet credits"><a href={site.url}>{site.domain}</a><a href="/#contact">Contact ↗</a></footer>
  </div>;
}
