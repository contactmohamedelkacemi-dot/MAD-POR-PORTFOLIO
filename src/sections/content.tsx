import { site } from "@/data/site";
import { Eyebrow, SectionTitle } from "@/components/ui";

export function About() {
  return <section className="section about-section" id="about" aria-labelledby="about-title"><div className="container about-grid"><div className="about-aside reveal"><Eyebrow index="01">THE HUMAN BEHIND THE CODE</Eyebrow><div className="about-symbol" aria-hidden="true">M<span>✳</span></div><p>DEVELOPER BY TRADE.<br />BUILDER BY INSTINCT.</p></div><div className="about-copy reveal"><h2 id="about-title">Hi, I’m<br /><em>{site.brand}.</em></h2>{site.about.map(p => <p key={p}>{p}</p>)}<div className="about-principles"><span>ARCHITECTURE</span><span>SECURITY</span><span>PERFORMANCE</span><span>AUTOMATION</span></div></div></div></section>;
}

export function Services() {
  return <section className="section services-section" id="services" aria-labelledby="services-title"><div className="container"><SectionTitle id="services-title" index="04" label="WHAT I CAN BUILD">What I <em>build.</em></SectionTitle><div className="services-grid">{site.services.map((service, i) => <a href="#contact" className="service reveal" key={service.title}><span className="service-index">0{i + 1}</span><div><h3>{service.title}</h3><p>{service.detail}</p></div><span aria-hidden="true" className="service-arrow">↗</span></a>)}</div></div></section>;
}

export function Process() {
  return <section className="section process-section" id="process" aria-labelledby="process-title"><div className="container"><SectionTitle id="process-title" index="05" label="HOW I WORK">Idea to <em>launch.</em></SectionTitle><div className="process-grid">{site.process.map(item => <div className="process-step reveal" key={item.step}><span>{item.step}</span><div className="process-line" /><h3>{item.title}</h3><p>{item.detail}</p></div>)}</div></div></section>;
}

export function Timeline() {
  return <section className="section timeline-section" id="journey" aria-labelledby="timeline-title"><div className="container timeline-grid"><SectionTitle id="timeline-title" index="06" label="THE JOURNEY">Always<br /><em>building.</em></SectionTitle><div className="timeline-list">{site.timeline.map((item, i) => <article className="timeline-item reveal" key={i}><div className="timeline-meta"><span>{item.period.startsWith("REPLACE_ME") ? "" : item.period}</span><span>{item.type}</span></div><h3>{item.title}</h3><p className="timeline-place">{item.place}</p><p>{item.detail}</p></article>)}</div></div></section>;
}
