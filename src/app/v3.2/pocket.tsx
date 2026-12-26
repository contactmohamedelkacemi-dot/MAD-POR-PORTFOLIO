"use client";

import {useState} from "react";
import {site} from "@/data/site";
import Terminal from "../v3/terminal";

export default function Pocket(){
  const [index,setIndex]=useState(0);
  const project=site.projects[index-1];
  const count=site.projects.length+1;
  function step(by:number){
    setIndex(i=>(i+by+count)%count);
  }
  return <div className="arch-print">
    <div className="pocket" role="group" aria-label="Pocket portfolio" onKeyDown={e=>{
      if (e.key==="ArrowLeft" || e.key==="ArrowRight"){
        e.preventDefault();
        step(e.key==="ArrowLeft"?-1:1);
      }
    }}>
      <svg viewBox="0 0 460 480" aria-hidden="true" strokeLinejoin="round">
        <defs>
          <pattern id="crt-raster" patternUnits="userSpaceOnUse" width="4" height="4">
            <rect width="4" height="1.2" fill="var(--paper)" opacity=".18"/>
          </pattern>
          <pattern id="shell-grain" patternUnits="userSpaceOnUse" width="5" height="5">
            <circle cx="2.5" cy="2.5" r="1.15" fill="currentColor"/>
          </pattern>
        </defs>
        <g stroke="currentColor" strokeWidth="4">
          <rect x="107" y="14" width="74" height="22" rx="6" fill="currentColor"/>
          <rect x="286" y="14" width="62" height="22" rx="6" fill="currentColor"/>
          <path d="M42 44Q42 29 57 29H404Q420 29 420 45V380Q420 456 341 456H58Q42 456 42 440Z" fill="currentColor" transform="translate(8 7)"/>
          <path d="M35 40Q35 24 51 24H400Q416 24 416 40V376Q416 449 337 449H51Q35 449 35 433Z" fill="url(#shell-grain)"/>
          <path d="M35 40Q35 24 51 24H393Q409 24 409 40V371Q409 440 334 440H51Q35 440 35 424Z" fill="var(--paper)"/>
          <path d="M36 49H409M72 24V48M371 24V48" stroke="currentColor"/>
          <path d="M61 76Q61 65 73 65H372Q384 65 384 76V227Q384 261 350 261H73Q61 261 61 249Z" fill="var(--paper)"/>
          <rect x="93" y="82" width="260" height="161" rx="6" fill="currentColor"/>
        </g>

        <circle cx="77" cy="117" r="5" fill="var(--yellow)" stroke="currentColor" strokeWidth="2" className="power-led"/>
        <g key={index} className="pocket-content">
          {project ? <>
            <rect x="97" y="86" width="252" height="153" fill="var(--paper)"/>
            <image href={project.image} x="97" y="102" width="252" height="136" preserveAspectRatio="xMidYMin meet"/>
            <rect x="97" y="86" width="252" height="18" fill="currentColor"/>
            <text x="107" y="99" fontFamily="monospace" fontWeight="bold" fontSize="12" fill="var(--paper)">{project.title}</text>
          </> : <>
            <text x="111" y="106" fontSize="13" fontFamily="monospace" fontWeight="bold" fill="var(--paper)">MAD_OS / console</text>
            <g transform="translate(42 48) scale(1.2)"><Terminal/></g>
          </>}
        </g>
        <rect x="94" y="83" width="258" height="159" fill="url(#crt-raster)"/>
        <path d="M94 83H238L165 242H94Z" fill="var(--paper)" opacity=".04"/>
        <text x="65" y="290" fill="currentColor" fontSize="21" fontWeight="1000" fontStyle="italic" letterSpacing="-1.5">MAD <tspan fontFamily="monospace" letterSpacing="2" fontSize="12">POCKET</tspan></text>
        <path d="M100 308H132V340H164V372H132V404H100V372H68V340H100Z" stroke="currentColor" strokeWidth="4" fill="currentColor"/>
        <circle cx="116" cy="356" r="11" fill="none" stroke="var(--paper)" strokeWidth="2"/>
        <path d="M110 325l6-7 6 7M110 386l6 7 6-7" fill="var(--paper)"/>
        <rect x="260" y="310" width="127" height="58" rx="29" fill="url(#shell-grain)" stroke="currentColor" strokeWidth="3" transform="rotate(-24 323 339)"/>
        <g transform="rotate(-28 348 408)" fill="currentColor">
          {[0,1,2,3,4].map(i=><rect key={i} x={315+i*13} y="389" width="6" height="35" rx="3"/>)}
        </g>
      </svg>
      <button className="back" aria-label="Previous screen" onClick={()=>step(-1)}>◀</button>
      <button className="forward" aria-label="Next screen" onClick={()=>step(1)}>▶</button>
      <button className="key-b" aria-label="Return to terminal" onClick={()=>setIndex(0)}>B</button>
      <button className="key-a" aria-label="Next project screen" onClick={()=>step(1)}>A</button>
      <span className="pocket-label" aria-live="polite">{project?.title ?? "Terminal"}</span>
    </div>
  </div>
}
