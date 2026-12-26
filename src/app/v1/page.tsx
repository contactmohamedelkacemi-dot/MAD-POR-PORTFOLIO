import { site } from "@/data/site";
import Hero from "@/sections/hero";
import Projects from "@/sections/projects";
import Contact from "@/sections/contact";
import Stack from "@/sections/stack";
import { About, Services, Process, Timeline } from "@/sections/content";
import MotionLayer from "@/components/motion-layer";

export default function Home() {
  return <>
    <div className="scroll-progress" aria-hidden="true" />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container header-inner"><a className="brand" href="#top" aria-label="Mad, back to top">{site.brand.toUpperCase()}<span>✳</span></a><nav aria-label="Primary navigation"><a href="#about">About</a><a href="#stack">Skills</a><a href="#projects">Projects</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a className="header-cta" href="#contact">LET’S TALK <span aria-hidden="true">↗</span></a></div></header>
    <main id="main"><Hero /><div className="signal-strip" aria-label={site.signalWords.join(', ')}><div className="signal-track" aria-hidden="true">{[0, 1].map(copy => <span key={copy}>{site.signalWords.map(word => <span key={word}>{word} <b>✳</b></span>)}</span>)}</div></div><About /><Stack /><Projects /><Services /><Process /><Timeline /><Contact /></main>
    <footer className="site-footer"><div className="container footer-inner"><a href="#top" className="footer-brand">{site.brand.toUpperCase()}<span>✳</span></a><p>{site.name} · {site.role}</p><a href={site.url}>{site.domain}</a><small>© {new Date().getFullYear()} {site.name}</small></div></footer>
    <MotionLayer />
  </>;
}
