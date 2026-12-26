"use client";

import { useEffect, useRef, useState } from "react";
import Gallery from "@/components/gallery";
import { site } from "@/data/site";
import { Eyebrow } from "@/components/ui";

export default function Projects() {
  const [selected,setSelected]=useState(0);
  const list=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const cards=Array.from(list.current!.children);
    let observer: IntersectionObserver;
    function watch(){
      observer?.disconnect();
      const height=window.innerHeight;
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries) if(entry.isIntersecting) setSelected(cards.indexOf(entry.target));
      },{rootMargin:`-${height*.35}px 0px -${height*.55}px 0px`});
      cards.forEach(card=>observer.observe(card));
    }
    watch();
    window.addEventListener("resize",watch);
    return ()=>{observer.disconnect();window.removeEventListener("resize",watch)};
  },[]);
  return <section className="section work" id="projects" aria-labelledby="projects-title">
    <div className="container work-layout">
      <aside>
        <Eyebrow index="03">Work index</Eyebrow>
        <h2 id="projects-title">Selected <em>projects.</em></h2>
        <nav aria-label="Selected projects">
          {site.projects.map((p,i)=><a key={p.slug} href={"#"+p.slug} aria-current={i===selected?"location":undefined}>
            <span className="micro">{p.number}</span>{p.title}<span aria-hidden="true">↘</span>
          </a>)}
        </nav>
      </aside>
      <div ref={list}>
        {site.projects.map(p=><article id={p.slug} key={p.slug} className="case">
          <div className="micro flex justify-between"><span>{p.number} / {p.category}</span><span>Case study</span></div>
          <h3>{p.title}</h3>
          <Gallery images={[p.image,...p.screens]} alt={p.imageAlt} views={p.views}/>
          <div className="summary">
            <div><h4 className="micro">Problem</h4><p>{p.problem}</p></div>
            <div><h4 className="micro">Solution</h4><p>{p.solution}</p></div>
          </div>
          <p className="features">{p.features.join("  /  ")}</p>
          <div className="tags">{p.stack.map(tag=><span key={tag}>{tag}</span>)}
            {p.live.startsWith("https://") && <a href={p.live}>Live ↗</a>}
            {p.source.startsWith("https://") && <a href={p.source}>Code ↗</a>}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}