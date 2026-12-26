"use client";

import { useEffect, useRef, useState } from "react";

const script = [
  { text: "const mad = {", prefix: "> " },
  { text: "ui: 'React',", prefix: "  " },
  { text: "api: 'PHP'", prefix: "  " },
  { text: "}", prefix: "", pause: 1650 },
  { text: "mad.ui", prefix: "> " },
  { text: "'React'", prefix: "", output: true },
  { text: "mad.api", prefix: "> " },
  { text: "'PHP'", prefix: "", output: true },
  { text: "", prefix: "> ", pause: 1750 },
];

const still = {line:3, chars:1};

export default function Terminal({pocket=false}:{pocket?:boolean}) {
  const ref = useRef<SVGGElement>(null);
  const [{line,chars},setFrame] = useState(still);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number;
    let row = 0;
    let col = 0;
    function type() {
      const item = script[row];
      if (item.output) col = item.text.length;
      setFrame({line:row,chars:col});
      let wait;
      if (col < item.text.length) {
        wait = " :,=".includes(item.text[col]) ? 145 : 86;
        col++;
      } else {
        wait = item.pause ?? (item.output ? 750 : 360);
        row = (row + 1) % script.length;
        col = 0;
      }
      timer = window.setTimeout(type,wait);
    }
    function sync(){
      window.clearTimeout(timer);
      if (motion.matches) setFrame(still);
      else if (visible && !document.hidden) type();
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      sync();
    });
    observer.observe(ref.current!);
    document.addEventListener("visibilitychange",sync);
    motion.addEventListener("change",sync);
    return ()=>{
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange",sync);
      motion.removeEventListener("change",sync);
    };
  },[]);

  const first = Math.max(0,line-3);
  const accent = pocket ? "#44efd0" : "var(--yellow)";
  return <g ref={ref} stroke="none" fontFamily="'Courier New', monospace" fontSize="16.5" fontWeight="bold">
    <style>{`
      @keyframes crtCaret { 50% {opacity:0} }
      @media(prefers-reduced-motion:no-preference){
        .press .crt-caret{animation:crtCaret 1s steps(1) infinite}
      }
    `}</style>
    {script.slice(first,line+1).map(({prefix,text,output},i)=>{
      const active = first+i === line;
      const value = prefix + (active ? text.slice(0,chars) : text);
      return <g key={first+i} transform={`translate(55 ${74+i*24})`}>
        <text style={{whiteSpace:"pre"}} fill={output ? accent : "var(--paper)"}>{value}</text>
        {active && !output && <rect className="crt-caret" x={value.length*9.9+1} y="-13" width="9" height="16" fill={accent}/>}
      </g>
    })}
  </g>
}
