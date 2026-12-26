"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/ui";
import { site } from "@/data/site";

const marks: Record<string,string> = {
  React:"react", "Next.js":"nextdotjs", TypeScript:"typescript", "Tailwind CSS":"tailwind-css",
  Laravel:"laravel", PHP:"php", "Node.js":"nodedotjs", Python:"python", MySQL:"mysql",
  SQLite:"sqlite", Git:"git", GitHub:"github", Figma:"figma"
};

export default function Stack(){
  const [active,select]=useState(0);
  const group=site.stack[active];
  const row=100/site.stack.length;
  return <section className="section" id="stack" aria-labelledby="stack-title">
    <div className="container">
      <SectionTitle id="stack-title" label="Capabilities" index="02">My <em>stack.</em></SectionTitle>
      <div className="switchboard reveal">
        <div className="channels" role="group" aria-label="Skill groups">
          {site.stack.map(({group},i)=><button type="button" key={group} aria-pressed={i===active} aria-controls="tools" onClick={()=>select(i)}>
            <span className="micro">0{i+1}</span>{group}<span aria-hidden="true">●</span>
          </button>)}
        </div>
        <svg key={group.group} className="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {group.items.map((item,i)=>{
            const y=(i+.5)*100/group.items.length;
            return <path key={item} vectorEffect="non-scaling-stroke" d={`M0 ${row*(active+.5)} C50 ${row*(active+.5)} 50 ${y} 100 ${y}`}/>;
          })}
        </svg>
        <div id="tools" aria-live="polite" aria-atomic="true">
          <ul key={group.group}>{group.items.map((tool,i)=><li key={tool} style={{animationDelay:i*45+"ms"}}>
            {marks[tool] ? <i aria-hidden="true" style={{maskImage:"url(/marks/"+marks[tool]+".svg)"}}/> : <b aria-hidden="true">↔</b>}
            {tool}
          </li>)}</ul>
          <p>{group.detail}</p>
        </div>
      </div>
    </div>
  </section>
}