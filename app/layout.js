import {Inter,Jersey_25,Jockey_One,Hanalei_Fill} from "next/font/google";
import "./globals.css";
const a=Inter({subsets:["latin"],variable:"--inter"}),b=Jersey_25({weight:"400",subsets:["latin"],variable:"--jersey"}),
c=Jockey_One({weight:"400",subsets:["latin"],variable:"--jockey"}),d=Hanalei_Fill({weight:"400",subsets:["latin"],variable:"--hanalei"});
export const metadata={title:"Nike — Which One?"};
export default function Root({children}){return <html lang="en" className={[a,b,c,d].map(f=>f.variable).join(" ")}><body>{children}</body></html>}
