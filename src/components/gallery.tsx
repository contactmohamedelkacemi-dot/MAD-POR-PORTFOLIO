"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = {images:string[];alt:string;views:readonly string[]};

export default function Gallery({images,alt,views}:Props){
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState(0);
  const picker=<div className="view-picker" role="group" aria-label={alt+" views"}>
    {views.map((name,i)=><button type="button" key={name} aria-pressed={index===i} onClick={()=>setIndex(i)}>{name}</button>)}
  </div>;
  return <div className="viewer">
    <div className="print">
      <button type="button" className="enlarge" aria-label={"Expand "+alt+" — "+views[index]} onClick={()=>dialog.current?.showModal()}>
        <Image key={index} src={images[index]} alt={alt+" — "+views[index]} width={1400} height={900} sizes="(max-width: 800px) 92vw, 56vw"/>
        <span aria-hidden="true">⤢</span>
      </button>
    </div>
    {picker}
    <dialog ref={dialog} aria-label={alt}>
      <div className="flex items-center justify-between gap-4 p-3">
        <span aria-live="polite">{alt} · {views[index]}</span>
        <button aria-label="Close gallery" onClick={()=>dialog.current?.close()}>×</button>
      </div>
      <Image src={images[index]} alt={alt+" — "+views[index]} width={1400} height={900} sizes="95vw"/>
      {picker}
    </dialog>
  </div>
}