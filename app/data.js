// [file, height%, left%, top%, width%] crops taken from Figma
export const C={
 "441":["ce845213c8dd72a3",196.5,-3.7,-52.5,107.9],"991":["2969b99df7b6dd13",207.8,-3.8,-54.2,107],
 "131":["e19f72b5f8547c44",210.8,-3.75,-55.1,107.6],"101":["1b3c635b1aaca243",209.2,-3.7,-56.5,107.2],
 "11":["2d01b57a76f792e2",182.7,0,-40.25,100],"551":["d3635e040f6012ec",208.5,-4.3,-52.8,108.2],
 "771":["11aa8318ec0810a3",215,-4.4,-56,108.8],"141":["d8d526b748d11833",206.7,-4.4,-49.2,107.6],
 "111":["5c1a5e6829858b61",248.4,-5.8,-74.4,110.5],"22":["8f58e42391a96bb3",201.3,-3.9,-54.3,106.2],
 "661":["442ad439f70cc75d",269.7,-3.5,-81.9,106.3],"881":["eb283c3d7112c9b3",255,-4.6,-75.7,108.4],
 "151":["a29721bb885853e2",251.3,0,-75.4,100],"121":["2b270b3411172327",249.7,-4.8,-78.5,107],
 "331":["2c22f95f985013b8",255.3,-3,-74.7,106.4]};
// big hero shot: [width, height, h%, left%, top%, w%]
export const P=[
 {n:"Nike Impact 4",p:"$250.90",k:["441","551","661"],m:[1345,960,93.6,13.5,0,66.7]},
 {n:"Nike Air Max 1",p:"$350.90",k:["991","771","881"],m:[1270,868,101.5,6.8,-1.6,69.3]},
 {n:"Nike Impact 4",p:"$199.50",k:["131","141","151"],m:[1209,882,99.9,13.6,0,72.9]},
 {n:"Nike Air Max Solo",p:"$200.30",k:["101","111","121"],m:[1209,889,100,15,0,73.7]},
 {n:"Nike Air Max INTRILK Lite",p:"$299.30",k:["11","22","331"],m:[1345,940,93.3,12.4,6.7,65.2]}];
export const TILES=[[1309,642,234,128],[1168,821,228,119],[1019,1012,229,90]];
export const SVG=["faea7be511cfe19b","28e59a42c6219956","2375d893f292b3d6","052cb7fb51d163de","6dcfd03ea702306a"];

export const LINKS=[["Home","#home"],["Offers","#offers"],["Collections","#collections"],["Contact","#contact"]];
export const PAGES={"#offers":"Offers","#collections":"Collections","#contact":"Contact"};
export const box=(x,y,w,h)=>({position:"absolute",left:x,top:y,width:w,height:h});
export const Shot=({f,h,l,t,w})=><div style={{position:"absolute",inset:0,overflow:"hidden"}}><img alt="" src={`/a/${f}.png`} style={{position:"absolute",height:h+"%",left:l+"%",top:t+"%",width:w+"%"}}/></div>;
export const Thumb=({k})=>{const [f,h,l,t,w]=C[k];return <Shot f={f} h={h} l={l} t={t} w={w}/>};
export const Words=({t})=>t.split(" ").map((w,i)=><span className="w word" key={i} style={w==="4"?{color:"#e50772"}:null}>{w+" "}</span>);
