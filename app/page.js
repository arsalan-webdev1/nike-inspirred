"use client";
import {useEffect,useState} from "react";
import Desktop from "./Desktop";
import Mobile from "./Mobile";
export default function Page(){
 const [small,setSmall]=useState(null);
 useEffect(()=>{const q=matchMedia("(max-width:767px)"),on=()=>setSmall(q.matches);on();q.addEventListener("change",on);return()=>q.removeEventListener("change",on)},[]);
 return small===null?null:small?<Mobile/>:<Desktop/>;
}
