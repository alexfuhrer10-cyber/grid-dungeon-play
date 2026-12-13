import{j as e,R as x}from"./vendor-BriE5KIz.js";import{aF as ce,aG as he,aH as pe,aI as P,aJ as K,aK as ge,aL as V,aM as me,aN as J,aO as F,aP as xe}from"./index-Da4H3CkO.js";const ue=12;function fe({total:s,done:i,gold:a,hairline:n,ink3:d}){if(!(s>0))return null;const r=Math.max(0,Math.min(100,Math.round(i/s*100)));return s>ue?e.jsx("span",{"aria-hidden":"true",style:{display:"block",height:7,borderRadius:999,background:`${n}55`,overflow:"hidden",border:`1px solid ${d}33`},children:e.jsx("span",{style:{display:"block",height:"100%",width:`${r}%`,borderRadius:999,background:a}})}):e.jsx("span",{"aria-hidden":"true",style:{display:"flex",alignItems:"center",gap:0},children:Array.from({length:s},(f,o)=>e.jsxs(x.Fragment,{children:[o>0?e.jsx("span",{style:{flex:1,height:1.5,minWidth:3,background:o<=i?a:`${d}44`}}):null,e.jsx("span",{style:{width:o===i?13:10,height:o===i?13:10,borderRadius:"50%",flexShrink:0,boxSizing:"border-box",background:o<=i?a:`${d}22`,border:o>i?`1.5px solid ${d}99`:`1.5px solid ${a}`,boxShadow:o===i?`0 0 8px ${a}aa`:"none"}})]},o))})}function be({numeral:s,title:i,done:a,total:n,boardLine:d,onRoad:r,onContinue:f,cta:o,ctaWhy:c,gold:l,ink:h,ink2:w,ink3:g,panel:y,hairline:v,paper:E,S,tight:b,flank:k}){return i?e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:b?7:9},children:[e.jsxs("button",{type:"button",onClick:r,"aria-label":`View your course. Chapter ${s}, ${i}. Board ${Math.min(a+1,n)} of ${n} in this chapter. ${d}.`,style:{display:"flex",alignItems:"center",gap:9,width:"fit-content",maxWidth:"min(88%, 360px)",margin:"0 auto",cursor:"pointer",boxSizing:"border-box",textAlign:"left",padding:b?"6px 10px 7px":"7px 11px 8px",borderRadius:13,background:`${y}e8`,border:`1px solid ${l}3d`},children:[e.jsxs("span",{style:{flex:1,minWidth:0},children:[e.jsx("span",{className:"acadSans",style:{display:"block",fontSize:7.5,fontWeight:800,letterSpacing:1.5,color:g},children:"YOUR COURSE"}),e.jsxs("span",{style:{display:"flex",alignItems:"baseline",gap:6,marginTop:2},children:[e.jsx("span",{className:"acadSerif",style:{fontSize:12.5,fontWeight:700,letterSpacing:.4,color:l,flexShrink:0},children:s}),e.jsx("span",{"aria-hidden":"true",style:{width:3,height:3,borderRadius:"50%",background:`${g}aa`,flexShrink:0}}),e.jsx("span",{className:"acadSerif",style:{flex:1,minWidth:0,fontSize:11,fontWeight:700,letterSpacing:.3,color:h,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:i}),e.jsxs("span",{className:"acadSans",style:{fontSize:10,fontWeight:800,color:w,flexShrink:0,fontVariantNumeric:"tabular-nums"},children:[Math.min(a+1,n)," / ",n]})]}),e.jsx("span",{style:{display:"block",margin:"6px 0 5px"},children:e.jsx(fe,{total:n,done:a,gold:l,hairline:v,ink3:g})})]}),e.jsx("span",{"aria-hidden":"true",style:{flexShrink:0,color:l,fontSize:17,opacity:.8},children:"›"})]}),e.jsx("span",{style:{display:"block",height:b?6:14}}),e.jsxs("div",{className:"acadCtaRow",style:{display:"flex",alignItems:"flex-end",justifyContent:"center",gap:8},children:[e.jsx("span",{className:"acadFlank",children:k?k[0]:null}),e.jsx("span",{style:{flex:"1 1 auto",minWidth:0,display:"flex",justifyContent:"center"},children:e.jsx(ce,{label:o,onPress:f})}),e.jsx("span",{className:"acadFlank",children:k?k[1]:null})]}),b?null:e.jsx("span",{style:{display:"flex",justifyContent:"center",marginTop:5},children:e.jsx("span",{className:"acadSans",style:{display:"inline-block",textAlign:"center",fontSize:8,fontWeight:800,letterSpacing:1.4,color:g,padding:"3px 9px 4px",borderRadius:9,background:E?"rgba(255,252,246,.86)":"rgba(10,8,26,.78)",border:`1px solid ${v}44`},children:c})})]}):null}const we={left:"ui_left_full",right:"ui_right_full",rearCenter:"anchor_front"},X="linear-gradient(180deg, #000 0%, #000 90%, rgba(0,0,0,.55) 97%, transparent 100%)";function ye({id:s,mode:i,speaking:a,dimmed:n,mood:d,onTap:r,paper:f,debug:o}){const c=P[s],l=c&&pe(i,c.slot),[h,w]=x.useState(!1);if(!c||!l||h)return null;const g=we[c.slot],y=g&&g.endsWith("_full")?K(c.who,g):a?ge(d,c.who):K(c.who,g);return e.jsxs("div",{style:{position:"absolute",[l.side]:`${l.edge}%`,top:`${l.top}%`,height:`${l.height}%`,pointerEvents:"none",zIndex:l.depth?0:1,overflow:l.bust>1?"hidden":"visible",WebkitMaskImage:X,maskImage:X,outline:o?"1px dashed rgba(255,120,120,.9)":"none"},children:[e.jsx("span",{"aria-hidden":"true",style:{position:"absolute",inset:"10% -8% -6%",background:f?"radial-gradient(60% 52% at 50% 62%, rgba(70,84,120,.16), rgba(70,84,120,0) 72%)":"radial-gradient(60% 52% at 50% 62%, rgba(190,214,255,.13), rgba(190,214,255,0) 72%)",pointerEvents:"none"}}),e.jsx("button",{type:"button",onClick:r||void 0,"aria-hidden":r?void 0:"true",tabIndex:r?0:-1,"aria-label":r?`${c.name}: hear their tip`:void 0,style:{display:"block",height:"100%",padding:0,border:"none",background:"none",cursor:r?"pointer":"default",pointerEvents:r?"auto":"none"},children:e.jsx("img",{src:y,alt:"",decoding:"async",onError:()=>w(!0),style:{height:`${l.bust*100}%`,width:"auto",display:"block",transform:`scale(${l.scale})`,transformOrigin:l.side==="right"?"100% 0%":"0% 0%",opacity:a?.99:n?.72:.86,filter:a?"saturate(1.02) contrast(1.01)":"saturate(0.9) contrast(0.96) brightness(1.02)",transition:"opacity .22s ease, filter .22s ease"}})})]})}function Se({present:s,mode:i,activeSpeaker:a,mood:n,paper:d,onTapCharacter:r,tappable:f,debug:o,reduceMotion:c}){const l=he(i,s,a);return l.length?e.jsx("div",{"aria-hidden":a?void 0:"true",style:{position:"absolute",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none"},children:l.map(h=>e.jsx(ye,{id:h,mode:i,paper:d,debug:o,speaking:a===h,dimmed:!!a&&a!==h&&!c,mood:n,onTap:r&&(!f||f.includes(h))?()=>r(h):null},h))}):null}function ke({beat:s,mode:i,gold:a,ink:n,panel:d,hairline:r,onAdvance:f,onDismiss:o,reduceMotion:c,more:l,soloed:h,flow:w}){if(!s)return null;const g=J[i]||J.standard,y=V[i]||V.standard,v=P[s.speaker]||{slot:"left"},E=h?v.slot==="right"?{left:12,right:y.right}:{left:y.left,right:12}:y,S=P[s.speaker]||{name:"",slot:"left"},b=me[S.slot]||"center",k=b==="left"?"18%":b==="right"?"82%":"50%",D=c?"none":"acadSpeakIn .22s cubic-bezier(.2,.8,.3,1) both";return e.jsxs("div",{role:"status","aria-live":"polite","aria-label":`${S.name} says: ${s.text}`,onClick:f,style:{...w?{position:"relative",marginLeft:E.left,marginRight:E.right,top:0}:{position:"absolute",left:E.left,right:E.right,top:3},zIndex:3,cursor:f?"pointer":"default",animation:D,background:`linear-gradient(180deg, ${d}f2, ${d}e6)`,border:`1px solid ${a}66`,borderRadius:13,boxShadow:`0 6px 20px rgba(0,0,0,.28), inset 0 0 0 1px ${r}44`,padding:g.pad,boxSizing:"border-box",textAlign:"left"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:6},children:[e.jsx("span",{className:"acadSerif",style:{fontSize:g.name,fontWeight:700,letterSpacing:1.5,color:a,flex:1,minWidth:0,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:S.name}),o?e.jsx("button",{type:"button","aria-label":"Dismiss",onClick:U=>{U.stopPropagation(),o()},style:{flexShrink:0,width:22,height:22,marginTop:-4,marginRight:-4,display:"grid",placeItems:"center",background:"none",border:"none",color:n,opacity:.55,fontSize:13,lineHeight:1,cursor:"pointer",padding:0},children:"×"}):null]}),e.jsx("p",{className:"acadSans",style:{margin:"2px 0 0",fontSize:g.body,lineHeight:g.lh,color:n},children:s.text}),l?e.jsx("span",{"aria-hidden":"true",className:"acadSans",style:{position:"absolute",right:9,bottom:4,fontSize:8.5,letterSpacing:.6,color:a,opacity:.75},children:"TAP"}):null,e.jsx("span",{"aria-hidden":"true",style:{position:"absolute",left:k,bottom:-5,width:10,height:10,transform:"translateX(-50%) rotate(45deg)",background:d,borderRight:`1px solid ${a}66`,borderBottom:`1px solid ${a}66`}})]})}const B={dark:{l:25.2,t:31.1,w:53,h:44.7},light:{l:20,t:46,w:57,h:38}};function Te({src:s,h:i,alt:a}){const[n,d]=x.useState(!1);return n?null:e.jsx("img",{src:s,alt:a||"","aria-hidden":a?void 0:"true",decoding:"async",onError:()=>d(!0),style:{height:i,width:"auto",maxWidth:"100%",objectFit:"contain",display:"block"}})}function je({S:s,TH:i,onPaper:a,gold:n,ink:d,ink2:r,ink3:f,panel:o,hairline:c,cyan:l,focus:h,dock:w,prime:g,course:y,drillCta:v,drillWhy:E,courseLabel:S,courseName:b,onCourse:k,onHowToLearn:D,onDrill:U,onFocus:Q,cast:_,convo:u,onConvoDone:W,onCharacterTap:z,reduceMotion:I,debugStage:Z}){const p=!!a,N={"--adc-bg":`${o}cc`,"--adc-edge":`${n}3d`,"--adc-edgeHot":`${n}88`,"--adc-focus":n,"--adc-frame":`${n}44`,"--adc-frameBg":`${c}33`,"--adc-kicker":r,"--adc-title":d,"--adc-shadow":p?"0 2px 8px rgba(60,50,30,.14)":"0 3px 12px rgba(6,8,22,.5)","--adc-sheen":p?"rgba(255,255,255,.5)":"rgba(255,250,235,.12)"},G=x.useRef(null),[m,ee]=x.useState("standard");x.useEffect(()=>{const t=G.current;if(!t)return;const A=()=>ee(xe(t.getBoundingClientRect().height));if(A(),typeof ResizeObserver>"u")return;const O=new ResizeObserver(A);return O.observe(t),()=>O.disconnect()},[]);const[j,R]=x.useState(0),[L,Y]=x.useState(!1),te=u?u.id:null;x.useEffect(()=>{L||R(0)},[te,L]);const H=!L&&u&&u.beats||[],T=H[j]||null,M=x.useCallback(()=>{Y(!0),R(0),W&&W(u)},[W,u]),ae=x.useCallback(()=>{j+1<H.length?R(j+1):M()},[j,H.length,M]),ne=x.useCallback(t=>{z&&z(t);const O=(u&&u.beats||[]).findIndex(de=>de.speaker===t);O<0||(Y(!1),R(O))},[u,z]),ie=p?"art/acad_hall_light.webp":"art/acad_hall_dark.webp",[q,se]=x.useState(!0),C=m==="standard"||m==="expanded",re=m==="minimum"?"74%":m==="compact"?"62%":"50%",oe=m==="minimum"?"max(140px, min(200px, calc(100% - 522px)))":m==="compact"?"max(145px, min(220px, calc(100% - 522px)))":m==="standard"?"max(150px, min(240px, calc(100% - 596px)))":"max(160px, min(280px, calc(100% - 596px)))",$=b||h.name,le=$.length>15?"clamp(6.6px, 12.4cqw, 15px)":$.length>11?"clamp(7.2px, 13.6cqw, 17px)":"clamp(8px, 15cqw, 19px)";return e.jsxs("div",{className:"acadHome",style:{"--satH":re,"--stageH":oe},children:[e.jsx("style",{children:`
        /* TWO VOICES, the same split the Arcade uses: an editorial serif for
           display, a clean sans for anything read as data. The Academy is a
           library, not a terminal, and the skin's display face is a squared
           techno on several skins. The skin still owns every COLOUR. */
        .acadSerif { font-family: 'Playfair Display', 'Spectral', Georgia, 'Times New Roman', serif; }
        .acadSans { font-family: 'Archivo', system-ui, -apple-system, 'Segoe UI', sans-serif;
          font-variant-numeric: tabular-nums lining-nums; }
        /* ONE SCREEN BY CONSTRUCTION. Only .acadStage may grow; every other row
           declares its height, so the page cannot be pushed past the fold by a
           long technique name or an extra line of copy. */
        /* ---- IT SCROLLS RATHER THAN CLIPPING (kkd-1059) -----------------
           This was overflow:hidden, and "one screen, no scrolling" has been the
           room's hard rule since kkd-1025. That rule was safe while the page's
           content was fixed and fitted. The owner has now added the course
           panel and a CONTINUE button, and MEASURED, the column needs 671px on
           a 360x640 phone where 539 exist.
           Hidden does not mean "tidy" there, it means the last 132px are
           INVISIBLE -- and the last thing on this page is now the primary
           action. Clipping the CTA is strictly worse than a short phone
           scrolling. At the stated target of 390x844 nothing scrolls: the
           stage's own height is derived so the column lands exactly. */
        .acadHome { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
          display: flex; flex-direction: column;
          padding: 0 11px calc(env(safe-area-inset-bottom, 0px) + 4px);
          box-sizing: border-box; }
        /* THE STAGE TAKES THE SLACK ON A TALL PHONE (kkd-1030). It was capped
           at 222px everywhere, which is right at 360x640 -- there are 15px
           spare -- and leaves a 90px dead band mid-page at 390x844, where
           there are 169. The cap is now per mode, so the room gets grander
           where there is room to be grand and does not move at all where there
           is not. The var is set from the MEASURED home box rather than a
           media query, so it agrees with the number the budget was taken
           against. (No backticks in here: this comment lives inside a JS
           template literal, and one would close the string -- kkd-1021 lost an
           hour to exactly that, with esbuild reporting the error lines away.) */
        /* ---- THE HERO IS CONTENT-DRIVEN (kkd-1063) ----------------------
           A declared height became a MINIMUM. A fixed height is what turns a
           longer description into a clipped one -- the row cannot grow, so the
           copy has to shrink or vanish. The derived value is the FLOOR the room
           needs now, and a long authored description pushes the page down
           instead of losing its own ending. The page already scrolls.
           (No backticks in this comment: it lives inside a JS template literal
           and one would close the string -- which is exactly how it was first
           written, and the same trap kkd-1021 lost an hour to.) */
        .acadStage { flex: 0 0 auto; min-height: var(--stageH, min(222px, 27.5vh)); display: grid;
          /* ---- THE STATIONS STOPPED STANDING ON THE TEACHERS (kkd-1057)
               .80fr each put an opaque card across Tez's arm and Lulu's chest,
               and the owner's note was that Lulu "looks weird and is blocked by
               the stuff in her way". Narrowing them gives the room back to the
               two people in it AND widens the lectern, which is the same fix
               twice: the plate is a fixed percentage of the artwork, so a wider
               centre is a bigger writing surface for the one line on this page
               that says what to do next.

               .66fr WAS TOO FAR, and shot down: the stations clipped their own
               authored copy ("112 boards, five chapters,..") and the lectern
               grew until it covered Lulu's face, which is trading one blocked
               character for another. Most of the room this needed was VERTICAL
               and came from deleting the sample board -- the columns only had
               to give back a little. */
          grid-template-columns: minmax(0,.78fr) minmax(0,1.56fr) minmax(0,.78fr);
          gap: 2.2%; align-items: end; }
        /* THE STATIONS SIT IN THE BOTTOM HALF (kkd-1030, owner's note). They
           used to stretch the full height of the stage, which put an opaque
           card across the whole aisle and left the teachers as a sliver at the
           screen edge. Dropping them to the lower portion gives the room its
           upper half back -- the figures now stand BEHIND a counter rather
           than behind a wall -- and costs nothing, because the row's height is
           unchanged and only the card inside it got shorter. */
        .acadSat { display: flex; flex-direction: column; align-items: center;
          justify-content: space-between; gap: 2px; text-align: center; min-width: 0;
          height: var(--satH, 62%);
          padding: 6px 5px 6px; border-radius: 13px; box-sizing: border-box; }
        /* ---- THE FAMILIES ARE ONE MODULE, NOT FIVE CARDS (kkd-1056) ----
           They were five bare buttons under a centred rule, which read as five
           more items in a page that already had eight. A single restrained
           panel says "this is one navigation control" without adding a card
           per family -- and it is what lets the index action belong to the
           section instead of becoming a ninth destination. */
        .acadFamBox { border: 1px solid var(--famEdge); border-radius: 12px;
          background: var(--famFill); padding: 8px 9px 9px; }
        /* A TILE, NOT A BANNER. Two across a 390 page is 180px each behind a
           44px icon, which stretches the object out of the shape the campaign
           established. Bounded and centred, they stay tiles -- and stay wider
           than a dock tile, which is the whole hierarchy between the two rows. */
        .acadPrime { display: grid; grid-template-columns: repeat(2, minmax(0, 148px));
          justify-content: center; gap: 10px; }
        /* FOUR ACROSS AT 390, wrapping to two before a tile is squeezed below
           the width its two label lines need. */
        /* THE FLOATING LAYER. Absolute over the stage, and it does not take
           taps -- only the bubbles inside it do, so the hall behind stays
           inert rather than becoming one enormous button. */
        /* The docked fallback rows, used in the two tight modes. Bounded and
           centred so the pair stays a pair of tiles rather than two banners.
           NO BACKTICKS IN HERE: this block is a JS template literal, and one
           closed the string mid-comment when this was written. */
        .acadPrime { display: grid; grid-template-columns: repeat(2, minmax(0, 148px));
          justify-content: center; gap: 10px; }
        .acadDock { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
        /* FOUR ACROSS EVEN AT 320. The old rule wrapped to two rows below
           360px, from a time when a tile's label could not wrap and a narrow
           one cut its own name. Labels wrap now (see .nameSub), and the second
           row costs 57px on the one screen size that has none to spare -- it
           was 183px of scroll and is 126px. Measured at 320: four tiles in
           298px is 74px each, which still clears the 44px hit area. */
        /* THE ROOM REGION. It takes the column's leftover, so its BOTTOM edge
           is the top of the course cluster at every screen height -- which is
           what the lower pair of bubbles hangs from. */
        .acadMid { position: relative; flex: 1 1 auto; min-height: 0;
          display: flex; flex-direction: column; gap: 10px; }
        /* WHERE NOTHING FLOATS, THE WRAPPER SHOULD NOT EXIST (kkd-1082).
           It is only a positioning context for the bubbles. In the two tight
           modes there are no bubbles, and a flex child with min-height: 0 in
           an over-full column SHRINKS BELOW ITS CONTENT -- so the caption
           inside it overflowed and the docked rows were painted straight over
           it. At 320x640 the authored description was reduced to two syllables
           visible in the gap between two cards.
           display: contents removes the box and leaves its children in the
           column, which is what the tight modes had before any of this. */
        .acadMidFlat { display: contents; }
        /* The two cards either side of CONTINUE. Fixed, like the campaign's
           own .dockSide -- 76px, 66px below 360 -- so the button shares what
           is left instead of the cards absorbing the whole shortfall. */
        .acadFlank { flex: 0 0 76px; min-width: 0; }
        @media (max-width: 360px) { .acadFlank { flex-basis: 66px; } }
        .acadFloor { position: relative; flex: 1 1 auto; min-height: 0; }
        .acadFloat { position: absolute; inset: 0; pointer-events: none; z-index: 2; }
        /* 72px, not 84 (kkd-1083). Two stacks of 84 ran 160pt down both edges
           and read as walls rather than as small cards floating over a room,
           and the wider plate covered more of a painted figure where it
           crosses. MEASURED at four widths: the binding label ACADEMY LESSONS
           holds at two lines all the way down to 64px, so the narrowing costs
           no wrapping -- and 72 is still well past the 44px hit target.
           WHAT IT DOES NOT DO is stop a card crossing a figure's legs. That is
           the composition the owner's own mockup has, and academyCast records
           it: the card crosses at about knee height and the room takes over
           below it. The cards are the front of the room. */
        .acadBubble { position: absolute; pointer-events: auto; width: 72px; max-width: 22%; }
        /* TWO A SIDE, HIGH, so the middle -- lectern and teachers -- is clear.
           Percentages rather than pixels: the stage is between 200 and 340px
           tall depending on the room, and a fixed offset would drop the lower
           pair onto a face at one end of that range. */
        /* ALL FOUR BELOW THE TEACHERS, TWO A SIDE (kkd-1080).
           The first arrangement put a pair in the top corners, which is where
           the campaign home puts its two -- and that works there because its
           corners are sky. These corners are not: MEASURED, the two figures
           run from y=156 to y=453 in a 743px page and they stand at the very
           edges, so a card in the top-left corner sits on Dr Tez's head. It
           did, and his hair came out from under it.

           So they hang from the FOOT of the room instead, stacked, in the band
           between the teachers' feet and the course cluster. Anchored to the
           bottom rather than to a percentage, because the room is between 200
           and 340px tall and a percentage lands on a face at one end of it. */
        .acadBubble0 { left: 0; bottom: 78px; }
        .acadBubble1 { right: 0; bottom: 78px; }
        .acadBubble2 { left: 0; bottom: 0; }
        .acadBubble3 { right: 0; bottom: 0; }
        @media (max-width: 359px) { .acadBubble { width: 74px; } }
        /* THE WHOLE ITEM IS THE TARGET, not the circular artwork. Medallion,
           name and count sit inside one button with its own padding, so the
           reachable area is the full column rather than a 62px disc. */
        .acadFamBtn { border-radius: 9px; padding: 3px 1px 4px; border: 1px solid transparent;
          transition: transform .09s ease, border-color .12s ease, background-color .12s ease; }
        .acadFamBtn:active { transform: translateY(1px); border-color: var(--famEdge);
          background: var(--famPress); }
        .acadFamBtn:focus-visible, .acadDoor:focus-visible, .acadIndex:focus-visible {
          outline: 2px solid var(--focus); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .acadFamBtn { transition: none; }
          .acadFamBtn:active { transform: none; } }
        /* ONE DOOR MAY TAKE THE WHOLE ROW. Sixteen authored lessons against two
           supporting rooms -- three equal cards asserted they were peers. */
        .acadDoorWide { grid-column: 1 / -1; }
        /* FOUR DOORS, TWO BY TWO (kkd-1052). Three columns left THE LIBRARY
           alone on its own row beside two empty cells, which reads as a door
           that fell off rather than the fourth of four. Two columns fills both
           rows, costs the same height, and gives each card enough width that
           its title stops breaking mid-phrase. */
        .acadDoors { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; }
        .acadPress { transition: transform .09s ease; }
        .acadPress:active { transform: translateY(1px); }
        @media (prefers-reduced-motion: reduce) { .acadPress, .acadPress:active { transition: none; transform: none; } }
        /* The title gives way to a bubble in the SAME box. Both are absolute
           inside a fixed-height row, so neither can move the Stage. */
        /* ---- THE ROW TAKES THE HEIGHT ITS VOICE NEEDS (kkd-1081) --------
           This was a fixed 72px, and the reason was written down: "at 360x640
           the five rows leave 15px going spare", so a growing row would have
           pushed the page off the screen. There are no longer five rows -- the
           dock left the column at kkd-1080 -- and the leftover now collects in
           one spacer above the course cluster.
           MEASURED: a three-line speech card is 92px, so the lectern's crown
           started 13px inside it and the card was printed across the top of
           the art. The row is its content's height now, with the old 72 as a
           floor so the plaque state does not shrink the room. */
        .acadIdent { position: relative; flex-shrink: 0; min-height: 72px; }
        .acadIdentFill { position: absolute; inset: 0; display: flex;
          flex-direction: column; align-items: center; justify-content: center; }
        @keyframes acadSpeakIn { from { opacity: 0; transform: scale(.97); }
          to { opacity: 1; transform: scale(1); } }
        @keyframes acadTitleIn { from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          [class*="acadSpeak"], .acadTitleAnim { animation: none !important; }
        }
      `}),e.jsxs("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none"},children:[e.jsx("img",{src:ie,alt:"",decoding:"async",fetchpriority:"low",onError:t=>{t.currentTarget.style.display="none"},style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 12%"}}),e.jsx("span",{style:{position:"absolute",inset:0,background:`linear-gradient(180deg,
             ${p?"rgba(255,255,255,.10)":"rgba(6,8,22,.20)"} 0%,
             ${p?"rgba(255,255,255,.02)":"rgba(6,8,22,.04)"} 18%,
             ${p?"rgba(255,255,255,.10)":"rgba(6,8,22,.14)"} 44%,
             ${p?"rgba(255,255,255,.34)":"rgba(6,8,22,.42)"} 62%,
             ${p?"rgba(255,255,255,.52)":"rgba(6,8,22,.62)"} 100%)`}})]}),e.jsx(Se,{present:_,mode:m,paper:p,debug:Z,activeSpeaker:T?T.speaker:null,mood:u&&u.mood||"idle",reduceMotion:I,tappable:[...new Set((u&&u.beats||[]).map(t=>t.speaker))],onTapCharacter:ne}),e.jsxs("div",{ref:G,style:{position:"relative",zIndex:1,display:"flex",flexDirection:"column",justifyContent:"flex-start",gap:10,height:"100%",minHeight:0},children:[e.jsxs("div",{className:"acadIdent",style:{textAlign:"center"},children:[e.jsxs("div",{className:`acadIdentFill${T?"":" acadTitleAnim"}`,style:{opacity:T?0:1,pointerEvents:T?"none":"auto",transition:I?"none":"opacity .18s ease",animation:T||I?"none":"acadTitleIn .22s ease both"},children:[e.jsx("h1",{className:"acadSerif",style:{margin:0,fontSize:41,fontWeight:700,letterSpacing:1.5,lineHeight:1.02,color:n,textShadow:p?"none":"0 2px 16px rgba(0,0,0,.55)"},children:"ACADEMY"}),e.jsx("p",{className:"acadSans",style:{margin:"3px 0 0",fontSize:12,color:r,lineHeight:1.3},children:"Study how KenKen works."})]}),T?e.jsx(ke,{beat:T,mode:m,gold:n,ink:d,flow:m==="standard"||m==="expanded",panel:o,hairline:c,reduceMotion:I,more:j+1<H.length,soloed:m==="minimum"&&(_||[]).length>1,onAdvance:ae,onDismiss:M}):null,e.jsxs("button",{type:"button",onClick:D,className:"acadPress","aria-label":"How to learn: what the Academy is for",style:{position:"absolute",right:0,top:14,width:60,minHeight:44,background:"none",border:"none",padding:0,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:1},children:[e.jsx(Te,{src:"art/acad_ico_help.webp",h:34}),e.jsx("span",{className:"acadSans",style:{fontSize:7.5,fontWeight:800,letterSpacing:.8,color:r,whiteSpace:"nowrap",padding:"2px 5px 3px",borderRadius:6,background:p?"rgba(255,252,246,.86)":"rgba(10,8,26,.78)",border:`1px solid ${c}44`},children:"HOW TO LEARN"})]})]}),e.jsxs("div",{className:C?"acadMid":"acadMidFlat",children:[e.jsxs("div",{className:"acadStage",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("button",{type:"button",onClick:k||Q,className:"acadPress","aria-label":b?`${S}: ${b}`:`Today's focus: ${h.name}. ${h.what}`,style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:2,minWidth:0,padding:0,alignSelf:"stretch",background:"none",border:"none",cursor:"pointer",textAlign:"center"},children:e.jsxs("span",{style:{position:"relative",display:"block",lineHeight:0,width:m==="minimum"?"84%":m==="compact"?"92%":"100%"},children:[q?e.jsx("img",{src:`art/acad_lectern_${p?"light":"dark"}.webp`,alt:"","aria-hidden":"true",decoding:"async",onError:()=>se(!1),style:{width:"100%",height:"auto",display:"block",objectFit:"contain",filter:"drop-shadow(0 6px 14px rgba(0,0,0,.55))"}}):null,q?e.jsxs("span",{style:{position:"absolute",left:`${B[p?"light":"dark"].l}%`,top:`${B[p?"light":"dark"].t}%`,width:`${B[p?"light":"dark"].w}%`,height:`${B[p?"light":"dark"].h}%`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:1,overflow:"hidden",padding:"3% 4%",boxSizing:"border-box",lineHeight:1.02,borderRadius:4,containerType:"inline-size",background:"linear-gradient(180deg, rgba(247,238,214,.42), rgba(240,228,196,.30))"},children:[e.jsx("span",{className:"acadSerif",style:{fontSize:"clamp(5.2px, 8cqw, 10px)",fontWeight:700,letterSpacing:m==="minimum"?.5:1.1,color:"#6a4a12",whiteSpace:"nowrap"},children:S||"TODAY’S FOCUS"}),e.jsx("span",{className:"acadSerif",style:{fontSize:le,fontWeight:700,color:"#2c1d5e",lineHeight:1.04,display:"-webkit-box",WebkitLineClamp:$.length>15?3:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:$})]}):e.jsxs("span",{className:"acadSerif",style:{display:"block",fontSize:13,fontWeight:700,color:n,padding:"6px 0"},children:[S||"TODAY’S FOCUS"," · ",b||h.name]})]})}),e.jsx("span",{"aria-hidden":"true"})]}),h.line?e.jsx("div",{style:{display:"flex",justifyContent:"center"},children:e.jsx("span",{className:"acadSans",style:{fontSize:10.5,lineHeight:1.45,color:r,display:"block",overflow:"visible",whiteSpace:"normal",textAlign:"center",maxWidth:300,padding:"6px 12px 7px",borderRadius:9,boxSizing:"border-box",background:p?"rgba(255,252,246,.86)":"rgba(10,8,26,.78)",border:`1px solid ${c}44`,backdropFilter:"blur(3px)",WebkitBackdropFilter:"blur(3px)"},children:h.line})}):null,C&&w&&w.length?e.jsx("div",{className:"acadFloor",children:e.jsx("div",{className:"acadFloat",children:w.map((t,A)=>e.jsx("span",{className:`acadBubble acadBubble${A}`,children:e.jsx(F,{style:N,artSrc:t.art,lead:"title",kicker:t.title,tone:t.c,onPress:t.go,aria:t.aria})},t.k))})}):null]}),C?null:e.jsxs(x.Fragment,{children:[e.jsx("div",{className:"acadPrime",children:(g||[]).map(t=>e.jsx(F,{style:N,artSrc:t.art,lead:"title",kicker:t.title,name:t.name,tone:t.c,onPress:t.go,aria:t.aria},t.k))}),e.jsx("div",{className:"acadDock",children:(w||[]).map(t=>e.jsx(F,{style:N,artSrc:t.art,lead:"title",kicker:t.title,name:t.name,tone:t.c,onPress:t.go,aria:t.aria},t.k))})]}),y?e.jsx(be,{...y,S:s,tight:m==="minimum"||m==="compact",gold:n,ink:d,ink2:r,ink3:f,panel:o,hairline:c,paper:p,flank:C?(g||[]).slice(0,2).map(t=>e.jsx(F,{style:N,artSrc:t.art,lead:"title",kicker:t.title,name:t.name,tone:t.c,onPress:t.go,aria:t.aria},t.k)):null}):null]})]})}export{je as default};
