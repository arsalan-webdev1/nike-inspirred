"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);

import {C,P,TILES,SVG,LINKS,PAGES,box,Shot,Thumb,Words} from "./data";
const rise={from:{yPercent:70,opacity:0},to:{yPercent:0,opacity:1,duration:.9,stagger:.09,ease:"expo.out"}};

export default function Page(){
 const root=useRef(),intro=useRef();
 const [i,setI]=useState(0);
 const [view,setView]=useState("");
 useEffect(()=>{const on=()=>setView(location.hash);on();addEventListener("hashchange",on);return()=>removeEventListener("hashchange",on)},[]);
 const s=P[i];

 useEffect(()=>{
  const lenis=new Lenis({lerp:.08});
  lenis.on("scroll",ScrollTrigger.update);
  const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
  
  const fit=()=>{
   document.documentElement.style.setProperty("--s",Math.min(innerWidth/2115,innerHeight/1150));
   const f=Math.min(innerWidth/2151,(innerHeight-125)/1240),set=(k,v)=>document.documentElement.style.setProperty(k,v);
   set("--f",f);set("--rx",Math.max(1,innerWidth/(2151*f))*1.05);ScrollTrigger.refresh();};
  const ctx=gsap.context(()=>{
   fit();
   const fly=root.current.querySelector(".fly"),logo=root.current.querySelector(".logo");
   const to=(k)=>{const a=logo.getBoundingClientRect(),b=root.current.querySelector(".stage").getBoundingClientRect();
    return k==="x"?a.left+a.width/2-b.left-b.width/2:k==="y"?a.top+a.height/2-b.top-b.height/2:a.width/fly.offsetWidth};
   gsap.from(".brand",{y:40,opacity:0,duration:1.2,ease:"expo.out"});
   // opening: every step follows the scroll, forwards and backwards
   gsap.timeline({scrollTrigger:{trigger:".story",start:"top top",end:()=>"+="+innerHeight*3,scrub:true,invalidateOnRefresh:true}})
    .to(".start .blob",{xPercent:n=>n%2?-18:18,yPercent:n=>n<2?-14:14,duration:2.5},0)
    .to(fly,{scale:1.1,duration:1.4},0)
    .to(".ch",{yPercent:-110,duration:.45,stagger:.05,ease:"power3.in"},2.1)
    // curved curtain lifts while the swoosh travels to the header
    .fromTo(".start",{clipPath:"ellipse(150% 150% at 50% 0%)"},{clipPath:"ellipse(80% 0% at 50% 0%)",duration:1.2,ease:"power2.inOut"},2.5)
    .to(fly,{x:()=>to("x"),y:()=>to("y"),scale:()=>to("s"),duration:1.2,ease:"power2.inOut"},2.5)
    .set(".start",{autoAlpha:0},3.7)
    .fromTo(".hero .word",rise.from,rise.to,3.15)
    .from(".nav",{y:-260,opacity:0,duration:1,ease:"power2.out"},3.2)
    .from(".big",{scale:.4,y:500,opacity:0,duration:1.4,ease:"power2.out"},3.1)
    .from(".pop",{scale:0,duration:.8,stagger:.06,ease:"back.out(1.7)"},3.6)
    .from(".card",{x:700,rotation:60,scale:0,duration:1.3,stagger:.08,ease:"power2.out"},3.8);
   // the hero melts into the next section, with no hard edge
   gsap.to(".stage",{opacity:0,ease:"none",scrollTrigger:{trigger:".say",start:"top bottom",end:"top top",scrub:true}});
   ScrollTrigger.create({trigger:".story",start:()=>"top+="+innerHeight*3+" top",end:()=>"+="+innerHeight*4,
    onUpdate:t=>setI(Math.min(4,Math.floor(t.progress*5)))});
   gsap.utils.toArray(".float,.blob").forEach((el,n)=>gsap.to(el,{y:n%2?22:-22,rotation:"+="+(n%2?4:-4),duration:2+n%3*.5,repeat:-1,yoyo:true,ease:"sine.inOut"}));
   // footer
   const f={trigger:".foot",start:"top 65%",toggleActions:"play none none reverse"};
   gsap.from(".flogo",{scale:0,x:-700,transformOrigin:"left center",duration:1.3,ease:"expo.out",scrollTrigger:f});
   const word=(q,trigger,start,end)=>gsap.fromTo(q,{opacity:.1,yPercent:40},{opacity:1,yPercent:0,stagger:.5,ease:"power2.out",scrollTrigger:{trigger,start,end,scrub:true}});
   word(".say .word",".say","top 15%","bottom bottom");
   word(".foot .word",".foot","top 80%","top 5%");
   gsap.utils.toArray(".rope").forEach((el,n)=>gsap.to(el,{scaleY:1.12,scaleX:1.03,y:n%2?30:-30,rotation:"+="+(n%2?2:-2),duration:2.2+n*.6,repeat:-1,yoyo:true,ease:"sine.inOut"}));
  },root);
  addEventListener("resize",fit);
  return()=>{removeEventListener("resize",fit);ctx.revert();gsap.ticker.remove(tick);lenis.destroy()};
 },[]);

 // each scroll step: the next shoe takes its place
 const first=useRef(true);
 useEffect(()=>{
  if(first.current){first.current=false;return}
  const ctx=gsap.context(()=>{
   gsap.fromTo(".swap .word",rise.from,rise.to);
   gsap.fromTo(".bigin",{scale:0,rotation:-25},{scale:1,rotation:0,duration:1.1,ease:"expo.out"});
   gsap.fromTo(".tin",{scale:0},{scale:1,duration:.8,stagger:.1,ease:"back.out(1.6)"});
  },root);
  return()=>ctx.kill();
 },[i]);

 const [mw,mh,h,l,t,w]=s.m;
 return <main ref={root}>
  <section className="story"><div className="stage">
   <div className="hero"><div className="canvas">
    <div style={box(-123,336,1676,727)}><div className="float" style={{position:"absolute",inset:0,rotate:"-19.8deg"}}><Shot f="53fc24ce4d5a22f6" h={371.1} l={0} t={-126.3} w={100}/></div></div>
    <img alt="" src="/a/9c43a185523ce79d.svg" className="card" style={box(875,555,656,643)}/>
    <div className="big" style={box(881-mw/2,660-mh/2,mw,mh)}><div className="bigin" key={i} style={{position:"absolute",inset:0}}>
      <div className="float" style={{position:"absolute",inset:0}}><div style={{position:"absolute",inset:0,rotate:"-45deg"}}><Shot f={C[s.k[0]][0]} h={h} l={l} t={t} w={w}/></div></div></div></div>
    {TILES.map(([x,y,tw,th],n)=><div className="card" key={n} style={box(x-tw/2,y-th/2,tw,th)}><div className="tin" key={i} style={{position:"absolute",inset:0}}><div className="float" style={{position:"absolute",inset:0}}><Thumb k={s.k[n]}/></div></div></div>)}
    <img alt="" src="/a/ce9a768a96d055aa.svg" style={box(1946,481,405,405)}/>
    <img alt="" src="/a/66f576db99d7a015.svg" style={box(1891,645,136,136)}/>
    {P.map((p,n)=>{const k=((n-i+7)%5)-2,a=(180+k*27)*Math.PI/180;
     return <div key={n} style={{...box(2148+305*Math.cos(a)-75,683+305*Math.sin(a)-60,150,120),transition:"all .9s cubic-bezier(.16,1,.3,1)"}}>
      <div className="card" style={{position:"absolute",inset:0}}><div className="float" style={{position:"absolute",inset:0}}>
       <img alt="" src={`/a/${SVG[[4,3,0,2,1][k+2]]}.svg`} style={{...box(19,4,112,112),rotate:`${-90+k*27}deg`,transition:"rotate .9s"}}/>
       <div style={{...box(2,22,146,76),rotate:`${k*22}deg`,transition:"rotate .9s"}}><Thumb k={p.k[0]}/></div></div></div></div>})}

    <div className="abs swap jersey" key={"t"+i} style={{left:157,top:349,fontSize:61,whiteSpace:"nowrap"}}><Words t={s.n}/></div>
    <div className="abs swap" key={"p"+i} style={{left:157,top:417,fontSize:36}}><Words t={s.p}/></div>
    <div className="abs jersey" style={{left:157,top:497,fontSize:25}}><Words t="Colors"/></div>
    <div className="abs" style={{left:157,top:536,display:"flex",gap:12}}>{["#d9d9d9","#f00","#0f0","#000"].map(c=><i key={c} className="dot pop" style={{background:c}}/>)}</div>
    <div className="abs jersey" style={{left:157,top:585,fontSize:24}}><Words t="Size"/></div>
    <div className="abs" style={{left:157,top:618,display:"flex",gap:8}}>{[6,7,8,9].map(n=><span key={n} className="size pop" style={n===6?{background:"#d9d9d9"}:null}>{n}</span>)}</div>
    <div className="abs" style={{left:188,top:708}}><button className="buy pop">Buy</button></div>

    <div className="logo" style={{...box(157,94,238,117),visibility:"hidden"}}/>
    <header className="nav" style={box(876,94,1146,86)}>
     {LINKS.map(([x,h],n)=><a key={x} href={h} className="abs" style={{left:[0,152,303,501][n],top:24,fontSize:22}}><Words t={x}/></a>)}
     <div className="abs pop" style={{left:656,top:17,width:284,height:51,background:"#404858",fontSize:21,padding:"11px 0 0 66px"}}>
      <img alt="" src="/a/51acf303f41bf548.svg" style={box(17,11,26,26)}/>Search</div>
     <img alt="" className="pop" src="/a/bfe4d32dc7395c46.svg" style={box(995,16,151,54)}/>
    </header>
   </div></div>
   <div className="start">
    {[["7bd54cbac2c7dfcc","-8%","58%","30%",67],["d617f73814a64054","70%","-6%","12%",-122],["1e06c8c0b974b494","-32%","-22%","68%",-179],["80d527b0ef114690","48%","58%","76%",26]].map(([f,x,y,wd,r])=>
     <div key={f} className="blob" style={{left:x,top:y,width:wd}}><img alt="" src={`/a/${f}.svg`} style={{width:"100%",height:"auto",rotate:r+"deg"}}/></div>)}
    <div className="brand">{[..."NIKE"].map(c=><span key={c}><b className="ch">{c}</b></span>)}</div>
   </div>
   <div className="fly"/>
   <button className="trust pop" onClick={e=>e.currentTarget.classList.toggle("on")}><span>Trusted by 3000+ customers</span></button>
  </div></section>

  <section className="say"><p className="jersey"><Words t="Five pairs. Five moods. One feeling when you lace up. So tell us,"/></p></section>

  <footer className="foot"><div className="fc"><div className="ropes">
   {[["5ad9a1b5eddeb1e9",-108,665,2204,541,6.55],["fa749f347b4dc8ce",-77,606,2359,458,27.23],["2c66937b0005a5d4",-200,780,2460,530,-17.24]].map(([f,x,y,wd,ht,r])=>
    <img alt="" key={f} className="rope" src={`/a/${f}.svg`} style={{...box(x,y,wd,ht),rotate:r+"deg"}}/>)}</div>
   <div style={{...box(0,200,2151,524),textAlign:"center",whiteSpace:"nowrap",color:"#969a0b",font:"363px var(--hanalei)"}}><Words t="Which One?"/></div>
   <div className="flogo" style={box(867,0,570,413)}>
    <div style={{textAlign:"center",font:"185px var(--jockey)"}}><Words t="NIKE"/></div>
    <div style={box(0,133,569,280)}><Shot f="9a1182053773713e" h={270.9} l={-21} t={-76} w={133.2}/></div>
   </div>
  </div>
   <div className="bar">{LINKS.map(([t,h])=><a key={t} href={h}>{t}</a>)}<small>© 2026 · Practice concept, not affiliated with Nike</small></div>
  </footer>
  {PAGES[view]&&<div className="page" data-lenis-prevent>
   <nav>{LINKS.map(([t,h])=><a key={t} href={h}>{t}</a>)}</nav>
   <h1 className="jersey">{PAGES[view]}</h1>
   {view==="#collections"&&<div className="grid">{P.map(x=><article key={x.k[0]}><div style={{position:"relative",aspectRatio:"16/9"}}><Thumb k={x.k[0]}/></div><b>{x.n}</b><p>{x.p}</p></article>)}</div>}
   {view==="#offers"&&<p>New offers are coming soon.</p>}
   {view==="#contact"&&<div className="form"><input placeholder="Your name"/><input placeholder="Email"/><textarea rows="4" placeholder="Message"/><p>Demo form: sending isn’t connected yet.</p></div>}
  </div>}
 </main>;
}
