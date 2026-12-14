import{j as e}from"./vendor-BriE5KIz.js";import{G as S}from"./ArcadeEmblems-DrJLHRHg.js";import{P as a,p as w,b as A,t as j,o as k}from"./arcadeInk-ClZTNBUD.js";import{a as z,S as g}from"./index-BPwpK0M-.js";const P=`
.arcPress { -webkit-tap-highlight-color: transparent; transition: transform .09s ease, filter .09s ease; }
.arcPress:active { transform: scale(.982); filter: brightness(1.06); }
.arcPress:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .arcPress { transition: none; }
  .arcPress:active { transform: none; }
}

/* A SMALL FACE WITH A LEGAL REGION (kkd-1173).
   ALL PUZZLES is a way out of the pinned row, not a call to action, and the
   brief brings its drawn pill down to 30px so it stops competing with PLAY.
   30px is under the 44px a thumb needs -- so the REGION is extended without
   the FACE growing, which is the same trick the arcade's help link uses.
   The extension is 9px above and below (27 + 18 = 45) and it reaches only
   upward and downward: the pill sits at the end of a row whose other element
   is the section heading on the far left, so there is nothing beside it for
   the region to cover. NO CONTROL'S REGION MAY COVER ANOTHER'S FACE is the
   rule this obeys -- it is what the arcade's own help link got wrong once. */
.arcAllBtn { position: relative; }
.arcAllBtn::after {
  content: ""; position: absolute; left: 0; right: 0; top: -9px; bottom: -9px;
}`,E=`
.arcEyebrow, .arcTitleSerif, .arcMarqueeTxt {
  font-family: 'Playfair Display', 'Spectral', Georgia, 'Times New Roman', serif;
  font-variant-ligatures: none;
}
.arcStat, .arcBodyTxt {
  font-family: 'Archivo', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-variant-numeric: tabular-nums lining-nums;
}`;function C(){return e.jsx("style",{children:P+E})}function I({S:l,TH:t,onPaper:f,shelf:u,max:m=g,onOpen:b,lockedFor:d,onManage:n,total:c}){const p=Math.max(Number(m)||g,1),s=h=>k(t,f,h);return e.jsxs("section",{"aria-label":"Pinned puzzles",style:{marginBottom:10,width:"100%",maxWidth:z,marginLeft:"auto",marginRight:"auto"},children:[e.jsx(C,{}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,margin:"16px 0 8px"},children:[e.jsx("span",{"aria-hidden":"true",style:{fontSize:11,color:s(t.reward),flexShrink:0},children:"📌"}),e.jsx("span",{className:"arcTitleSerif",style:{fontSize:11.5,fontWeight:700,letterSpacing:2.2,color:s(t.reward),whiteSpace:"nowrap"},children:"PINNED PUZZLES"}),e.jsx("span",{"aria-hidden":"true",style:{flex:1,height:1,minWidth:8,background:`linear-gradient(270deg, transparent, ${t.reward}77)`}}),n?e.jsxs("button",{type:"button",onClick:n,className:"arcAllBtn","aria-label":c?`All puzzles. ${c} in the Puzzle Hall`:"All puzzles",style:{...l.display,display:"flex",alignItems:"center",gap:4,flexShrink:0,minHeight:27,padding:"3px 8px",borderRadius:8,cursor:"pointer",position:"relative",fontSize:8.5,letterSpacing:1.1*t.trackMul,fontWeight:800,background:t.surf,color:s(t.reward),border:`1px solid ${t.reward}55`},children:["ALL PUZZLES",e.jsx("span",{"aria-hidden":"true",style:{fontSize:11},children:"›"})]}):null]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${p}, minmax(0, 1fr))`,gap:7},children:Array.from({length:p},(h,x)=>{const i=u[x];if(!i){const y=n?"button":"span";return e.jsxs(y,{...n?{type:"button",onClick:n,"aria-label":"Pin another puzzle"}:{"aria-hidden":"true"},style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,minHeight:89,borderRadius:13,cursor:"pointer",boxSizing:"border-box",padding:"8px 4px",background:w(),border:`1px dashed ${a.edge}`,color:a.sub,fontSize:8.5,lineHeight:1.2,textAlign:"center"},children:[e.jsx("span",{"aria-hidden":"true",style:{fontSize:17,lineHeight:1},children:"+"}),"Pin one"]},`add-${x}`)}const o=d?d(i):null,r=A(j(t,i));return e.jsxs("button",{type:"button",className:"arcPress",onClick:()=>b(i),"aria-label":o?`${i.name}, locked. What unlocks it`:`Play ${i.name}`,style:{display:"flex",flexDirection:"column",alignItems:"center",gap:5,minHeight:89,padding:"7px 5px 7px",borderRadius:13,cursor:"pointer",boxSizing:"border-box",minWidth:0,textAlign:"center",opacity:o?.72:1,background:`linear-gradient(180deg, ${r.fill} 0%, ${r.fill} 34%, ${r.foot} 100%), linear-gradient(180deg, rgba(0, 0, 0, 0) 46%, rgba(6, 5, 14, 0.13) 100%)`,border:`1px solid ${r.edge}`,boxShadow:`${a.shadow}, 0 1px 3px rgba(10, 8, 20, 0.30), inset 0 1px 0 ${a.lift}, inset 0 0 0 1px ${r.accent}14`},children:[e.jsx("span",{"aria-hidden":"true",style:{display:"flex",alignItems:"center",justifyContent:"center",width:44,height:44,flexShrink:0,borderRadius:9,boxSizing:"border-box",background:"radial-gradient(72% 72% at 50% 34%, rgba(6, 5, 14, 0.30), transparent 74%)",boxShadow:`inset 0 1px 3px rgba(6, 5, 14, 0.42), inset 0 -1px 0 ${a.lift}`,border:`1px solid ${r.accent}66`},children:e.jsx(S,{g:i,color:r.accent,size:32})}),e.jsx("span",{className:"arcStat",style:{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",minWidth:0,minHeight:22,fontSize:8.5,fontWeight:800,lineHeight:1.16,letterSpacing:.2,color:r.ink,overflowWrap:"break-word"},children:i.short||i.name}),e.jsx("span",{"aria-hidden":"true",style:{...l.display,display:"flex",alignItems:"center",justifyContent:"center",gap:3,marginTop:"auto",width:"100%",boxSizing:"border-box",padding:"3px 0 2px",borderRadius:6,fontSize:8,fontWeight:900,letterSpacing:1*t.trackMul,color:r.accent,border:`1px solid ${r.accent}66`},children:o?"LOCKED":e.jsxs(e.Fragment,{children:["PLAY",e.jsx("span",{style:{fontSize:10},children:"›"})]})})]},i.id)})})]})}export{C as A,I as P};
