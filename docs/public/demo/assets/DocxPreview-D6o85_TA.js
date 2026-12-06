import{f as o,j as u}from"./vendor-react-CK9Q3ZQe.js";import{r as oe}from"./vendor-docx-CV-TY9-w.js";import{nQ as ne,aZ as ae,lV as se,s as ce,ee as ie}from"./ui-boot-WtF6u0vr.js";import{n as le,w as de,f as ue}from"./previewUtils-DY09UOLz.js";import{i as fe}from"./officeZipContainer-CwEB2iks.js";import{s as pe}from"./sanitizeRenderedDom-Y_vUVmqD.js";import{u as me}from"./vendor-i18n-CxOtV7Ik.js";const xe=".docx-content-wrapper";function Q(s,a,f){const l=[];for(const x of Array.from(s)){const n=x.toLowerCase();let r=s.getPropertyValue(x).trim();if(!r||n==="behavior"||n==="-moz-binding"||/expression\s*\(|javascript\s*:/i.test(r)||/url\s*\(/i.test(r)&&(!a||!/url\(\s*["']?(?:data:(?:font\/|application\/(?:x-)?font|application\/octet-stream)|blob:)/i.test(r)))continue;f&&n==="font-size"&&!r.includes(f)&&(r=`calc(${r} * var(${f}, 1))`);const c=s.getPropertyPriority(x);l.push(`${x}: ${r}${c?` !${c}`:""};`)}return l.join(" ")}function we(s){try{const l=new CSSStyleSheet;if(l.replaceSync(s),l.cssRules.length)return Array.from(l.cssRules)}catch{}try{const l=document.implementation.createHTMLDocument(""),x=l.createElement("style");x.textContent=s,l.head.append(x);const n=x.sheet?.cssRules;if(n?.length)return Array.from(n)}catch{}const a=document.createElement("style");a.media="not all",a.textContent=s,document.head.append(a);const f=a.sheet?.cssRules?Array.from(a.sheet.cssRules):[];return a.remove(),f}function he(s,a={}){const f=a.scope??xe,l=[];for(const x of Array.from(s.querySelectorAll("style"))){const n=we(x.textContent??"");if(!n.length)continue;const r=[];for(const c of n)if(c.type===CSSRule.STYLE_RULE){const b=c,C=Q(b.style,!1,a.fontScaleVar);if(!C)continue;const T=b.selectorText.split(",").map(k=>k.trim()).filter(Boolean).map(k=>`${f} ${k}`);T.length&&r.push(`${T.join(", ")} { ${C} }`)}else if(c.type===CSSRule.FONT_FACE_RULE){const b=Q(c.style,!0);b&&r.push(`@font-face { ${b} }`)}if(r.length){const c=document.createElement("style");c.textContent=r.join(`
`),l.push(c)}}return l}const J=/end of central directory|corrupted zip|corrupt|invalid signature|bad compressed|unexpected eof|invalid stored block|invalid distance|invalid literal|unknown compression/i,z="--docx-font-scale",ge=32,ve=28,be=12,ye=16,Se=32,Ae=28,ke=16,Pe=20;function Ee(s){for(const a of Array.from(s.querySelectorAll('[style*="font-size"]'))){const f=a.style.fontSize;!f||f.includes(z)||(a.style.fontSize=`calc(${f} * var(${z}, 1))`)}}const De=["w-3/5","w-full","w-full","w-11/12","w-full","w-4/5","w-full","w-2/3","w-full","w-full","w-5/6","w-1/2"],Te=({base64Content:s,fileName:a,className:f="",zoomScale:l,fontScale:x})=>{const{t:n}=me(["learningHub"]),r=ne(),c=r?be:ge,b=r?ye:ve,C=r?ke:Se,T=r?Pe:Ae,k=o.useRef(c);k.current=c;const D=o.useRef(null),M=o.useRef(null),P=o.useRef(null),y=o.useRef(0),[S,$]=o.useState(!0),[v,I]=o.useState(null),[R,O]=o.useState(1),[_,F]=o.useState({current:1,total:0}),[j,B]=o.useState(!1),H=o.useRef(void 0),K=o.useId(),G=o.useMemo(()=>`docx-${K.replace(/[^a-zA-Z0-9_-]/g,"")}`,[K]),p=`[data-docx-instance="${G}"]`,X=l??1,W=x??1,ee=o.useMemo(()=>Number((R*X).toFixed(3)),[R,X]),Y=o.useMemo(()=>!r||R>=.7?1:Math.min(1.6,Number(Math.sqrt(.7/R).toFixed(3))),[r,R]),te=o.useMemo(()=>Number((W*Y).toFixed(3)),[W,Y]);o.useEffect(()=>{if(!D.current)return;let t=!0;const e=++y.current,i=D.current,d=M.current;return(async()=>{$(!0),I(null),F({current:1,total:0});try{O(1);const m=le(s);if(!m){t&&e===y.current&&(I(n("learningHub:docPreview.emptyContent")),$(!1));return}if(await de(),!t||e!==y.current)return;const w=ue(m),{issue:g,normalizedBuffer:L}=fe(w);if(g){t&&e===y.current&&(I(n(g==="encrypted-or-legacy"?"learningHub:officePreview.encryptedOrLegacy":g==="truncated"?"learningHub:officePreview.corruptedOrTruncated":"learningHub:officePreview.invalidFormat")),$(!1));return}if(!t||e!==y.current)return;i.innerHTML="",d&&(d.innerHTML="");const E=document.createElement("div"),N=document.createElement("div");await oe(L,E,N,{className:"docx-preview",inWrapper:!0,ignoreWidth:!1,ignoreHeight:!0,ignoreFonts:!1,breakPages:!0,ignoreLastRenderedPageBreak:!0,experimental:!1,trimXmlDeclaration:!0,useBase64URL:!0,renderHeaders:!0,renderFooters:!0,renderFootnotes:!0,renderEndnotes:!0,renderComments:!0,debug:!1}),t&&e===y.current&&(pe(E),Ee(E),i.replaceChildren(...Array.from(E.childNodes)),d&&d.replaceChildren(...he(N,{scope:p,fontScaleVar:z})),$(!1))}catch(m){const w=m instanceof Error?m.message:"";if(J.test(w)?ie.warn("DOCX container unreadable:",w):console.error("Failed to render DOCX:",m),t&&e===y.current){i.innerHTML="";const g=J.test(w)?n("learningHub:officePreview.corruptedOrTruncated"):w||n("learningHub:docPreview.renderDocxFailed");I(g),$(!1)}}})(),()=>{t=!1,y.current+=1,i.innerHTML="",d&&(d.innerHTML="")}},[s]),o.useEffect(()=>{const t=D.current;if(!t)return;let e=0,i=0,d=null,h=null,m=null;const w=()=>t.querySelector(".docx-preview-wrapper")??t.querySelector(".docx-wrapper"),g=()=>{const N=P.current,A=w();if(!N||!A)return;h&&A!==d&&(d&&h.unobserve(d),h.observe(A),d=A);const q=N.clientWidth-k.current*2,U=A.scrollWidth||A.clientWidth;if(q<=0||!U)return;const V=Math.min(1,q/U);O(Z=>Math.abs(Z-V)<.01?Z:Number(V.toFixed(3)))},L=()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(g)},E=()=>{window.clearTimeout(i),i=window.setTimeout(L,150)};return m=new MutationObserver(E),m.observe(t,{childList:!0,subtree:!0}),h=new ResizeObserver(L),P.current&&h.observe(P.current),L(),()=>{e&&cancelAnimationFrame(e),window.clearTimeout(i),h?.disconnect(),m?.disconnect()}},[s,c]),o.useEffect(()=>{if(S||v)return;const t=D.current,e=P.current;if(!t||!e)return;const i=Array.from(t.querySelectorAll("section.docx-preview, section.docx"));if(F({current:1,total:i.length}),i.length<2)return;const d=new IntersectionObserver(h=>{for(const m of h){if(!m.isIntersecting)continue;const w=i.indexOf(m.target);w<0||F(g=>g.current===w+1?g:{...g,current:w+1})}},{root:e,rootMargin:"-45% 0px -45% 0px",threshold:0});return i.forEach(h=>d.observe(h)),()=>d.disconnect()},[S,v,s]),o.useEffect(()=>{if(!(S||v||_.total<=1))return B(!0),window.clearTimeout(H.current),H.current=window.setTimeout(()=>B(!1),1600),()=>window.clearTimeout(H.current)},[_,S,v]);const re=t=>{const e=P.current;if(!e||t.ctrlKey||t.metaKey||t.altKey)return;const i=e.clientHeight*.9;switch(t.key){case"PageDown":e.scrollBy({top:i,behavior:"smooth"});break;case"PageUp":e.scrollBy({top:-i,behavior:"smooth"});break;case"Home":e.scrollTo({top:0,behavior:"smooth"});break;case"End":e.scrollTo({top:e.scrollHeight,behavior:"smooth"});break;default:return}t.preventDefault()};return u.jsxs("div",{className:`relative min-h-0 overflow-hidden ${f}`,"data-docx-instance":G,"aria-busy":S&&!v,tabIndex:0,onKeyDown:re,children:[S&&!v&&u.jsx("div",{className:"absolute inset-0 z-10 flex justify-center overflow-hidden",style:{background:"var(--docx-desk)",padding:`${b}px ${c}px 0`},role:"status","aria-label":n("learningHub:docPreview.loadingDocument"),children:u.jsx("div",{className:"flex aspect-[210/297] w-full max-w-[794px] flex-col gap-3 rounded-[2px] px-10 py-12",style:{background:"var(--docx-paper)",boxShadow:"var(--docx-page-shadow)"},"aria-hidden":"true",children:De.map((t,e)=>u.jsx(ae,{className:`${e===0?"mb-3 h-5":"h-3"} ${t}`},e))})}),v&&u.jsx("div",{className:"absolute inset-0 z-10 flex items-center justify-center p-8",style:{background:"var(--docx-desk)"},role:"alert",children:u.jsxs("div",{className:"flex max-w-sm flex-col items-center gap-2 text-center",children:[u.jsx(se,{size:40,weight:"thin",className:"mb-1 text-muted-foreground","aria-hidden":"true"}),u.jsx("p",{className:"text-sm font-medium text-foreground",children:n("learningHub:docPreview.cannotPreviewDoc")}),u.jsx("p",{className:"text-xs text-muted-foreground",children:v})]})}),u.jsx("div",{ref:M,"aria-hidden":"true"}),u.jsx(ce,{className:"docx-container h-full min-h-0",orientation:"both",viewportRef:P,children:u.jsx("div",{ref:D,className:`docx-content-wrapper${!S&&!v?" ui-rise-in":""}`,"aria-label":a?n("learningHub:docPreview.docxPreviewLabel",{name:a}):n("learningHub:docPreview.docxPreviewDefault"),style:{"--docx-scale":ee.toString(),[z]:te.toString()}})}),!S&&!v&&_.total>1&&u.jsx("div",{"data-wb-blur-surface":!0,className:`pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/90 px-3 py-1 text-xs tabular-nums text-muted-foreground shadow-sm backdrop-blur-sm transition-opacity duration-150 ${j?"opacity-100":"opacity-0"}`,"aria-hidden":!j,children:n("learningHub:docPreview.pageIndicator",{current:_.current,total:_.total})}),u.jsx("style",{children:`
        /* ============ 台面 / 纸面 / 墨色（语义变量组合，无硬编码色值） ============
           暗色模式沿用 Word 网页版与 macOS Quick Look 的策略：纸面保持浅色，
           文档原有的彩色文字、品牌色、高亮不做任何重写，保真且天然可读 */
        ${p} {
          --docx-desk: hsl(var(--muted));
          --docx-paper: hsl(var(--background));
          --docx-ink: hsl(var(--foreground));
          --docx-page-shadow:
            0 1px 2px hsl(var(--foreground) / 0.08),
            0 8px 24px hsl(var(--foreground) / 0.08);
          background: var(--docx-desk);
        }
        :root.dark ${p} {
          --docx-desk: hsl(var(--card));
          --docx-paper: hsl(var(--foreground));
          --docx-ink: hsl(var(--background));
          --docx-page-shadow:
            0 1px 3px hsl(var(--background) / 0.7),
            0 10px 28px hsl(var(--background) / 0.55);
        }

        /* 内容容器：台面留白 + 水平居中 */
        ${p} .docx-content-wrapper {
          min-height: 200px;
          overflow: visible;
          width: max-content;
          margin: 0 auto;
          padding: ${b}px ${c}px;
        }

        /* docx-preview 外层包装（可能带内联 padding）
           注意：docx-preview 库根据 className 配置生成 .{className}-wrapper，
           当前配置 className='docx-preview' → 生成 .docx-preview-wrapper
           同时兼容默认的 .docx-wrapper 以防配置变化

           缩放使用 zoom 而非 transform:scale——zoom 参与布局，
           垂直/水平滚动范围随缩放同步变化，不会出现
           缩小后残留空白滚动区域、放大后底部内容无法滚动到的问题 */
        ${p} .docx-preview-wrapper,
        ${p} .docx-wrapper {
          padding: 0 !important;
          margin: 0;
          background: transparent !important;
          box-shadow: none !important;
          width: max-content;
          max-width: none;
          box-sizing: border-box;
          overflow: visible;
          zoom: var(--docx-scale, 1);
        }

        /* 页面分节 = 一张白纸：柔和投影 + 页间距 + 渐进渲染
           （content-visibility 让离屏页面跳过排版渲染，大文档滚动丝滑；
           选择器特异度需压过库注入的默认 section 样式，保证暗色纸面生效） */
        ${p} .docx-preview-wrapper > section.docx-preview,
        ${p} .docx-wrapper > section.docx {
          background: var(--docx-paper);
          box-shadow: var(--docx-page-shadow);
          border: none;
          border-radius: 2px;
          padding: ${T}px ${C}px;
          margin-bottom: 28px;
          box-sizing: border-box;
          overflow-wrap: break-word;
          content-visibility: auto;
          contain-intrinsic-size: auto 794px auto 1123px;
        }

        /* 文档同时省略 w:pgSz 时避免 max-content 无限撑宽，默认收敛到 A4 纸宽（794px@96dpi） */
        ${p} .docx-preview-wrapper > section.docx-preview:not([style*="width"]),
        ${p} .docx-wrapper > section.docx:not([style*="width"]) {
          width: min(794px, 100vw);
          max-width: 794px;
        }

        /* 默认墨色与基准字号：:where() 保持零特异度，
           任何文档自带的颜色/字号规则（生成样式、内联样式）都优先生效——
           这是"亮色保留原色、字号不抹平层级"的关键 */
        ${p} :where(section.docx-preview, section.docx) {
          color: var(--docx-ink);
          font-size: calc(12pt * var(${z}, 1));
        }

        /* 图片安全约束：不超出纸面（文档内显式尺寸仍然生效） */
        ${p} :where(section.docx-preview, section.docx) img {
          max-width: 100%;
          height: auto;
        }

        /* 被安全策略拦截的链接：明确的禁用观感 */
        ${p} a[data-blocked] {
          text-decoration: line-through;
        }
      `})]})};export{Te as DocxPreview,Te as default};
