import { site } from "@/data/site";
import ContactForm from "@/components/contact-form";
import Gallery from "@/components/gallery";
import type { ReactNode } from "react";
import "./press.css";

import Socials from "./socials";

function Label({n,children}:{n:string;children:string}){
  return <div className="folio"><span>({n})</span> {children}<span aria-hidden="true">✳</span></div>
}

export default function Press({art}:{art:ReactNode}){
  return <div className="press" id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="read-line" aria-hidden="true"/>
    <header className="sheet mast">
      <a href="#top" className="press-brand">{site.brand.toUpperCase()}<sup>✳</sup></a>
      <nav aria-label="Main"><a href="#projects">Work</a><a href="#about">About</a><a href="#stack">Skills</a><a href="#services">Services</a></nav>
      <a className="round-link" href="#contact">Let’s talk ↗</a>
    </header>
    <main id="main">
      <section className="sheet splash" aria-labelledby="role">
        <div className="intro-type">
          <p className="nameplate">Hey, I’m {site.name} <span>✳</span></p>
          <h1 id="role" aria-label={site.role}>Full-stack<br/><i>web</i> developer<span>.</span></h1>
        </div>
        {art}
        <div className="lead">
          <p>{site.intro}</p>
          <div><a href="#projects" className="round-link solid">View Projects ↓</a><a href={site.resume} download>Download CV ↗</a></div>
        </div>
        <div className="credits"><span>● &nbsp;{site.availability}</span><span>Based in {site.location}</span><Socials/></div>
      </section>
      <div aria-hidden="true" className="tape"><div>{[...site.signalWords,...site.signalWords].map((word,i)=><span key={i}>{word} ✳ </span>)}</div></div>
      <section className="sheet chapter portfolio" id="projects">
        <Label n="01">Project archive</Label>
        <h2>Selected <i>work.</i></h2>
        <div className="pile">{site.projects.map((p,i)=>
          <article className="print-sheet" id={p.slug} key={p.slug} style={{top:30+i*20}}>
            <div className="sheet-text">
              <small>{p.number} / {p.category}</small>
              <h3>{p.title}</h3>
              <p>{p.problem}</p><p>{p.solution}</p>
              <ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>
              <small>{p.stack.join(" · ")}</small>
              {p.live.startsWith("https://") && <a href={p.live}>Live ↗</a>}
              {p.source.startsWith("https://") && <a href={p.source}>Code ↗</a>}
            </div>
            <Gallery images={[p.image,...p.screens]} alt={p.imageAlt} views={p.views}/>
          </article>)}</div>
      </section>
      <section className="ink-block" id="about">
        <div className="sheet chapter">
          <Label n="02">About me</Label>
          <div className="profile">
            <div className="stamp" aria-hidden="true">{site.brand.toUpperCase()}<sup>✳</sup></div>
            <div><h2>Hi, I’m <i>{site.brand}.</i></h2>{site.about.map(t=><p key={t}>{t}</p>)}</div>
          </div>
        </div>
      </section>
      <section className="sheet chapter" id="stack">
        <Label n="03">Skills & tools</Label>
        <h2>Inside my <i>stack.</i></h2>
        <div className="cabinet">{site.stack.map((s,i)=>
          <details key={s.group} name="tools" open={i===0}>
            <summary><small>0{i+1}</small>{s.group}</summary>
            <div><p>{s.detail}</p><ul>{s.items.map(t=><li key={t}>{t}</li>)}</ul></div>
          </details>)}</div>
      </section>
      <section id="services" className="sheet chapter offers">
        <Label n="04">Services</Label>
        <h2>What I <i>build.</i></h2>
        <div className="tickets">{site.services.map((s,i)=>
          <a key={s.title} href="#contact"><small>0{i+1} / 06</small>
          <span aria-hidden="true">{["✺","⌘","▥","↔","✤","✣"][i]}</span>
          <h3>{s.title}</h3><p>{s.detail}</p></a>)}</div>
      </section>
      <section className="ink-block" id="process">
        <div className="sheet chapter">
          <Label n="05">Process</Label>
          <div className="journey">
            <h2>Idea<br/> to <i>launch.</i></h2>
            <ol>{site.process.map(p=><li key={p.step}><small>{p.step}</small><h3>{p.title}</h3><p>{p.detail}</p></li>)}</ol>
          </div>
        </div>
      </section>
      <section className="sheet chapter" id="journey">
        <Label n="06">Experience & education</Label>
        <h2>Field <i>notes.</i></h2>
        {site.timeline.map(t=><article className="record" key={t.title}>
          <small>{t.period.startsWith("REPLACE_ME")? t.type : t.period}</small>
          <div><h3>{t.title}</h3><p>{t.place}</p></div><p>{t.detail}</p>
        </article>)}
      </section>
      <section className="letter" id="contact">
        <div className="sheet chapter">
          <Label n="07">Contact</Label>
          <h2>Let’s <i>talk.</i> ↘</h2>
          <div className="postcard">
            <div><a href={"mailto:"+site.email}>{site.email}</a><Socials/></div>
            <ContactForm/>
          </div>
        </div>
      </section>
    </main>
    <footer className="sheet credits"><span>© {new Date().getFullYear()} {site.name}</span><a href={site.url}>{site.domain}</a><a href="#top">Top ↑</a></footer>
  </div>
}
