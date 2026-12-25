import {existsSync,writeFileSync,mkdirSync} from "node:fs";
mkdirSync("public/a",{recursive:true});
const sets={
"2f83fcda-ffc9-40b6-a51a-449b7d79408e":"25975d42aaeb8e71.png f2cce3e4cbc1732b.png 94081f4f975bf4b9.png a696778f7157bddf.png",
"2e0b6a76-cfca-4e08-b61b-0f90f4fa57ab":"1b3c635b1aaca243.png e19f72b5f8547c44.png ce845213c8dd72a3.png 2969b99df7b6dd13.png 2d01b57a76f792e2.png 53fc24ce4d5a22f6.png 9a1182053773713e.png 8f58e42391a96bb3.png 11aa8318ec0810a3.png 5c1a5e6829858b61.png d8d526b748d11833.png d3635e040f6012ec.png 2c22f95f985013b8.png 2b270b3411172327.png a29721bb885853e2.png eb283c3d7112c9b3.png 442ad439f70cc75d.png faea7be511cfe19b.svg 052cb7fb51d163de.svg 2375d893f292b3d6.svg 6dcfd03ea702306a.svg 28e59a42c6219956.svg 9c43a185523ce79d.svg 51acf303f41bf548.svg bfe4d32dc7395c46.svg ce9a768a96d055aa.svg 66f576db99d7a015.svg",
"ae32b89a-6873-4f66-b171-4b0d332cb5ed":"7bd54cbac2c7dfcc.svg d617f73814a64054.svg 1e06c8c0b974b494.svg 80d527b0ef114690.svg",
"1b9c5f87-dcfa-4528-9410-5872caaefd4d":"5ad9a1b5eddeb1e9.svg fa749f347b4dc8ce.svg 2c66937b0005a5d4.svg"};
for(const [id,list] of Object.entries(sets)) for(const f of list.split(" ")){
  const out="public/a/"+f; if(existsSync(out)) continue;
  const r=await fetch(`https://www.figma.com/api/mcp/asset/${id}/${f}`);
  if(!r.ok){console.error("Failed",f,r.status);process.exitCode=1;continue}
  writeFileSync(out,Buffer.from(await r.arrayBuffer())); console.log("saved",f);
}
