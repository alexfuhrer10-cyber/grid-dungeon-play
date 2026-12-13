import{R as z,j as t,r as F}from"./vendor-BriE5KIz.js";import{A as V}from"./ArcadeEmblems-DrJLHRHg.js";import{A as Re,P as ve}from"./PinnedShelf-C0wg6w8F.js";import{r as Ce,m as Ie,F as Ne,f as Oe,a as le,M as ze,b as $e,P as De,S as Me,h as Te,c as ie,t as We,n as Le,d as _e,e as Pe,g as Fe,i as Be,A as Ge,o as Ue,j as qe}from"./index-o5mcf5g6.js";import{m as Y,l as Ke,i as H,r as ne,t as re}from"./arcadeInk-ClZTNBUD.js";import{a as Ye}from"./proveIt-B6_mraKb.js";const oe={w:642,h:630},He=oe.w/oe.h,de=.03,Ve=.545,Ze=.0938,Xe=.5244,Qe=.92,Je=Xe*Qe,et=.3,he=a=>(Ve-2*de)*a,ce=a=>Ze*a/He*.82,tt=(a,e,l,{floor:f=6,step:c=.25}={})=>{const s=ce(e);if(!a||!e)return Math.max(f,s);const d=he(e),k=y=>l(a,y)+et*a.length<=d;let x=s;for(;x>f&&!k(x);)x-=c;return Math.max(f,x)};function se({S:a,TH:e,ink:l,art:f,glyph:c,title:s,dot:d,badge:k,ariaLabel:x,onPress:y}){const[S,r]=z.useState(!1),w=f&&!S;return t.jsxs("button",{type:"button",className:"arcPress arcRoomBtn",onClick:y,"aria-label":x||s,style:{position:"relative",display:"flex",flexDirection:"column",alignItems:"center",gap:3,width:"100%",minWidth:0,minHeight:44,boxSizing:"border-box",padding:"6px 4px 6px",borderRadius:14,cursor:"pointer",textAlign:"center",containerType:"inline-size",background:e.surf,backgroundImage:"linear-gradient(176deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0) 42%, rgba(0,0,0,0.055) 100%)",border:`1px solid ${e.reward}4d`,boxShadow:`0 8px 18px ${e.bgDeep||e.bg}45, 0 2px 4px ${e.bgDeep||e.bg}30`},children:[t.jsx("span",{"aria-hidden":"true",style:{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",maxWidth:62,aspectRatio:"1",flexShrink:0},children:w?t.jsx("img",{src:f,alt:"",decoding:"async",loading:"lazy",onError:()=>r(!0),style:{width:"100%",height:"100%",objectFit:"contain",display:"block"}}):c||null}),t.jsx("span",{className:"arcTitleSerif",style:{display:"block",width:"100%",minWidth:0,fontSize:"clamp(7px, 16.4cqw, 10.5px)",fontWeight:800,letterSpacing:.2,lineHeight:1.16,color:l,overflowWrap:"break-word"},children:s}),t.jsx("span",{"aria-hidden":"true",style:{...a.display,fontSize:10.5,lineHeight:1,marginTop:0,color:l,opacity:.8},children:"›"}),k?t.jsx("span",{"aria-hidden":"true",style:{position:"absolute",top:-4,right:-4,minWidth:15,height:15,borderRadius:8,padding:"0 4px",boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8.5,fontWeight:800,lineHeight:1,color:"#ffffff",background:"#c0392f",border:`2px solid ${e.surf}`},children:k}):d?t.jsx("span",{"aria-hidden":"true",style:{position:"absolute",top:-3,right:-3,width:8,height:8,borderRadius:"50%",background:"#c0392f",border:`2px solid ${e.surf}`}}):null]})}const at="820 / 1773";function it({TH:a,paper:e,children:l}){const f=e?"art/arc_hall_light.webp":"art/arc_hall_dark.webp",c=e?"255, 253, 248":"150, 170, 220",s=e?"26, 30, 58":"4, 6, 18";return t.jsxs("div",{style:{position:"relative",isolation:"isolate",background:a.bg,flex:"1 1 auto",display:"flex",flexDirection:"column"},children:[t.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,zIndex:0,overflow:"hidden",borderRadius:16,pointerEvents:"none"},children:t.jsxs("span",{style:{position:"absolute",left:0,right:0,top:0,aspectRatio:at},children:[t.jsx("img",{src:f,alt:"",decoding:"async",fetchpriority:"low",onError:d=>{d.currentTarget.style.display="none"},style:{display:"block",width:"100%",height:"100%",objectFit:"cover",filter:e?"saturate(1.24) contrast(1.17)":"saturate(1.18)"}}),t.jsx("span",{style:{position:"absolute",inset:0,background:`radial-gradient(78% 20% at 50% 5%,
               rgba(${c}, ${e?.3:.18}) 0%,
               rgba(${c}, ${e?.14:.09}) 46%,
               rgba(${c}, 0) 100%),linear-gradient(180deg,
               rgba(${s}, 0) 52%,
               rgba(${s}, ${e?.09:.05}) 74%,
               rgba(${s}, ${e?.18:.1}) 100%),radial-gradient(112% 74% at 50% 33%,
               rgba(${s}, 0) 0%,
               rgba(${s}, 0) 40%,
               rgba(${s}, ${e?.17:.14}) 74%,
               rgba(${s}, ${e?.33:.3}) 100%)`}}),t.jsx("span",{style:{position:"absolute",inset:0,mixBlendMode:"overlay",background:`linear-gradient(180deg,
               rgba(${e?s:c}, 0) 38%,
               rgba(${e?s:c}, ${e?.27:.11}) 62%,
               rgba(${e?s:c}, ${e?.42:.17}) 100%)`}})]})}),t.jsx("div",{style:{position:"relative",zIndex:1,flex:"1 1 auto",display:"flex",flexDirection:"column"},children:l})]})}function ft({S:a,TH:e,onPaper:l,allowanceLeft:f,allowanceTotal:c,plays:s={},save:d={},onLaunch:k,onDetails:x,onLearnMore:y,onLibrary:S,sfx:r,onFloorClaim:w,todayKey:$,onEquipCosmetic:B,onSeenFloor:j,onTodayPicture:R,revealNew:D=!1}){const[M,o]=F.useState(!1),[p,u]=F.useState(!0),[E,T]=F.useState(!0),[v,pe]=F.useState(96),Z=z.useRef(null);z.useEffect(()=>{const i=Z.current;if(!i||typeof ResizeObserver>"u")return;const n=new ResizeObserver(([h])=>{const g=Math.max(40,Math.floor(h.contentRect.width*.92));pe(m=>Math.abs(m-g)>1?g:m)});return n.observe(i),()=>n.disconnect()},[]);const G=i=>H(l?l(i):i,e.bg,4.5),ge=!!(l&&l("#ffffff")!=="#ffffff"),W=(i,n)=>{let h=l?l(i):i;for(let g=0;g<4;g++){const m=n.find(A=>ne(h,A)<4.5);if(!m)break;h=H(h,m,4.5)}return h},fe=[Y(e.bg,e.surf,.95),Y(e.bg,e.info,.15)],ue=i=>{let n=e.text3;for(let h=0;h<4;h++){const g=i.find(m=>ne(n,m)<4.5);if(!g)break;n=H(n,g,4.5)}return n},C=$||new Date().toISOString().slice(0,10),L=d.achv||{},xe=d.arcadeStats||{},_=d.floor||{},X=i=>{r&&r.unlock(),k(i)},be=i=>{r&&r.tick&&r.tick(),(x||k)(i)},me=i=>{const n=Ge.filter(h=>h.game===i);return n.length?{ladder:n,got:n.filter(h=>L[h.id]).length}:null},we=({id:i,color:n,size:h=7})=>{const g=me(i);if(!g)return null;const m=g.got>=g.ladder.length;return t.jsx("span",{"aria-label":`${g.got} of ${g.ladder.length} mastery`,style:{display:"inline-flex",gap:4,alignItems:"center"},children:g.ladder.map((A,st)=>t.jsx("span",{style:{width:h,height:h,borderRadius:"50%",background:L[A.id]?m?e.reward:n:"transparent",border:`1.5px solid ${L[A.id]?m?e.reward:n:`${e.hairline2}aa`}`,transform:L[A.id]?"none":"scale(0.82)"}},A.id))})},ye=i=>{const h=(xe[i]||{}).bestScore||0;return h>0?h.toLocaleString():"—"},U=Ye(Ce(d)),Q=Ie(C),I=Ne.slice(),q=Math.max(0,I.findIndex(i=>i.launch.type===Q)),b=I.slice(q).concat(I.slice(0,q)).find(i=>!U(i))||I[q]||I[0],P=v/Je,ke=z.useMemo(()=>{const i=b.short||"";let n=null;try{n=document.createElement("canvas").getContext("2d")}catch{n=null}return n?tt(i,P,(g,m)=>(n.font=`700 ${m}px 'Playfair Display','Spectral',Georgia,'Times New Roman',serif`,n.measureText(g).width)):Math.max(6,Math.min(ce(P),he(P)/(.72*(i.length||1))))},[b.short,P]),Ee=U(b),Se=_.marqueeDay===C,je=b.launch.type===Q,N=(()=>{const{fill:i,ink:n}=Ke(e.reward,8);return{face:i,ink:n,foot:Y(i,n==="#ffffff"?"#000000":"#ffffff",.2)}})(),J=_.fills||0,ee=J>=ie,O=Oe(C),K=_.tasksDay===C?_:{prog:{},done:{}},te=O.filter(i=>(K.done||{})[i.id]).length,Ae=Math.max(0,O.length-te)+(ee?1:0),ae=O.reduce((i,n)=>i+((K.done||{})[n.id]?0:n.pays),0);return t.jsx("div",{style:{position:"absolute",inset:0,overflowY:"auto",WebkitOverflowScrolling:"touch",boxSizing:"border-box",padding:"0 12px calc(env(safe-area-inset-bottom, 0px) + 4px)"},children:t.jsxs("div",{style:{width:"100%",maxWidth:le,margin:"0 auto",minHeight:"100%",display:"flex",flexDirection:"column"},children:[t.jsx(Re,{}),t.jsx("style",{children:`
        /* THE STAGE. The machine's column is wider than the rails on purpose --
           three equal columns is the "everything weighs the same" shape this
           rebuild exists to end. Below 560px the rails drop under the machine
           rather than squeezing three columns into illegibility; the hierarchy
           is what has to survive the reflow, not the exact geometry. */
        /* THE STAGE STOPPED CENTRING ITSELF (kkd-1173). With YOUR ARCADE gone
           the stage is the page's only flexible row, so it took the whole 85px
           the panel used to occupy and then CENTRED the machine inside it --
           spending half of the recovered space as dead air above the cabinet,
           which pushed TONIGHT'S MACHINE away from the machine it names. The
           brief asks for the opposite on both counts: the label belongs close
           to the cabinet, and the room gets the space back.
           CORRECTED BY THE OWNER (kkd-1176). I first let the stage keep
           flexing and argued the 116px band it opened between the console and
           the pinned row was "the room". It is not -- it is the void, and the
           owner's note is unambiguous: "the huge dead space is gone... that is
           what makes the new composition feel finished." PINNED PUZZLES begins
           almost immediately after the machine now.
           The slack that frees goes UP, not down: the title gets the breathing
           room the brief always asked for, the machine grows into what is
           left, and the strip under the cards stays a floor rather than a hole.
           A hall is not made by leaving a gap in the middle of it. */
        .arcStage { display: grid; grid-template-columns: 1fr; gap: 10px;
          flex: 0 1 auto; align-content: start; }
        .arcRail { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
        /* THE SATELLITES DO NOT FILL THE RAILS -- THAT IS THE DESIGN (kkd-1148).
           The reference puts three small objects in a wide bright room, and the
           room between them is doing as much work as they are. So the rails are
           narrow and the machine's column is more than three times either of
           them: a satellite that grew to fill its rail would be back to
           competing with the cabinet, which is what the first rebuild did.
           MEASURED OFF THE REFERENCE: its rails are ~62px of a ~470px page and
           the cabinet ~205px, which is this ratio. At the 390px target that is
           rails ~61px and a ~221px machine -- and the rails only ever have to
           hold two short words, because a satellite carries identity and an
           indicator and nothing else. */
        @media (min-width: 360px) {
          /* RE-TUNED (kkd-1167). At 0.72fr with a 3% gap the rails measured
             61px of a 366px stage -- 16.7%, against the brief's ~18% -- and the
             gaps alone were eating 22px. Narrowing the gap and widening the
             rails spends that on the SATELLITES, which the brief wants larger,
             without taking it from the machine: measured at 390px this is rails
             65.6px and a 218.7px machine, where the drawn cabinet still lands
             +11% on where it started, inside the brief's 8-12% band. */
          /* THE CABINET IS THE PAGE (kkd-1176). Removing the void left height
             to spend and the owner spends it on the machine: "the cabinet is
             larger and more dominant". The rails only lose what they can --
             the side cards must NOT get smaller ("without becoming larger
             overall" cuts both ways) -- so the machine takes the gaps instead,
             which were 8px each and are now 4. Measured at 390px: the machine
             column goes 227 -> 241 and the rails hold at 62. */
          .arcStage { grid-template-columns: 0.72fr 2.9fr 0.72fr; align-items: stretch; gap: 1.1%; }
          /* WHERE EACH ONE STANDS beside the machine, which is the other half
             of "these float in a room". One card centres on the cabinet's
             screen; the pair on the right starts level with its marquee. */
          .arcRailL { justify-content: center; }
          .arcRailR { justify-content: center; }
          /* AND THEY CENTRE ON THE CABINET, NOT ON THE COLUMN (kkd-1167).
             The rails stretch the whole stage row, so 'center' put both cards
             at y=319 -- level with the seam where the control console starts,
             which is the least interesting part of the machine. The brief
             wants them around its upper/middle, framing the hero.
             The padding is the console's own height: it takes the console out
             of the rail's reckoning, so 'center' then centres the pair on
             everything ABOVE it -- the eyebrow and the cabinet art. Measured
             at 390px that moves them from 319 to 268, against the cabinet
             art's true centre of 266. It is optical, not arithmetic, which is
             what the brief asks for; the console's height moves a little with
             the machine description, and a few pixels of drift on a card
             floating in a painted room is invisible. */
          .arcRailL, .arcRailR { padding-bottom: 104px; }
        }
        /* Below 360 the machine takes the whole width and the three satellites
           pair up beneath it AS ONE EVEN ROW -- a 62px rail and a 124px rail
           side by side would say one of the three matters more, and none of
           them does. A 1fr/2fr split with the right rail turned horizontal is
           three equal thirds by construction. (NO BACKTICKS IN HERE: this is a
           CSS comment inside a JS template literal, and one ends the string --
           esbuild then reports the error several lines later, at the comment's
           END, which is how this cost an hour at kkd-1022.)
           */
        @media (max-width: 359px) {
          .arcStage { grid-template-columns: 1fr 1fr; gap: 8px; }
          .arcMachine { order: -1; grid-column: 1 / -1; }
          .arcRailL, .arcRailR { flex-direction: row; align-items: stretch; gap: 8px; padding-top: 0; }
          .arcRailL > *, .arcRailR > * { flex: 1 1 0; min-width: 0; }
          /* AND THE CABINET IS CAPPED HERE, WHICH IS THE OPPOSITE OF WHAT IT
             looks like. Full width on a 320px phone the art alone measured
             296x391, so the machine plus its body filled the entire 568px
             viewport and NOTHING else on the page was visible without
             scrolling -- not the satellites, not the status plate, not the
             pinned row. The brief's own rule for a short device is that those
             survive and the pinned cards may take a small scroll, which is a
             cap on the hero, not a shrink of everything else.
             WIDTH, NEVER HEIGHT (kkd-1023): a maxHeight with object-fit
             contain letterboxes the frame inside its box, and the marquee and
             screen overlays are positioned as percentages OF THAT BOX, so they
             slide straight off the artwork. The body below follows the wrap's
             width by construction, so the two halves stay one object. */
          /* RE-DERIVED FOR THE CROPPED ART (kkd-1167). This cap is a HEIGHT
             budget wearing a width's clothes, and the crop changed the rate
             the two convert at: the export went from 720x650 to 642x630, so
             the same width now buys 9% more height. At 196 the machine and its
             console pushed the satellites under the bottom nav on a 320x568
             phone -- the exact failure this cap was written to prevent.
             196 * (650/720) / (630/642) = 180, which reproduces the old
             rendered HEIGHT of 177px exactly. The machine does not lose
             anything by it: the drawn cabinet fills 91% of the cropped frame
             against 81% of the padded one, so it still comes out slightly
             wider here (164px against 159px) than it was before the crop. */
          .arcCabWrap { max-width: 180px; margin: 0 auto; }
        }
        /* ---- THE CABINET'S LOWER HALF ------------------------------------
           The art stops below the control deck. This continues it: the same
           dark enamel, a gold hairline down each side and a heavier gold plinth
           at the foot, inset to the silhouette's width at the crop line (13%
           and 92% of the frame) so the two halves read as one object. It is
           NOT a card -- no radius at the top, because the top is a join. */
        /* CONSTRAIN THE WIDTH, NOT THE HEIGHT (kkd-1023). A maxHeight with
           object-fit: contain letterboxes the frame inside its box -- and the
           marquee and screen overlays are positioned as percentages OF THAT
           BOX, so the moment it letterboxed they slid off the artwork.
           The frame's aspect is CAB_AR in marqueeFit.js. Height has to fit
           above the fold, so height is the input and the width follows from
           it, which also keeps the CSS body below exactly as wide as the art
           so the two still read as one object. */
        .arcCabWrap { width: 100%; }
        /* THE CABINET'S LOWER BODY IS THE CAMPAIGN'S GLASS NOW (kkd-1149, the
           owner's call): "instead of the dark blue ... use the colour from the
           Campaign page buttons -- it keeps consistency between pages". This
           was an opaque midnight slab; it is the same smoked glass the
           Campaign's THE ALGORITHM / HIDDEN PAGES / TODAY rails are made of,
           so the hall shows through it the way the Campaign's sky shows
           through those. The alpha is 0.82 rather than the Campaign's 0.62,
           and that is measured, not preference -- see arcadeInk's PANEL note
           and tools/panel-ground.mjs: over this hall's blown-out windows, 0.62
           puts the Campaign's own sub ink at 2.55:1.
           The gold edge stays. The owner asked to replace the BACKGROUND. */
        /* THE MACHINE'S OWN LOWER CHASSIS (kkd-1180).
           ---------------------------------------------------------------
           Everything before this drew the console: a tinted plate, a gold
           hairline, an inset bevel, two bracket ticks. It was getting closer
           and it was still a drawn rectangle pretending to be hardware. The
           owner supplied the hardware, so the console IS the hardware now --
           arc_cab_console.webp, the machine's navy-and-gold housing.

           IT IS A NINE-SLICE, and that is the whole reason this works. A
           console's height is CONTENT: a machine description can wrap to two
           lines, and a raster frame stretched to fit would pull the gold trim
           and the plinth out of shape with it. border-image slices the corners
           and pillars off and stretches only the flat navy field between them,
           so the frame keeps its proportions at any height.

           THE NUMBERS CAME FROM THE FILE. tools/arcade-console-asset.mjs cuts
           the supplied art under its control deck -- the cabinet above already
           ends in a joystick and eight buttons, and shipping the deck too would
           have given the machine two of them -- then measures the four insets
           on the file it just wrote and prints the slice. They are not eyed.

           AND IT IS NO LONGER NARROWER THAN THE MACHINE. The brief is explicit:
           "at least even width with the machine body... not narrower in a way
           that makes it feel detached". At 2% margins the chassis is 96% of the
           wrap against the drawn cabinet's 91%, so its pillars flare just
           outside the silhouette -- which is how a real cabinet's base sits. */
        .arcCabBody {
          position: relative;
          margin: -22px 2% 0;
          box-sizing: border-box;
          border-style: solid;
          /* The border WIDTHS are the slice, brought to display scale -- a
             5px rail drawn 13px tall is a 5px rail stretched, and it shows. */
          border-width: 6px 15px 26px 15px;
          border-image-source: url("art/arc_cab_console.webp");
          border-image-slice: 5 38 74 37 fill;
          border-image-repeat: stretch;
          padding: 9px 8px 4px;
          background: none;
          filter: drop-shadow(0 12px 22px rgba(10, 8, 20, .42));
        }
        /* A GROUND FOR THE INK, BECAUSE THE FIELD IS NOW A PICTURE.
           The console's text used to sit on a flat token colour that could be
           measured. It sits on ARTWORK now, and the artwork has a specular
           sheen across the top of its navy field: 0.6% of the field runs
           brighter than luminance 100, in thin lines exactly where the machine
           description lands. A wash heavy enough to tame a 255-luminance pixel
           would erase the panel, so this is a modest one and the RENDERED
           result is what was checked, not this number.
           It only ever darkens, which is the safe direction under light ink. */
        .arcCabBody::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(180deg, rgba(6, 8, 20, .46) 0%, rgba(6, 8, 20, .26) 34%,
            rgba(6, 8, 20, .22) 62%, rgba(6, 8, 20, .34) 100%);
        }
        .arcCabBody > * { position: relative; z-index: 1; }


        .arcPlay { transition: transform .09s ease, filter .09s ease; }
        .arcPlay:active { transform: translateY(2px); }
        @media (prefers-reduced-motion: reduce) { .arcPlay, .arcPlay:active { transition: none; transform: none; } }
      `}),t.jsx("style",{children:`
        /* The painted ARCADE, laid over its own <h1>. background-size carries
           the file's 3:1 so the gems stay round at any type size. */
        .arcWordmark {
          color: transparent;
          /* the live word is still in the DOM for the outline and the reader;
             it is simply not painted */
          text-shadow: none;
          background-image: url("art/arc_wordmark.webp");
          background-repeat: no-repeat;
          background-position: center top;
          background-size: contain;
          /* THE HELP DOOR IS FLOATED OVER THIS ROW, so the wordmark must not
             occupy the full width or the two collide -- which they did, with
             HOW TO PLAY landing across the "ADE". 70% leaves the door its own
             corner at every width instead of only at the one I measured. */
          /* THE CLEARANCE IS SUBTRACTED, NOT GUESSED. A flat 62% clears the
             help door at 470px and 373px and collides with it again at 340px,
             because a percentage shrinks with the page and the door does not.
             The door is 64px wide, so reserving 75px on EACH side of a centred
             wordmark makes the two disjoint at every width by construction --
             which is the only way to stop re-finding this at the next size. */
          width: min(62%, calc(100% - 150px));
          max-width: 250px;
          margin: 0 auto;
          height: 54px;
          text-align: center;
        }
        @media (prefers-reduced-transparency: reduce) {
          .arcWordmark { color: inherit; background-image: none; height: auto; }
        }
      `}),t.jsxs(it,{TH:e,paper:ge,children:[t.jsxs("div",{style:{position:"relative",padding:"0 0 4px"},children:[t.jsxs("div",{style:{minWidth:0,textAlign:"center"},children:[t.jsx("h1",{className:"arcWordmark",style:{...a.display,margin:"58px auto 0",fontSize:30,fontWeight:900,letterSpacing:1.5*e.trackMul,lineHeight:1.02},children:"ARCADE"}),t.jsx("p",{style:{margin:"7px 0 0",fontSize:11.5,color:e.text3,lineHeight:1.35},children:"Short games. Real puzzles. Nothing to lose."})]}),t.jsxs("button",{type:"button",onClick:()=>{r&&r.tick&&r.tick(),!d.floorSeen&&j&&j(),y&&y()},"aria-label":d.floorSeen?"How to play the Arcade":"How to play the Arcade, not read yet",style:{background:"none",border:"none",padding:0,cursor:"pointer",position:"absolute",right:0,top:8,width:64,flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center",gap:3},children:[t.jsx("span",{"aria-hidden":"true",style:{width:34,height:34,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,color:G(e.reward),border:`1.5px solid ${e.reward}88`,background:`${e.bg}99`},children:"?"}),t.jsx("span",{style:{...a.display,fontSize:7.5,letterSpacing:1*e.trackMul,fontWeight:800,color:ue(fe),whiteSpace:"nowrap"},children:"HOW TO PLAY"}),d.floorSeen?null:t.jsx("span",{"aria-hidden":"true",style:{position:"absolute",top:-2,right:10,width:9,height:9,borderRadius:"50%",background:e.accent,border:`1.5px solid ${e.bg}`}})]})]}),t.jsxs("div",{className:"arcStage",style:{marginBottom:8},children:[t.jsx("div",{className:"arcRail arcRailL",children:t.jsx(se,{S:a,TH:e,ink:W(e.reward,[e.surf]),art:"art/vs_art_picture.webp",glyph:t.jsx(V,{name:"reveal",color:W(e.reward,[e.surf]),size:34}),title:"KENKEN REVEAL",dot:!!D,ariaLabel:D?"KenKen Reveal. You have not been in today":"KenKen Reveal",onPress:()=>{r&&r.unlock(),R&&R()}})}),t.jsxs("section",{className:"arcMachine",style:{position:"relative",background:"none",border:"none"},children:[t.jsx("div",{className:"arcEyebrow",style:{textAlign:"center",padding:"10px 8px 3px",fontSize:10,letterSpacing:3*e.trackMul,fontWeight:700,color:G(e.reward)},children:"TONIGHT'S MACHINE"}),t.jsxs("div",{className:"arcCabWrap",children:[t.jsxs("div",{style:{position:"relative",width:"100%",lineHeight:0},children:[E?t.jsx("img",{src:"art/arc_cab_hero.webp",alt:"","aria-hidden":"true",decoding:"async",onError:()=>T(!1),style:{width:"100%",height:"auto",objectFit:"contain",display:"block",filter:`saturate(1.16) contrast(1.07) drop-shadow(0 12px 24px ${e.bgDeep}cc)`}}):t.jsx("div",{"aria-hidden":"true",style:{display:"flex",justifyContent:"center",padding:"6px 0"},children:t.jsx(rt,{g:b,TH:e,h:172})}),E?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"arcMarqueeTxt",style:{position:"absolute",left:"22.55%",top:"13.16%",width:"54.50%",height:"9.38%",display:"flex",alignItems:"center",justifyContent:"center",padding:`0 ${de*100}%`,boxSizing:"border-box",lineHeight:1,textAlign:"center",overflow:"hidden",fontSize:ke,fontWeight:700,whiteSpace:"nowrap",letterSpacing:.3,color:"#f6ecff",textShadow:"0 0 9px #c07bff, 0 0 22px #7a35ff"},children:b.short}),t.jsx("span",{"aria-hidden":"true",ref:Z,style:{position:"absolute",left:"23.73%",top:"33.02%",width:"52.44%",height:"48.55%",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"},children:t.jsx(ze,{w:v,sk:{cellHide:"#06183f",paperEdge:"#1d5fae",border:"#1d5fae",gridRule:"#1e5ea8",cellInk:"#eaf7ff",cageInk:"#37d7ff"}})})]}):null]}),t.jsxs("div",{className:"arcCabBody",children:[t.jsx("p",{className:"arcBodyTxt",style:{margin:"0 0 3px",fontSize:10,lineHeight:1.25,opacity:.92,textAlign:"center",color:"#f4f0e4",display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden"},children:b.desc}),t.jsxs("button",{type:"button",className:"arcPress",onClick:()=>be(b),"aria-label":`${b.name}: best score, mastery and cabinet`,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:4,margin:"0 auto 3px",padding:"1px 4px",minHeight:22,background:"none",border:"none",borderRadius:8,cursor:"pointer",flexWrap:"wrap",rowGap:2},children:[t.jsxs("span",{className:"arcStat",style:{fontSize:8.2,letterSpacing:.7*e.trackMul,color:"#9fb6d8",whiteSpace:"nowrap"},children:["BEST ",t.jsx("b",{style:{fontSize:11.5,fontWeight:800,color:"#f4f0e4"},children:ye(b.id)||"—"})]}),t.jsx("span",{"aria-hidden":"true",style:{width:1,height:10,background:"#ffffff33"}}),t.jsxs("span",{className:"arcStat",style:{display:"inline-flex",alignItems:"center",gap:5,fontSize:8.2,letterSpacing:.7*e.trackMul,color:"#9fb6d8",whiteSpace:"nowrap"},children:["MASTERY ",t.jsx(we,{id:b.id,color:"#c98bff",size:6}),t.jsx("span",{"aria-hidden":"true",style:{...a.display,fontSize:11,lineHeight:1,marginLeft:2},children:"›"})]})]}),Ee?t.jsx("button",{type:"button",onClick:()=>{r&&r.tick&&r.tick(),y&&y()},style:{...a.display,width:"86%",margin:"0 auto",minHeight:48,borderRadius:12,cursor:"pointer",fontSize:12,fontWeight:800,letterSpacing:1.6*e.trackMul,background:"#ffffff10",color:"#f4f0e4",border:"1px solid #ffffff33"},children:"WHAT UNLOCKS THIS"}):t.jsx("button",{type:"button",className:"arcPress arcPlay",onClick:()=>X(b),"aria-label":`Play ${b.name}`,style:p?{width:"86%",margin:"0 auto 2px",minHeight:48,padding:0,border:"none",background:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}:{...a.display,width:"86%",margin:"0 auto 2px",minHeight:54,borderRadius:12,cursor:"pointer",border:"none",fontSize:21,fontWeight:900,letterSpacing:3.2*e.trackMul,color:N.ink,background:`linear-gradient(180deg, ${N.face}, ${N.foot})`,boxShadow:`0 3px 0 ${N.foot}, 0 0 22px ${N.face}55`},children:p?t.jsx("img",{src:"art/arc_play_plate.webp",alt:"","aria-hidden":"true",decoding:"async",onError:()=>u(!1),style:{width:"100%",height:"auto",display:"block",objectFit:"contain"}}):"PLAY"}),t.jsx("div",{className:"arcBodyTxt",style:{textAlign:"center",padding:"2px 2px 0",fontSize:9.5,lineHeight:1.25,color:"#9fb6d8"},children:Se?"First-finish reward claimed today.":t.jsxs(t.Fragment,{children:["⚡ First finish ",t.jsxs("b",{style:{color:"#ffd76a",whiteSpace:"nowrap"},children:["+",je?$e:0," KC"]})]})})]})]})]}),t.jsx("div",{className:"arcRail arcRailR",children:t.jsx(se,{S:a,TH:e,ink:W(e.reward,[e.surf]),art:"art/medal_gold.webp",glyph:t.jsx(V,{name:"coins",color:W(e.reward,[e.surf]),size:34}),title:"PRIZE COUNTER",badge:Ae,ariaLabel:`The Prize Counter. Today's card, ${te} of ${O.length} done`+(ae>0?`, ${ae} Kencoins still to claim`:", nothing left to claim"),onPress:()=>{r&&r.unlock(),o(!0)}})})]}),t.jsx(ve,{S:a,TH:e,onPaper:l,max:Me,total:De.length,shelf:Te(d,s),onOpen:X,lockedFor:U,onManage:()=>{r&&r.unlock(),S("hall")}})]}),M&&t.jsx(ot,{S:a,TH:e,tone:G,save:d,sfx:r,tasks:O,taskState:K,day:C,chestFills:J,chestNeed:ie,chestReady:ee,onFloorClaim:w,onEquip:B,onClose:()=>o(!1)})]})})}const nt={minute:"art/arc_cab_minute.webp",nextmove:"art/arc_cab_nextmove.webp",cagefactory:"art/arc_cab_cagefactory.webp",proveit:"art/arc_cab_proveit.webp",reveal:"art/vs_art_picture.webp"};function rt({g:a,TH:e,h:l,fallback:f}){const c=nt[a.launch.type],[s,d]=z.useState(!1);return!c||s?t.jsx(V,{name:a.emblem,color:re(e,a),size:f||Math.round(l*.6)}):t.jsx("img",{src:c,alt:"","aria-hidden":"true",onError:()=>d(!0),style:{height:l,width:"auto",display:"block",flexShrink:0,filter:`drop-shadow(0 3px 7px ${re(e,a)}44)`}})}function ot({S:a,TH:e,tone:l,save:f,sfx:c,onEquip:s,onClose:d,tasks:k,taskState:x,day:y,chestFills:S,chestNeed:r,chestReady:w,onFloorClaim:$}){const B=We(f),j=Le(f),R=_e(f),D=f.cosmetics||{},M=(o,p)=>{const u=Ue(f,o,p.id),E=(D[o]||(o==="pencil"?"graphite":"stamp"))===p.id,T=qe.find(v=>v.kind===o&&v.id===p.id);return t.jsxs("button",{type:"button",onClick:()=>{u&&s&&(c&&c.unlock(),s(o,p.id))},"aria-label":u?`${p.name}, ${E?"worn":"owned"}`:`${p.secret?"A secret prize":p.name}, locked`,style:{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"8px 4px 7px",borderRadius:9,minHeight:44,cursor:u?"pointer":"default",background:E?`${e.reward}1c`:`${e.bg}b3`,opacity:u?1:.5,border:`1px solid ${E?e.reward:e.hairline2}${u?"":"66"}`},children:[t.jsx("span",{"aria-hidden":"true",style:{width:20,height:20,borderRadius:o==="pencil"?4:"50%",background:p.ink||p.tint||e.text2}}),t.jsx("span",{style:{fontSize:8,lineHeight:1.2,textAlign:"center",color:e.text3},children:p.secret&&!u?"????":p.name}),t.jsx("span",{style:{...a.display,fontSize:7.5,letterSpacing:.6*e.trackMul,color:u?e.ok:e.text3},children:u?E?"WORN":"YOURS":p.secret?"SECRET":T?`${T.at} TIX`:""})]},o+p.id)};return t.jsx("div",{role:"dialog","aria-label":"The Prize Counter",onClick:d,style:{position:"fixed",inset:0,zIndex:80,background:"rgba(4,6,14,.72)",display:"flex",alignItems:"flex-end",justifyContent:"center"},children:t.jsxs("div",{onClick:o=>o.stopPropagation(),style:{width:"100%",maxWidth:le,maxHeight:"86vh",overflowY:"auto",boxSizing:"border-box",background:e.bg,borderTop:`2px solid ${e.reward}88`,borderRadius:"14px 14px 0 0",padding:"14px 13px 26px"},children:[t.jsxs("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[t.jsx("h2",{style:{...a.display,margin:0,fontSize:14,fontWeight:900,letterSpacing:2*e.trackMul,color:e.reward},children:"THE PRIZE COUNTER"}),t.jsx("button",{type:"button",onClick:d,"aria-label":"Close",style:{...a.btn2,minHeight:40,padding:"0 12px"},children:"DONE"})]}),t.jsxs("p",{style:{margin:"7px 0 0",fontSize:11,color:e.text3,lineHeight:1.5},children:["Arcade only. Earned by playing, never bought, never random. ",R.got," of ",R.total," in the case."]}),t.jsx("div",{style:{...a.display,fontSize:9,letterSpacing:1.8*e.trackMul,color:e.text3,margin:"14px 0 2px"},children:"TODAY'S CARD"}),t.jsx("p",{style:{margin:"0 0 4px",fontSize:11,color:e.text3,lineHeight:1.45},children:"Three jobs, every day. They reset with the daily."}),(k||[]).map((o,p)=>{const u=!!(x&&x.done||{})[o.id],E=(x&&x.prog||{})[o.id]||0;return t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,padding:"9px 0",borderTop:p?`1px solid ${e.hairline2}55`:"none"},children:[t.jsx("span",{"aria-hidden":"true",style:{width:15,height:15,borderRadius:"50%",flexShrink:0,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:10,color:u?e.bg:"transparent",background:u?e.ok:"transparent",border:`1.5px solid ${u?e.ok:e.hairline2}`},children:"✓"}),t.jsxs("span",{style:{flex:1,minWidth:0,fontSize:11.5,lineHeight:1.35,color:u?e.text3:e.text2},children:[o.text(y),o.need>1&&!u?t.jsxs("span",{style:{color:e.text3},children:[" ",E,"/",o.need]}):""]}),t.jsxs("span",{style:{...a.display,fontSize:9.5,letterSpacing:.8*e.trackMul,flexShrink:0,color:u?e.text3:l(e.reward)},children:["+",o.pays," KC"]})]},o.id)}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,margin:"11px 0 4px",padding:"9px 10px",borderRadius:10,background:`${e.reward}12`,border:`1px solid ${e.reward}44`},children:[t.jsx("span",{style:{...a.display,fontSize:17,fontWeight:900,color:e.reward},children:B}),t.jsx("span",{style:{flex:1,fontSize:10.5,color:e.text3,lineHeight:1.4},children:j?t.jsxs(t.Fragment,{children:["tickets, earned and never spent. Next up: ",t.jsx("b",{style:{color:e.text2},children:Pe(j).name})," at ",j.at,"."]}):"tickets, earned and never spent. Every prize on the road is yours."})]}),t.jsx("div",{style:{...a.display,fontSize:9,letterSpacing:1.8*e.trackMul,color:e.text3,margin:"13px 0 6px"},children:"ARCADE CHEST"}),t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:10,background:w?`${e.ok}14`:`${e.bg}b3`,border:`1px solid ${w?e.ok:e.hairline2}${w?"":"88"}`},children:[t.jsx("img",{src:"art/badge_chest.webp",alt:"","aria-hidden":"true",decoding:"async",onError:o=>{o.currentTarget.style.display="none"},style:{width:30,height:30,flexShrink:0,objectFit:"cover",display:"block",borderRadius:7,border:`1px solid ${e.reward}55`}}),t.jsxs("span",{style:{flex:1,minWidth:0},children:[t.jsxs("span",{style:{...a.display,display:"block",fontSize:13,fontWeight:900,color:w?l(e.ok):e.text2},children:[S," / ",r]}),t.jsx("span",{role:"progressbar","aria-label":"Arcade chest","aria-valuenow":Math.min(S,r),"aria-valuemin":0,"aria-valuemax":r,style:{display:"block",height:4,borderRadius:2,marginTop:5,background:`${e.hairline2}88`,overflow:"hidden"},children:t.jsx("span",{style:{display:"block",height:"100%",borderRadius:2,width:`${Math.round(100*Math.min(S,r)/Math.max(1,r))}%`,background:w?e.ok:e.reward}})}),t.jsxs("span",{style:{display:"block",fontSize:10.5,color:e.text3,marginTop:4,lineHeight:1.4},children:[w?"ready to open":"to next chest"," · a chest pays coins and 5 tickets."]})]}),w?t.jsx("button",{type:"button",onClick:()=>{$&&(c&&c.unlock(),$())},style:{...a.display,flexShrink:0,minHeight:44,padding:"0 14px",borderRadius:9,cursor:"pointer",border:"none",background:e.ok,color:e.bg,fontSize:11.5,fontWeight:900,letterSpacing:1.2*e.trackMul},children:"OPEN"}):null]}),t.jsx("div",{style:{...a.display,fontSize:9,letterSpacing:1.8*e.trackMul,color:e.text3,margin:"13px 0 6px"},children:"PENCILS"}),t.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0,1fr))",gap:6},children:Fe.map(o=>M("pencil",o))}),t.jsx("div",{style:{...a.display,fontSize:9,letterSpacing:1.8*e.trackMul,color:e.text3,margin:"13px 0 6px"},children:"SEALS"}),t.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0,1fr))",gap:6},children:Be.map(o=>M("seal",o))})]})})}export{ft as default};
