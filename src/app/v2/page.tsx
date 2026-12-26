import { site } from "@/data/site";
import Signal from "@/components/signal";
import MotionLayer from "@/components/motion-layer";
import Gallery from "@/components/gallery";
import { ArrowLink, SocialLinks } from "@/components/ui";
import { About, Services, Process, Timeline } from "@/sections/content";
import Stack from "@/sections/stack";
import Contact from "@/sections/contact";
import "./poster.css";

export default function Poster(){
  const [first,...last]=site.name.split(" ");
  return <div className="poster">
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="scroll-progress" aria-hidden="true"/>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href="#top">{site.brand.toUpperCase()}<span>✳</span></a>
      <nav aria-label="Primary"><a href="#projects">Work</a><a href="#about">About</a><a href="#stack">Skills</a><a href="#contact">Contact ↗</a></nav>
      <span className="micro">{site.location}</span>
    </div></header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="poster-name">
        <Signal/>
        <div className="container cover">
          <div className="byline micro"><span className="status"><span className="status-dot"/>{site.availability}</span><span>{site.role}</span></div>
          <h1 id="poster-name">{first} <i>{last.join(" ")}<span>.</span></i></h1>
          <div className="cover-copy">
            <p>{site.intro}</p>
            <div className="hero-actions"><ArrowLink href="#projects">View Projects</ArrowLink><ArrowLink href={site.resume} secondary download>Download CV</ArrowLink></div>
          </div>
          <div className="hero-bottom"><SocialLinks/><a href="#projects" className="micro">Work ↓</a></div>
        </div>
      </section>
      <section id="projects" className="section container" aria-labelledby="work-title">
        <h2 id="work-title">Selected work <sup>({site.projects.length})</sup></h2>
        {site.projects.map((p,i)=><details key={p.slug} className="case" open={i===0}>
          <summary><span className="micro">{p.number}</span>{p.title}<small className="micro">{p.category}</small></summary>
          <div className="spread">
            <Gallery images={[p.image,...p.screens]} alt={p.imageAlt} views={p.views}/>
            <div>
              <p>{p.problem}</p><p>{p.solution}</p>
              <ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>
              <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
              {p.live.startsWith("https://") && <a href={p.live}>Live ↗</a>}
              {p.source.startsWith("https://") && <a href={p.source}>Code ↗</a>}
            </div>
          </div>
        </details>)}
      </section>
      <About/><Stack/><Services/><Process/><Timeline/><Contact/>
    </main>
    <footer className="container footer-inner"><a href="#top">↑ {site.brand}</a><a href={site.url}>{site.domain}</a><small>© {new Date().getFullYear()} {site.name}</small></footer>
    <MotionLayer/>
  </div>
}
