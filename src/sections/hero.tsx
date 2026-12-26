import { site } from "@/data/site";
import { ArrowLink, SocialLinks } from "@/components/ui";
import Signal from "@/components/signal";

export default function Hero(){
  return <section id="top" className="hero" aria-labelledby="hero-title">
    <div className="hero-grid" aria-hidden="true"/>
    <div className="container hero-inner">
      <div className="stage">
        <div className="identity">
          <p className="status"><span className="status-dot"/>{site.availability}</p>
          <h1 id="hero-title">
            <svg viewBox="0 0 463 180" role="img" aria-label={site.brand} fill="currentColor">
              <path d="M0 180V0H55L77 85 100 0H154V180H114V78L90 180H64L40 78V180Z"/>
              <path fillRule="evenodd" d="M161 180L199 0H258L296 180H250L245 148H211L206 180ZM216 112H240L228 36Z"/>
              <path fillRule="evenodd" d="M304 0H369Q429 0 429 61V119Q429 180 369 180H304ZM350 39V141H363Q383 141 383 119V61Q383 39 363 39Z"/>
              <circle cx="449" cy="166" r="14" fill="var(--accent)"/>
            </svg>
            {site.name}
          </h1>
          <p className="role">{site.role}</p>
        </div>
        <Signal/>
        <div className="pitch">
          <p>{site.intro}</p>
          <div className="hero-actions"><ArrowLink href="#projects">View Projects</ArrowLink><ArrowLink href={site.resume} secondary download>Download CV</ArrowLink></div>
        </div>
      </div>
      <div className="hero-bottom"><SocialLinks/><a className="scroll-note" href="#about">Scroll to explore <span aria-hidden="true">↓</span></a><span className="location">◎ &nbsp; {site.location}</span></div>
    </div>
  </section>;
}
