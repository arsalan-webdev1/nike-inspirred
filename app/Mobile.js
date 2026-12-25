"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {P,Shot,Thumb} from "./data";
import "./mobile.css";
gsap.registerPlugin(ScrollTrigger);

const CONTACT=""; // put your email address here
// per shoe: top, middle, bottom, blurred NIKE, accent
const T=[["#d5437b","#ffb7f8","#ce2163","#fe0004","#62173d"],["#8e1116","#ff8d86","#a3121a","#fff","#3d0a0d"],
 ["#12666a","#9fe8e2","#0c5a63","#ff3d5a","#06343a"],["#26300f","#8a9c33","#1d2508","#e9ff3d","#242c06"],["#1c2240","#7483c2","#141936","#ffd400","#0e1230"]];
const TILE=["faea7be511cfe19b","052cb7fb51d163de","6dcfd03ea702306a","28e59a42c6219956","2375d893f292b3d6"];
const LOGO={f:"9a1182053773713e",h:270.9,l:-21,t:-76,w:133.2};
const at=(x,y,w,h,r=0)=>({position:"absolute",left:x-w/2,top:y-h/2,width:w,height:h,rotate:r+"deg"});
const go=h=>{location.hash=h};
const money=v=>"$"+v.toFixed(2);
const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
function useSaved(k,d){const [v,set]=useState(()=>store(k,d));return[v,x=>{set(x);try{localStorage.setItem(k,JSON.stringify(x))}catch{}}]}
const Words=({t,accent})=>t.split(" ").map((w,i)=><span className="mw" key={i} style={w==="4"?{color:accent}:null}>{w}</span>);
const Fill=({t})=>t.split(" ").map((w,i)=><span className="mw" key={i}>{[...w].map((c,j)=><span className="fc2" key={j}>{c}</span>)}</span>);
const Shoe=({i})=>{const s=P[i],[w,h,hh,l,t,ww]=s.m;return <div style={{position:"absolute",width:w*.62,height:h*.62,left:`calc(50% - ${w*.31}px)`,top:`calc(50% - ${h*.31}px)`,rotate:"-45deg"}}><Shot f={["ce845213c8dd72a3","2969b99df7b6dd13","e19f72b5f8547c44","1b3c635b1aaca243","2d01b57a76f792e2"][i]} h={hh} l={l} t={t} w={ww}/></div>};
const BagIcon=({size=40})=><svg width={size} height={size} viewBox="0 0 40 40"><path d="M5 14h30l4 24H1z" fill="#fff"/><path d="M12 18V10a8 8 0 0 1 16 0v8" fill="none" stroke="#fff" strokeWidth="2.5"/></svg>;

function Home({openBag,openMenu,count}){
 const root=useRef(),first=useRef(true);
 const [i,setI]=useState(0),[find,setFind]=useState(null),[hint,setHint]=useState(false);
 useEffect(()=>{
  const timer=setTimeout(()=>{if(scrollY<10)setHint(true)},3200);
  const hide=()=>{if(scrollY>10){setHint(false);clearTimeout(timer)}};
  addEventListener("scroll",hide,{passive:true});
  const node=root.current,q=s=>node.querySelector(s),vh=()=>q(".mstage").offsetHeight;
  const c=gsap.context(()=>{
   const land=k=>{const a=q(".logo").getBoundingClientRect(),b=q(".mstage").getBoundingClientRect(),f=q(".mfly");
    return k==="x"?a.left+a.width/2-b.left-b.width/2:k==="y"?a.top+a.height/2-b.top-b.height/2:a.width/f.offsetWidth};
   // on load: N I from the left, K E from the right, logo from 0 to 100
   gsap.from(".left .in",{x:()=>-innerWidth,duration:1.4,stagger:.15,ease:"expo.out",delay:.2});
   gsap.from(".right .in",{x:()=>innerWidth,duration:1.4,stagger:-.15,ease:"expo.out",delay:.2});
   gsap.from(".flyin",{scale:0,duration:1.3,ease:"back.out(1.5)",delay:.5});
   gsap.to(".in b",{y:-9,duration:1.8,stagger:{each:.2,yoyo:true,repeat:-1},ease:"sine.inOut",delay:1.8});
   gsap.timeline({scrollTrigger:{trigger:".mstory",start:"top top",end:()=>"+="+vh()*1.8,scrub:.8,invalidateOnRefresh:true}})
    .to(".left",{x:()=>-innerWidth,duration:.6,ease:"power2.in"},0)
    .to(".right",{x:()=>innerWidth,duration:.6,ease:"power2.in"},0)
    .to(".mfly",{scale:30,x:()=>q(".mfly").offsetWidth*10,y:()=>-q(".mfly").offsetHeight*4.5,duration:1,ease:"power3.in"},.2)
    .set(".mstart",{autoAlpha:0},1.2)
    .to(".mfly",{x:()=>land("x"),y:()=>land("y"),scale:()=>land("s"),duration:1,ease:"power3.out"},1.25)
    .from(".head>*",{y:-90,autoAlpha:0,stagger:.05,duration:.4},1.8)
    .from(".nike",{scale:0,autoAlpha:0,duration:.7},1.5)
    .from(".hwrap",{y:-500,scale:.3,autoAlpha:0,duration:.8,ease:"back.out(1.2)"},1.6)
    .from(".wheel",{y:300,autoAlpha:0,duration:.7},1.6)
    .from(".trusted",{scale:0,autoAlpha:0,duration:.4},2);
   const turn=pos=>P.forEach((_,n)=>{const k=((n-pos+7.5)%5)-2.5,a=(-90+k*25)*Math.PI/180;
    gsap.set(q(".item"+n),{x:271+345*Math.cos(a),y:955+345*Math.sin(a),rotation:k*25,autoAlpha:Math.min(1,(2.5-Math.abs(k))*3)})});
   turn(0);
   const o={p:0};
   gsap.to(o,{p:4,ease:"none",onUpdate:()=>{turn(o.p);setI(Math.round(o.p))},
    scrollTrigger:{trigger:".mstory",start:()=>"top+="+vh()*1.8+" top",end:"bottom bottom",scrub:1.4,invalidateOnRefresh:true}});
   gsap.to(".float",{y:-14,duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});
   // fabric story: shoes fly in from the right, then circle in 3D
   const R=()=>Math.min(innerWidth,542)*.42;
   gsap.set(".card3",{rotationY:n=>n*72,transformOrigin:()=>`50% 50% -${R()}px`,z:0});
   gsap.fromTo(".say1 .fc2",{opacity:.12},{opacity:1,stagger:.1,scrollTrigger:{trigger:".fab",start:"top 80%",end:"top top",scrub:true}});
   gsap.timeline({scrollTrigger:{trigger:".fab",start:"top 40%",end:"bottom bottom",scrub:1}})
    .from(".fly3",{x:()=>innerWidth*1.3,autoAlpha:0,stagger:.3,duration:1,ease:"power3.out"})
    .to(".ring3",{rotationY:-360,duration:4,ease:"none"})
    .fromTo(".say2 .fc2",{opacity:0},{opacity:1,stagger:.03,duration:.3},3.4);
   gsap.from(".lock",{x:-300,scale:0,ease:"back.out(1.4)",duration:1,scrollTrigger:{trigger:".mfoot",start:"top 65%",toggleActions:"play none none reverse"}});
   gsap.fromTo(".mfoot .fc2",{opacity:.1},{opacity:1,stagger:.2,scrollTrigger:{trigger:".mfoot",start:"top 70%",end:"bottom bottom",scrub:true}});
   gsap.fromTo(".laces",{opacity:0},{opacity:1,scrollTrigger:{trigger:".mfoot",start:"top 80%",end:"top 10%",scrub:true}});
   gsap.utils.toArray(".mrope").forEach((el,n)=>gsap.to(el,{y:n%2?26:-26,scaleY:1.15,duration:2+n*.5,yoyo:true,repeat:-1,ease:"sine.inOut"}));
  },node);
  return()=>{clearTimeout(timer);removeEventListener("scroll",hide);c.revert()};
 },[]);
 useEffect(()=>{if(first.current){first.current=false;return}
  const c=gsap.context(()=>{gsap.fromTo(".hin",{scale:0,rotation:-40,autoAlpha:0},{scale:1,rotation:0,autoAlpha:1,duration:1.2,ease:"back.out(1.3)"})},root);return()=>c.kill()},[i]);
 const found=find?P.map((s,n)=>[s,n]).filter(([s])=>s.n.toLowerCase().includes(find.toLowerCase())):[];
 return <div ref={root}>
  <section className="mstory"><div className="mstage">
   <div className="mhero"><div className="zoom canvas2">
    <div className="nike" style={at(271,338,590,450,91)}>NIKE</div>
    <button className="hwrap" style={at(271,335,480,400)} onClick={()=>go("shoe-"+i)} aria-label={"View "+P[i].n}>
     <span className="hin" key={i}><span className="float"><Shoe i={i}/></span></span></button>
    <div className="logo" style={{...at(69,42,97,48),visibility:"hidden"}}/>
    <div className="head">
     <button className="pill" style={at(280,42,128,48)} onClick={()=>setFind(find===null?"":null)}>⌕ Search</button>
     <button style={at(400,38,44,44)} aria-label="Bag" onClick={openBag}><BagIcon/>{count>0&&<b className="count">{count}</b>}</button>
     <button className="burger" style={at(484,38,44,40)} aria-label="Menu" onClick={openMenu}><i/><i/><i/></button>
    </div>
    <div className="trusted" style={at(100,104,170,70)}>Trusted By 10,000+<br/>Customers
     <p>{["25975d42aaeb8e71","f2cce3e4cbc1732b","94081f4f975bf4b9","a696778f7157bddf"].map(f=><img alt="" key={f} src={`/a/${f}.png`}/>)}</p></div>
    <div className="wheel"><div className="ring"/><div className="knob"/>
     {P.map((s,n)=><div key={n} className={"item item"+n}><img alt="" src={`/a/${TILE[n]}.svg`} style={at(0,0,112,112)}/><div style={at(0,-4,140,74,93)}><Thumb k={s.k[0]}/></div></div>)}
    </div>
   </div></div>
   <div className="mstart">
    {[["1e06c8c0b974b494","-45%","-6%","110%",-179],["80d527b0ef114690","40%","62%","120%",26]].map(([f,x,y,w,r])=><img className="mblob" alt="" key={f} src={`/a/${f}.svg`} style={{left:x,top:y,width:w,rotate:r+"deg"}}/>)}
    <div className="mbrand">{[..."NIKE"].map((ch,n)=><span key={ch} className={n<2?"left":"right"}><span className="in"><b>{ch}</b></span></span>)}</div>
    {hint&&<p className="hint">Scroll ↓</p>}
   </div>
   <div className="mfly"><div className="flyin"><Shot {...LOGO}/></div></div>
   {find!==null&&<div className="search"><input autoFocus placeholder="Search shoes" value={find} onChange={e=>setFind(e.target.value)}/>
    {found.map(([s,n])=><button key={n} onClick={()=>go("shoe-"+n)}>{s.n}<span>{s.p}</span></button>)}
    {find&&!found.length&&<p>No match</p>}<button onClick={()=>setFind(null)}>Close</button></div>}
  </div></section>
  <section className="fab"><h2 className="say1"><Fill t="We use the fabrics that really matter."/></h2>
   <div className="fabstage">
    <div className="scene"><div className="ring3">{P.map((s,n)=><div className="card3" key={n}><button className="fly3" onClick={()=>go("shoe-"+n)} aria-label={s.n} style={{background:`linear-gradient(160deg,${T[n][0]},${T[n][1]} 55%,${T[n][2]})`}}><div><Thumb k={s.k[0]}/></div></button></div>)}</div></div>
    <p className="say2"><Fill t="Not just a website. An interactive experience that stays with people."/></p>
   </div>
  </section>
  <footer className="mfoot">
   <div className="laces">{[["5ad9a1b5eddeb1e9","48%",7],["fa749f347b4dc8ce","42%",27],["2c66937b0005a5d4","58%",-17]].map(([f,y,r])=><img className="mrope" alt="" key={f} src={`/a/${f}.svg`} style={{top:y,rotate:r+"deg"}}/>)}</div>
   <div className="lock"><b>NIKE</b><div><Shot {...LOGO}/></div></div>
   <h2><Fill t="Which One?"/></h2>
   <nav>{["offers","collections","contact"].map(x=><button key={x} onClick={()=>go(x)}>{x}</button>)}</nav>
   <small>© 2026 · Practice concept, not affiliated with Nike</small>
  </footer>
 </div>;
}

function Menu({on,close,home}){
 const pick=(e,f)=>{const b=e.currentTarget;b.classList.add("fill");setTimeout(()=>{b.classList.remove("fill");close();f()},450)};
 return <div className={"menu"+(on?" on":"")} inert={on?undefined:true}>
  <button className="x" aria-label="Close menu" onClick={close}>✕</button>
  {[["Home",home],["Offers",()=>go("offers")],["Collections",()=>go("collections")],["Contact",()=>go("contact")]].map(([t,f],n)=>
   <button key={t} className="pillbtn" style={{"--d":n*.08+"s"}} onClick={e=>pick(e,f)}>{t}</button>)}
 </div>;
}

function Page({name,liked,code,setCode,back}){
 const root=useRef(),[only,setOnly]=useState(false),[sort,setSort]=useState(false),[typed,setTyped]=useState(""),[msg,setMsg]=useState("");
 useEffect(()=>{const c=gsap.context(()=>{
  gsap.fromTo("h1 .fc2",{opacity:.1},{opacity:1,stagger:.06});
  gsap.fromTo(".row",{y:-60,scale:.3,autoAlpha:0},{y:0,scale:1,autoAlpha:1,stagger:.08,ease:"back.out(1.5)",duration:.8});
 },root);return()=>c.revert()},[name]);
 let list=P.map((s,n)=>[s,n]).filter(([,n])=>!only||liked.includes(n));
 if(sort)list=[...list].sort((a,b)=>+a[0].p.slice(1)-+b[0].p.slice(1));
 const send=e=>{e.preventDefault();const f=new FormData(e.target);
  location.href=`mailto:${CONTACT}?subject=${encodeURIComponent("Message from "+f.get("name"))}&body=${encodeURIComponent(f.get("message")+"\n\nReply to: "+f.get("email"))}`;
  setMsg("Your email app should open with the message ready to send.")};
 return <div ref={root} className="info2">
  <button className="round" aria-label="Back" onClick={back}>←</button>
  <h1 className="jersey"><Fill t={name}/></h1>
  {name==="collections"&&<><div className="tools row"><button aria-pressed={sort} onClick={()=>setSort(!sort)}>Price: low first</button><button aria-pressed={only} onClick={()=>setOnly(!only)}>♥ Saved</button></div>
   {list.map(([s,n])=><button key={n} className="row card" onClick={()=>go("shoe-"+n)} style={{background:`linear-gradient(160deg,${T[n][0]},${T[n][1]} 55%,${T[n][2]})`}}>
    <div style={{position:"relative",aspectRatio:"1.8"}}><Thumb k={s.k[0]}/></div><b>{s.n}</b><span>{s.p}</span></button>)}
   {!list.length&&<p>Tap the heart on a shoe to save it here.</p>}</>}
  {name==="offers"&&<form className="row box" onSubmit={e=>{e.preventDefault();const ok=typed.trim().toUpperCase()==="DEMO10";if(ok)setCode("DEMO10");setMsg(ok?"10% off is applied to your bag.":"That code is not valid.")}}>
   <b>Practice offer: 10% off</b><p>Use the code DEMO10.</p><input placeholder="Offer code" value={typed} onChange={e=>setTyped(e.target.value)}/><button>{code?"Applied ✓":"Apply"}</button></form>}
  {name==="contact"&&<form className="row box" onSubmit={send}><input name="name" required placeholder="Your name"/><input name="email" type="email" required placeholder="Email"/><textarea name="message" required rows="4" placeholder="Message"/><button>Send message</button></form>}
  <p role="status">{msg}</p>
 </div>;
}

function Product({i,back,liked,toggle,add,openBag,count}){
 const root=useRef(),s=P[i],t=T[i];
 const [size,setSize]=useState(6),[view,setView]=useState(null),[added,setAdded]=useState(false);
 const step=d=>go("shoe-"+(i+d+P.length)%P.length),like=liked.includes(i);
 useEffect(()=>{setView(null);setAdded(false);const c=gsap.context(()=>{
  gsap.fromTo(".title .mw",{scale:0,autoAlpha:0,y:20},{scale:1,autoAlpha:1,y:0,stagger:.1,duration:.7,ease:"back.out(1.7)"});
  gsap.fromTo(".nike",{scale:0,autoAlpha:0},{scale:1,autoAlpha:1,duration:1.2,ease:"expo.out"});
  gsap.fromTo(".pshoe",{x:420,rotation:35,autoAlpha:0},{x:0,rotation:0,autoAlpha:1,duration:1.3,ease:"back.out(1.2)"});
  gsap.fromTo(".pt",{y:-140,autoAlpha:0},{y:0,autoAlpha:1,delay:.35,stagger:.12,duration:.9,ease:"bounce.out"});
  gsap.fromTo(".info",{scale:0,autoAlpha:0},{scale:1,autoAlpha:1,delay:.5,stagger:.05,duration:.6,ease:"back.out(1.6)"});
  gsap.to(".float",{y:-14,duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});
 },root);return()=>c.revert()},[i]);
 return <div ref={root} className="mprod" style={{background:`linear-gradient(${t[0]},${t[1]} 51%,${t[2]})`}}>
  <div className="pstage zoom">
   <div className="nike" style={{...at(278,399,590,450,91),color:t[3]}}>NIKE</div>
   <div className="pshoe" style={at(261,352,480,480)}><div className="float">{view===null?<Shoe i={i}/>:<div key={view} className="angle" style={at(250,240,470,view?250:265)}><Thumb k={s.k[view-1]}/></div>}</div></div>
   <button className="round info" style={at(38,43,48,48)} aria-label="Back" onClick={back}>←</button>
   <button className="round info" style={{...at(481,43,48,48),color:like?"#f00":"#fff"}} aria-label="Favourite" aria-pressed={like} onClick={()=>toggle(i)}>♥</button>
   <div className="title" key={i} style={{fontSize:i===4?26:i===3?35:48}}><Words t={s.n} accent={t[4]}/></div>
   <button className="arrow info" style={at(100,39,28,44)} aria-label="Previous shoe" onClick={()=>step(-1)}>◀</button>
   <button className="arrow info" style={at(442,39,28,44)} aria-label="Next shoe" onClick={()=>step(1)}>▶</button>
   {[[2,"0,603 130,645 157,747 20,720",81,692,26,152,62],[0,"152,659 371,659 343,745 180,745",261,700,2,171,94],[1,"400,640 542,603 530,702 371,747",464,672,-17,182,95]].map(([k,pts,x,y,r,w,h],n)=><div key={n} className="pt">
     <svg className="quad" viewBox="0 0 542 1030"><defs><linearGradient id={"g"+n}><stop stopColor={i?t[0]:n===2?"#ff6a5b":"#ff7a70"}/><stop offset="1" stopColor={i?t[2]:"#ff0a78"}/></linearGradient></defs>
      <polygon points={pts} fill={`url(#g${n})`} onClick={()=>setView(view===k+1?null:k+1)}/></svg>
     <div style={{...at(x,y,w,h,r),pointerEvents:"none"}}><Thumb k={s.k[k]}/></div></div>)}
   <div className="jersey info" style={{position:"absolute",left:14,top:752,fontSize:25}}>Size</div>
   {[6,7,8,9].map((n,k)=><button key={n} className="msize info" aria-pressed={size===n} onClick={()=>{setSize(n);setAdded(false)}} style={at(39+k*59,816,52,52)}>{n}</button>)}
   <div className="price info" key={"p"+i}>{s.p}</div>
   <button className="buy2 info" style={{background:t[4]}} onClick={()=>{add(i,size);setAdded(true)}}>{added?"Added ✓":"Buy Now"}</button>
   <button className="info" style={at(460,967,66,66)} aria-label="Open bag" onClick={openBag}><BagIcon size={62}/>{count>0&&<b className="count" key={count}>{count}</b>}</button>
  </div>
 </div>;
}

export default function Mobile(){
 const [hash,setHash]=useState(""),y=useRef(0),trail=useRef(0),lenis=useRef();
 const [bag,setBag]=useSaved("bag",[]),[liked,setLiked]=useSaved("liked",[]),[code,setCode]=useSaved("code","");
 const [sheet,setSheet]=useState(false),[menu,setMenu]=useState(false);
 const i=hash.startsWith("shoe-")?+hash.slice(5):null,info=["offers","collections","contact"].includes(hash)?hash:null,product=i!==null&&!!P[i];
 useEffect(()=>{
  history.scrollRestoration="manual";
  const size=()=>{const r=document.documentElement.style;r.setProperty("--m",Math.min(innerWidth/542,innerHeight/1000,1));r.setProperty("--mp",Math.min(innerWidth/542,innerHeight/1030,1));ScrollTrigger.refresh()};
  const on=()=>{if(document.querySelector(".mstory"))y.current=scrollY;trail.current++;setMenu(false);setSheet(false);setHash(location.hash.slice(1))};
  size();setHash(location.hash.slice(1));addEventListener("resize",size);addEventListener("hashchange",on);
  const l=lenis.current=new Lenis({lerp:.07,wheelMultiplier:.8});l.on("scroll",ScrollTrigger.update);
  const tick=t=>l.raf(t*1000);gsap.ticker.add(tick);
  return()=>{removeEventListener("resize",size);removeEventListener("hashchange",on);gsap.ticker.remove(tick);l.destroy()};
 },[]);
 useEffect(()=>{const to=product||info?0:y.current;lenis.current?.resize();scrollTo(0,to);lenis.current?.scrollTo(to,{immediate:true});ScrollTrigger.refresh()},[hash]);
 const home=()=>{const el=document.querySelector(".mstage");if(el)lenis.current.scrollTo(el.offsetHeight*1.85,{duration:1.2});else{y.current=innerHeight*1.85;go("")}};
 const back=()=>{trail.current>0?history.back():go("")};
 const total=bag.reduce((a,b)=>a+ +P[b.i].p.slice(1),0)*(code?.9:1);
 return <main className="m">
  {product?<Product i={i} back={back} liked={liked} count={bag.length} openBag={()=>setSheet(true)} add={(n,s)=>setBag([...bag,{i:n,s}])} toggle={n=>setLiked(liked.includes(n)?liked.filter(x=>x!==n):[...liked,n])}/>
   :info?<Page name={info} liked={liked} code={code} setCode={setCode} back={back}/>
   :<Home count={bag.length} openBag={()=>setSheet(true)} openMenu={()=>setMenu(true)}/>}
  <Menu on={menu} close={()=>setMenu(false)} home={home}/>
  {sheet&&<div className="sheet" data-lenis-prevent><h3 className="jersey">Your bag</h3>
   {bag.map((b,n)=><p key={n}><span>{P[b.i].n} · size {b.s}</span><span>{P[b.i].p} <button onClick={()=>setBag(bag.filter((_,k)=>k!==n))} aria-label="Remove">✕</button></span></p>)}
   {bag.length?<p><b>Total{code&&" (10% off)"}</b><b>{money(total)}</b></p>:<p>Your bag is empty.</p>}
   <small>Practice shop: no payment is taken.</small><button className="close" onClick={()=>setSheet(false)}>Close</button></div>}
 </main>;
}
