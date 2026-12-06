import{f as _,j as H}from"./vendor-react-CK9Q3ZQe.js";import{kw as q}from"./ui-boot-WtF6u0vr.js";import{n as U,s as Z,b as J,a as Q}from"./htmlSandboxPolicy-BOcojpCR.js";import{b as B}from"./vendor-i18n-CxOtV7Ik.js";const Y=/^(?:data:image\/|blob:|https?:\/\/)/i;function X(r){let t=5381;for(let o=0;o<r.length;o+=1)t=(t<<5)+t+r.charCodeAt(o)|0;return`${r.length}:${t>>>0}`}const ee=({mode:r,htmlContent:t,cssContent:o="",compact:e=!1,height:n,fidelity:d="default",darkMode:a=!1,title:i="html-preview",minHeight:c,className:l,style:m,onFrameClick:f,onFrameImageClick:s,onFrameSoundClick:p,onFrameWheel:b,trustedCss:w})=>{const u=_.useRef(null),[E,z]=_.useState(typeof n=="number"?n:200),g=_.useMemo(()=>{const C=U(t,r),k=Z(o);return J({html:C,css:k,mode:r,compact:e,height:n,fidelity:d,darkMode:a,trustedCss:w})},[e,o,a,d,n,t,r,w]);_.useEffect(()=>{typeof n=="number"&&z(n)},[n]);const x=n===void 0&&r==="template-safe",v=_.useCallback(C=>{const k=C;if(k.source===u.current?.contentWindow&&k.data?.type==="sdp-resize"&&typeof k.data.height=="number"){const h=Math.max(20,Math.min(k.data.height,5e3));Number.isFinite(h)&&z(h)}},[]);_.useLayoutEffect(()=>x?q([{target:"window",type:"message",listener:v}]):void 0,[x,v]);const A=!!(f||b||s||p)&&r==="template-safe",j=_.useCallback(C=>{const k=C;if(k.source!==u.current?.contentWindow)return;const h=k.data;if(h)if(h.type==="sdp-click")f?.();else if(h.type==="sdp-wheel")b?.(Number(h.deltaY)||0,Number(h.deltaMode)||0);else if(h.type==="sdp-image-click"&&typeof h.src=="string"){const I=h.src.trim();Y.test(I)&&s?.({src:I,alt:typeof h.alt=="string"?h.alt:""})}else h.type==="sdp-sound-click"&&typeof h.soundFile=="string"&&p?.(h.soundFile)},[f,s,p,b]);return _.useLayoutEffect(()=>A?q([{target:"window",type:"message",listener:j}]):void 0,[A,j]),H.jsx("iframe",{ref:u,className:l,sandbox:Q(r),srcDoc:g,style:{display:"block",width:"100%",maxWidth:"100%",height:n!==void 0?n:Math.max(E,c??0),flexShrink:0,border:"none",overflow:"auto",background:"hsl(var(--background))",colorScheme:a?"dark":r==="chat-safe"?"light":"light dark",...m},title:i},X(g))},Fe=({htmlContent:r,cssContent:t,compact:o=!1,height:e,fidelity:n="default",darkMode:d=!1,minHeight:a,className:i,onFrameClick:c,onFrameImageClick:l,onFrameSoundClick:m,onFrameWheel:f,trustedCss:s})=>{const p={mode:"template-safe",htmlContent:r,cssContent:t,compact:o,height:e,fidelity:n,darkMode:d,title:"card-preview",minHeight:a,className:i,onFrameClick:c,onFrameImageClick:l,onFrameSoundClick:m,onFrameWheel:f,trustedCss:s};return H.jsx(ee,{...p})},oe=200,S=new Map;function te(r){return`${B.language??""}\0${r}`}function y(r,t,o={}){const e=B.t(`common:template_render.${r}`,{defaultValue:t,...o});return typeof e=="string"&&e?e:t.replace(/\{\{(\w+)\}\}/g,(n,d)=>o[d]??n)}const re=new Set(["cloze","cloze-only","hint","type","text","furigana","kana","kanji","nc"]),ne=/^c\d+::/,ae=/\{\{\{([\s\S]*?)\}\}\}|\{\{([\s\S]*?)\}\}/g;function de(r){const t=typeof r=="string"?r:"",o=te(t),e=S.get(o);if(e)return e;const n=[],d=[],a=[],i=()=>a.length>0?a[a.length-1].children:d;let c=0;const l=new RegExp(ae.source,"g");let m;for(;(m=l.exec(t))!==null;){m.index>c&&i().push({type:"text",value:t.slice(c,m.index)}),c=l.lastIndex;const s=(m[1]??m[2]??"").trim(),p=m[0];if(!s){n.push({code:"invalid-tag",message:y("empty_tag","空的模板标签"),tag:p});continue}if(ne.test(s)){i().push({type:"text",value:p});continue}const b=s[0];if(b==="!")continue;if(b==="="||b===">"){n.push({code:"unsupported-tag",message:y("unsupported_tag","不支持的模板标签 {{tag}}",{tag:`{{${s}}}`}),tag:s});continue}if(b==="#"||b==="^"){const g=s.slice(1).trim();if(!g){n.push({code:"invalid-tag",message:y("section_missing_name","缺少名称的条件段"),tag:s});continue}const x={type:"section",name:g,inverted:b==="^",children:[],raw:s};i().push(x),a.push(x);continue}if(b==="/"){const g=s.slice(1).trim();if(a.length===0){n.push({code:"unbalanced-close",message:y("extra_close","多余的结束标签 {{tag}}",{tag:`{{/${g}}}`}),tag:s});continue}const x=a[a.length-1];if(x.name.toLowerCase()!==g.toLowerCase()){n.push({code:"unbalanced-close",message:y("close_mismatch","结束标签 {{close}} 与开始标签 {{open}} 不匹配",{close:`{{/${g}}}`,open:`{{#${x.name}}}`}),tag:s});const v=a.findIndex(A=>A.name.toLowerCase()===g.toLowerCase());v>=0&&(a.length=v);continue}a.pop();continue}let w=s;b==="&"&&(w=s.slice(1).trim());const u=w.split(":"),E=(u.pop()??"").trim(),z=u.map(g=>g.trim().toLowerCase()).filter(Boolean);if(!E&&z.length>0){n.push({code:"invalid-tag",message:y("filter_missing_field","过滤器缺少字段名 {{tag}}",{tag:`{{${s}}}`}),tag:s});continue}for(const g of z)!re.has(g)&&!g.startsWith("tts")&&n.push({code:"unknown-filter",message:y("unknown_filter","未知的模板过滤器「{{filter}}」，已按普通字段渲染",{filter:g}),tag:s});i().push({type:"var",name:E,filters:z,raw:s})}for(c<t.length&&i().push({type:"text",value:t.slice(c)});a.length>0;){const s=a.pop();n.push({code:"unclosed-section",message:y("unclosed_section","条件段 {{open}} 缺少结束标签 {{close}}",{open:`{{${s.inverted?"^":"#"}${s.name}}}`,close:`{{/${s.name}}}`}),tag:s.raw})}const f={nodes:d,issues:n};if(S.size>=oe){const s=S.keys().next().value;s!==void 0&&S.delete(s)}return S.set(o,f),f}const L=r=>r.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g,""),M={found:!1,value:void 0};function G(r,t){if(Object.prototype.hasOwnProperty.call(r,t))return{found:!0,value:r[t]};const o=t.trim();if(o!==t&&Object.prototype.hasOwnProperty.call(r,o))return{found:!0,value:r[o]};const e=o.toLowerCase();for(const d of Object.keys(r))if(d.toLowerCase()===e)return{found:!0,value:r[d]};const n=L(o);if(n){for(const d of Object.keys(r))if(L(d)===n)return{found:!0,value:r[d]}}return M}function V(r){return typeof r=="object"&&r!==null&&!Array.isArray(r)}function D(r,t){for(let o=r.length-1;o>=0;o-=1){const e=r[o];if(V(e)){const n=G(e,t);if(n.found)return n}}return M}function P(r,t){const o=t.trim();if(!o)return M;if(o===".")return{found:!0,value:r[r.length-1]};const e=D(r,o);if(e.found)return e;if(o.includes(".")){const n=o.split(".").map(a=>a.trim()).filter(Boolean);if(n.length<2)return M;let d=D(r,n[0]);if(!d.found)return M;for(let a=1;a<n.length;a+=1)if(!V(d.value)||(d=G(d.value,n[a]),!d.found))return M;return d}return M}function ie(r){if(r==null)return"";if(typeof r=="string")return r;if(typeof r=="number"||typeof r=="boolean"||typeof r=="bigint")return String(r);if(Array.isArray(r))return r.map(t=>{if(t==null)return"";if(typeof t=="string"||typeof t=="number"||typeof t=="boolean"||typeof t=="bigint")return String(t);try{return JSON.stringify(t)}catch{return String(t)}}).join(", ");try{return JSON.stringify(r)}catch{return String(r)}}function ce(r){return r==null||r===!1||r===""||r===0?!1:Array.isArray(r)?r.length>0:typeof r=="number"?!Number.isNaN(r):!0}const O=r=>r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),$=/\{\{c(\d+)::([\s\S]*?)\}\}/g;function F(r){const t=r.lastIndexOf("::");if(t===-1)return{text:r,hint:null};const o=r.slice(0,t),e=r.slice(t+2);return{text:o,hint:e||null}}function se(r,t){const{side:o,ordinal:e}=t;return r.replace($,(n,d,a)=>{const i=Number.parseInt(d,10),{text:c,hint:l}=F(a),m=e==null||i===e;if(o==="back")return m?`<span class="cloze-revealed" data-cloze-ordinal="${i}">${c}</span>`:c;if(!m)return c;const f=l?`<span class="cloze-hint">${l}</span>`:"";return`<span class="cloze" data-cloze-ordinal="${i}">[...]</span>${f}`})}function le(r){return r.replace($,(t,o,e)=>F(e).text)}function je(r){const t=new Set,o=new RegExp($.source,"g");let e;for(;(e=o.exec(r))!==null;){const n=Number.parseInt(e[1],10);Number.isFinite(n)&&t.add(n)}return[...t].sort((n,d)=>n-d)}const me=/([^\s>[\]]+)\[([^[\]]+)\]/g;function R(r,t){return r.replace(me,(o,e,n)=>t==="kana"?n:t==="kanji"?e:`<ruby>${e}<rt>${n}</rt></ruby>`)}const be=/\[sound:([^\]]+)\]/gi;function ge(r,t){return t==="keep"?r:r.replace(be,(o,e)=>{if(t==="strip")return"";const n=O(e.trim());return`<span class="anki-sound" role="img" aria-label="audio" data-sound-file="${n}"><span class="anki-sound-icon" aria-hidden="true">&#9834;</span><span class="anki-sound-name">${n}</span></span>`})}function he(r,t){switch(r.trim().toLowerCase()){case"frontside":return t.side==="front"?(t.issues.push({code:"frontside-on-front",message:y("frontside_on_front","{{tag}} 只能用于背面模板",{tag:"{{FrontSide}}"}),tag:r}),""):t.frontSide;case"tags":{const o=t.special.tags;return o==null?"":Array.isArray(o)?o.join(", "):String(o)}case"deck":return t.special.deck??"";case"subdeck":return t.special.subdeck??t.special.deck??"";case"card":return t.special.cardName??"";case"type":return t.special.noteTypeName??"";default:return null}}function pe(r,t){return t?`<details class="anki-hint"><summary class="anki-hint-summary">${O(r.trim()||"Hint")}</summary><span class="anki-hint-content">${t}</span></details>`:""}function fe(r,t,o){const e=O(r.trim());return o==="front"?`<span class="anki-type-input" data-anki-type-field="${e}" role="textbox" aria-label="${e}"></span>`:`<span class="anki-type-answer" data-anki-type-field="${e}">${t}</span>`}function ue(r,t,o){let e=ie(t);for(let n=r.filters.length-1;n>=0;n-=1)switch(r.filters[n]){case"cloze":e=se(e,{side:o.side,ordinal:o.clozeOrdinal});break;case"cloze-only":{const a=o.clozeOrdinal,i=[],c=new RegExp($.source,"g");let l;for(;(l=c.exec(e))!==null;){const m=Number.parseInt(l[1],10);(a==null||m===a)&&i.push(F(l[2]).text)}e=i.join(", ");break}case"hint":e=pe(r.name,e);break;case"type":e=fe(r.name,e,o.side);break;case"text":e=le(e);break;case"furigana":e=R(e,"furigana");break;case"kana":e=R(e,"kana");break;case"kanji":e=R(e,"kanji");break}return e}function T(r,t){let o="";for(const e of r){if(e.type==="text"){o+=e.value;continue}if(e.type==="var"){const i=P(t.frames,e.name);let c=i.value;if(!i.found){const l=he(e.name,t);l!==null?c=l:c=void 0}o+=ue(e,c,t);continue}const n=P(t.frames,e.name),d=n.found?n.value:void 0,a=ce(d);if(e.inverted){a||(o+=T(e.children,t));continue}if(a){if(Array.isArray(d)){for(const i of d)t.frames.push(i),o+=T(e.children,t),t.frames.pop();continue}t.frames.push(d),o+=T(e.children,t),t.frames.pop()}}return o}function K(r,t,o={}){try{const e=de(r??""),n={frames:[t??{}],side:o.side??"front",frontSide:o.frontSide??"",clozeOrdinal:o.clozeOrdinal??null,special:o.special??{},issues:[...e.issues]};let d=T(e.nodes,n);return d=ge(d,o.soundStrategy??"badge"),{html:d,issues:n.issues,ok:n.issues.length===0}}catch(e){const n=e instanceof Error?e.message:String(e);return{html:"",issues:[{code:"render-exception",message:y("render_exception","模板渲染异常：{{message}}",{message:n})}],ok:!1}}}const ye=/\[PDF@[A-Za-z0-9_-]+:\s*(\d+(?:[-,]\d+)*)\]/gi,_e=/\[PDF@[A-Za-z0-9_-]+\]/gi,ke=/\[(?:思维导图|导图|脑图|MindMap|mindmap):(?:mm_|mv_)[A-Za-z0-9_-]+(?:#[^:\]\n]+)?(?::([^\]]+))?\]/gi,xe=/\[(?:题目集|题库|练习册|QuestionBank|question[_ ]?bank|qbank):[\w-]+(?:#[\w-]+)?(?::([^\]]+))?\]/gi,Me=/\[(?:知识库|knowledge base|knowledge|记忆|memory|搜索|search|web|图片|image|灵感|insight)-\d+\]/gi,we=/\[(?:PDF@|思维导图:|导图:|脑图:|MindMap:|mindmap:|题目集:|题库:|练习册:|QuestionBank:|question[_ ]?bank:|qbank:|知识库-|knowledge|记忆-|memory-|搜索-|search-|web-|图片-|image-|灵感-|insight-)/i;function ze(r){return!r||!we.test(r)?r:r.replace(ye,(t,o)=>`第 ${o.replace(/,/g,"、")} 页`).replace(_e,"").replace(ke,(t,o)=>o?.trim()??"").replace(xe,(t,o)=>o?.trim()??"").replace(Me,"").replace(/[ \t]{2,}/g," ").replace(/\s+([，。；、,.;)）])/g,"$1").replace(/[ \t]*[；;，,、]?[ \t]*$/gm,t=>/[；;，,、]/.test(t)&&/\S/.test(t)?"":t.trimEnd()).trimEnd()}class Ie{static renderCard(t,o){const e=this.renderCardDetailed(t,o);return{front:e.front.html,back:e.back.html}}static renderCardDetailed(t,o,e={}){try{return this.renderCardDetailedUnsafe(t,o,e)}catch(n){const d=n instanceof Error?n.message:String(n),a={html:"",issues:[{code:"render-exception",message:y("card_render_failed","卡片渲染失败：{{message}}",{message:d})}],ok:!1};return{front:a,back:{...a,issues:[...a.issues]}}}}static renderCardDetailedUnsafe(t,o,e={}){const n=this.prepareRenderData(t),d=this.humanizeCitations(this.applyTemplateFieldAliases(n,o));this.emitTemplateMismatchDebug(t,o,d);const a={tags:this.resolveTags(d),noteTypeName:o.note_type,cardName:o.name,...e.special},i=K(o.front_template,d,{side:"front",clozeOrdinal:e.clozeOrdinal??null,special:a,soundStrategy:e.soundStrategy}),c=K(o.back_template,d,{side:"back",frontSide:i.html,clozeOrdinal:e.clozeOrdinal??null,special:a,soundStrategy:e.soundStrategy});return{front:i,back:c}}static batchRender(t,o){return t.map(e=>{const{front:n,back:d}=this.renderCard(e,o);return{...e,front:n||e.front,back:d||e.back,extra_fields:e.extra_fields}})}static humanizeCitations(t){const o={...t};for(const[e,n]of Object.entries(o))typeof n=="string"&&(o[e]=ze(n));return o}static resolveTags(t){const o=t.Tags??t.tags;if(o!=null)return Array.isArray(o)?o.map(e=>String(e)):String(o)}static prepareRenderData(t){const o=t,e={...o,Front:o.front||"",Back:o.back||"",Tags:o.tags||[],Text:o.text||""},n=d=>{const a=d.trim(),i=a.match(/^option([a-z])$/i);return i?`Option${i[1].toUpperCase()}`:a.replace(/(^|_|\s)([a-z])/g,(c,l,m)=>m.toUpperCase())};return o.extra_fields&&Object.entries(o.extra_fields).forEach(([d,a])=>{const i=n(d);try{if(typeof a=="string"&&(a.startsWith("[")||a.startsWith("{"))){const c=JSON.parse(a);e[d]=c,e[i]=c}else e[d]=a,e[i]=a}catch{e[d]=a,e[i]=a}}),o.fields&&typeof o.fields=="object"&&Object.entries(o.fields).forEach(([d,a])=>{const i=n(d);if((!(d in e)||!e[d])&&(e[d]=a),!(i in e)||!e[i])try{if(typeof a=="string"&&(a.startsWith("[")||a.startsWith("{"))){const c=JSON.parse(a);e[i]=c}else e[i]=a}catch{e[i]=a}}),Object.keys(o).forEach(d=>{if(!["id","created_at","updated_at","extra_fields"].includes(d)){const a=n(d);a in e||(e[a]=o[d])}}),!e.Tips&&e.tips&&(e.Tips=e.tips),!e.CommonMistakes&&e.commonmistakes&&(e.CommonMistakes=e.commonmistakes),e}static applyTemplateFieldAliases(t,o){const e={...t},n=Array.isArray(o.fields)?o.fields:[],d=new Map,a=l=>l.toLowerCase().replace(/[^a-z0-9]/g,"");Object.keys(e).forEach(l=>{const m=a(l);d.has(m)||d.set(m,l)});const i=e.front??e.Front,c=e.back??e.Back;for(const l of n){if(!l)continue;const m=l.toLowerCase(),f=a(l),s=e[l],p=e[m],b=s!=null&&String(s).trim()!=="",w=p!=null&&String(p).trim()!=="";if(!b&&w){e[l]=p;continue}if(!b){const u=d.get(f);if(u&&u in e){e[l]=e[u],e[m]=e[u];continue}}b||((m==="question"||m==="word"||m==="name")&&i?(e[l]=i,e[m]=i):["back","explanation","definition","desc","expl","backdetail","answer"].includes(m)&&c&&(e[l]=c,e[m]=c))}return e}static emitTemplateMismatchDebug(t,o,e){const n=Object.entries(o.field_extraction_rules??{}).filter(([,a])=>!!a?.is_required).map(([a])=>a);if(n.length===0)return;const d=n.filter(a=>{const i=a.toLowerCase(),c=e[a]??e[i];return c==null?!0:typeof c=="string"?c.trim().length===0:Array.isArray(c)?c.length===0:!1});if(d.length!==0)try{const a=typeof t.id=="string"?t.id:"?";window.dispatchEvent(new CustomEvent("chatanki-debug-lifecycle",{detail:{level:"warn",phase:"render:stack",summary:`template data missing required=${d.join(",")} card=${a.slice(0,8)} template=${o.id}`,detail:{cardId:a==="?"?null:a,templateId:o.id,templateName:o.name,missingRequiredFields:d,availableKeys:Object.keys(e).slice(0,40)}}}))}catch{}}static prerenderForExport(t,o){return t}static needsPrerender(t,o){return!1}}function ve(r){return r?r.replace(/\boverflow(-x|-y)?(\s*:\s*)hidden\b/gi,"overflow$1$2auto"):""}const Ce=`
:where(img) { max-width: 100%; height: auto; }
:where(img:not([data-anki-media-pending="1"])) { cursor: zoom-in; }
img[data-anki-media-pending="1"] {
  display: inline-block;
  min-width: 160px;
  min-height: 120px;
  border-radius: 8px;
  background: rgba(128, 128, 128, 0.14);
  opacity: 0.65;
  cursor: progress;
}
:where(audio) { display: block; width: 100%; max-width: 320px; margin: 6px auto; }
:where(video) { max-width: 100%; height: auto; }
.anki-hint { display: inline-block; margin: 2px 0; }
.anki-hint > .anki-hint-summary {
  cursor: pointer;
  color: #2563eb;
  text-decoration: underline dotted;
  list-style: none;
  display: inline;
  user-select: none;
}
.anki-hint > .anki-hint-summary::-webkit-details-marker { display: none; }
.anki-hint[open] > .anki-hint-summary { opacity: 0.65; }
.anki-hint > .anki-hint-content { display: inline-block; margin-left: 0.4em; }
.anki-sound-player {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
  margin: 6px auto;
  vertical-align: middle;
}
.anki-sound-player > audio.anki-audio {
  margin: 0;
  flex: 1 1 auto;
  min-width: 180px;
}
.anki-sound,
.anki-sound-play,
.anki-sound-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35em;
  min-height: 32px;
  padding: 0.25em 0.7em;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: rgba(128, 128, 128, 0.14);
  color: inherit;
  font: inherit;
  font-size: 0.85em;
  line-height: 1.3;
  cursor: pointer;
  vertical-align: baseline;
  flex-shrink: 0;
}
.anki-sound-play {
  min-width: 34px;
  padding: 0.25em 0.55em;
}
.anki-sound-play:hover,
.anki-sound-btn:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.26);
}
.anki-sound-btn:disabled {
  opacity: 0.72;
  cursor: progress;
}
.anki-sound-name { max-width: 14em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.anki-type-input {
  display: inline-block;
  min-width: 10em;
  min-height: 1.2em;
  border-bottom: 1.5px dashed currentColor;
  opacity: 0.6;
  vertical-align: baseline;
}
.anki-type-answer { font-weight: 600; border-bottom: 1.5px solid currentColor; }
.arch-card.flipped .arch-content { display: block; }
`,Se=`
:where(html) { color-scheme: dark; }
:where(body) { color: #e5e7eb; }
:where(a) { color: #93c5fd; }
:where(hr) { border-color: rgba(255, 255, 255, 0.18); }
.anki-hint > .anki-hint-summary { color: #93c5fd; }
:where(body.nightMode .cloze, body.night_mode .cloze) {
  background: #1e3a5f;
  color: #bfdbfe;
  border: 1px solid #3b82f6;
  border-radius: 4px;
  padding: 1px 6px;
  font-weight: 600;
}
body.card.nightMode:has(.glass-panel, .lab-card, .redact-card, .exam-paper, .mono-page, .fn-page, .mg-sheet, .sem-sheet, .nom-sheet, .swiss-wrapper, .manuscript-card, .polar-card, .arch-card, .lex-card, .bot-card, .eink-card),
body.card.night_mode:has(.glass-panel, .lab-card, .redact-card, .exam-paper, .mono-page, .fn-page, .mg-sheet, .sem-sheet, .nom-sheet, .swiss-wrapper, .manuscript-card, .polar-card, .arch-card, .lex-card, .bot-card, .eink-card) {
  background: #14161a !important;
  background-color: #14161a !important;
  color: #f3f4f6 !important;
}
body.card.nightMode .glass-panel,
body.card.night_mode .glass-panel,
body.card.nightMode .lab-card,
body.card.night_mode .lab-card {
  background: #1e222a !important;
  color: #f3f4f6 !important;
  border-color: #333a47 !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
}
body.card.nightMode .glass-sub,
body.card.night_mode .glass-sub,
body.card.nightMode .lab-tag,
body.card.night_mode .lab-tag {
  color: #9ca3af !important;
}
body.card.nightMode .glass-text,
body.card.night_mode .glass-text,
body.card.nightMode .lab-q,
body.card.night_mode .lab-q {
  color: #f3f4f6 !important;
  border-bottom-color: #333a47 !important;
}
body.card.nightMode .glass-extra,
body.card.night_mode .glass-extra {
  color: #9ca3af !important;
  border-top-color: #333a47 !important;
}
body.card.nightMode .glass-panel .cloze,
body.card.night_mode .glass-panel .cloze,
body.card.nightMode .glass-panel .cloze b,
body.card.night_mode .glass-panel .cloze b {
  background: #1e3a5f !important;
  color: #bfdbfe !important;
  border: 1px solid #3b82f6 !important;
  font-weight: 600 !important;
}
body.card.nightMode .glass-panel.revealed .cloze,
body.card.night_mode .glass-panel.revealed .cloze,
body.card.nightMode .glass-panel.revealed .cloze b,
body.card.night_mode .glass-panel.revealed .cloze b {
  background: #14532d !important;
  color: #86efac !important;
  border-color: #22c55e !important;
  font-weight: 600 !important;
}
body.card.nightMode .redact-card,
body.card.night_mode .redact-card {
  background: #1b1f27 !important;
  color: #f3f4f6 !important;
  border-color: #374151 !important;
}
body.card.nightMode .redact-header,
body.card.night_mode .redact-header {
  color: #9ca3af !important;
}
body.card.nightMode .redact-text,
body.card.night_mode .redact-text {
  color: #f3f4f6 !important;
}
body.card.nightMode .redact-card .cloze,
body.card.night_mode .redact-card .cloze,
body.card.nightMode .redact-card .cloze b,
body.card.night_mode .redact-card .cloze b {
  background: #334155 !important;
  color: #f8fafc !important;
  border: 1px solid #64748b !important;
  font-weight: 600 !important;
}
body.card.nightMode .redact-card.revealed .cloze,
body.card.night_mode .redact-card.revealed .cloze,
body.card.nightMode .redact-card.revealed .cloze b,
body.card.night_mode .redact-card.revealed .cloze b {
  background: rgba(248, 113, 113, 0.14) !important;
  color: #fca5a5 !important;
  border-color: transparent !important;
  border-bottom: 2px solid #f87171 !important;
}
body.card.nightMode .exam-paper,
body.card.night_mode .exam-paper {
  background: #211f1c !important;
  color: #edeae2 !important;
  border: 1px solid #38332c !important;
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.45) !important;
}
body.card.nightMode .exam-head,
body.card.night_mode .exam-head {
  color: #b5aa97 !important;
}
body.card.nightMode .exam-rule,
body.card.night_mode .exam-rule {
  border-color: #6b6356 !important;
}
body.card.nightMode .exam-front .cloze,
body.card.night_mode .exam-front .cloze {
  color: #93c5fd !important;
  background: rgba(59, 130, 246, 0.16) !important;
  border-bottom: 1.5px solid #60a5fa !important;
  border-radius: 3px;
}
body.card.nightMode .exam-front .cloze-hint,
body.card.night_mode .exam-front .cloze-hint {
  color: #cbd5e1 !important;
}
body.card.nightMode .exam-back .cloze,
body.card.night_mode .exam-back .cloze,
body.card.nightMode .exam-back .cloze-revealed,
body.card.night_mode .exam-back .cloze-revealed {
  color: #fda4af !important;
  border-bottom-color: rgba(253, 164, 175, 0.65) !important;
}
body.card.nightMode .exam-remark-sep,
body.card.night_mode .exam-remark-sep {
  border-top-color: #575046 !important;
}
body.card.nightMode .exam-remark-body,
body.card.night_mode .exam-remark-body {
  color: #c7bfb1 !important;
}
body.card.nightMode .exam-remark-body .exam-remark-label,
body.card.night_mode .exam-remark-body .exam-remark-label {
  color: #fda4af !important;
}
body.card.nightMode .lab-opt,
body.card.night_mode .lab-opt {
  color: #e5e7eb !important;
  background: #262b36 !important;
  border-color: #3a4252 !important;
}
body.card.nightMode .lab-opt:hover:not(.answered),
body.card.night_mode .lab-opt:hover:not(.answered) {
  background: #303746 !important;
}
body.card.nightMode .lab-opt.correct,
body.card.night_mode .lab-opt.correct {
  background: #14532d !important;
  border-color: #22c55e !important;
  color: #bbf7d0 !important;
}
body.card.nightMode .lab-opt.wrong,
body.card.night_mode .lab-opt.wrong {
  background: #7f1d1d !important;
  border-color: #f87171 !important;
  color: #fecaca !important;
}
body.card.nightMode .explanation-box,
body.card.night_mode .explanation-box {
  background: #252a34 !important;
  color: #d1d5db !important;
}
body.nightMode .mono-page,
body.night_mode .mono-page,
body.card.nightMode .mono-page,
body.card.night_mode .mono-page,
body.nightMode .fn-page,
body.night_mode .fn-page,
body.card.nightMode .fn-page,
body.card.night_mode .fn-page,
body.nightMode .mg-sheet,
body.night_mode .mg-sheet,
body.card.nightMode .mg-sheet,
body.card.night_mode .mg-sheet,
body.nightMode .sem-sheet,
body.night_mode .sem-sheet,
body.card.nightMode .sem-sheet,
body.card.night_mode .sem-sheet,
body.nightMode .nom-sheet,
body.night_mode .nom-sheet,
body.card.nightMode .nom-sheet,
body.card.night_mode .nom-sheet {
  background: #1f1d1a !important;
  color: #f5f2eb !important;
  border: 1px solid #443e35 !important;
}
/* design-monograph dark contrast */
body.nightMode .mono-q,
body.night_mode .mono-q,
body.card.nightMode .mono-q,
body.card.night_mode .mono-q {
  color: #faf7f0 !important;
}
body.nightMode .mono-series,
body.night_mode .mono-series,
body.card.nightMode .mono-series,
body.card.night_mode .mono-series,
body.nightMode .mono-src,
body.night_mode .mono-src,
body.card.nightMode .mono-src,
body.card.night_mode .mono-src {
  color: #cdc4b4 !important;
}
body.nightMode .mono-rule,
body.night_mode .mono-rule,
body.card.nightMode .mono-rule,
body.card.night_mode .mono-rule {
  border-color: #a39886 !important;
}
body.nightMode .mono-sep,
body.night_mode .mono-sep,
body.card.nightMode .mono-sep,
body.card.night_mode .mono-sep {
  color: #fca5a5 !important;
}
body.nightMode .mono-hint,
body.night_mode .mono-hint,
body.card.nightMode .mono-hint,
body.card.night_mode .mono-hint {
  color: #d6cebe !important;
}
/* design-seminar dark contrast */
body.nightMode .sem-head,
body.night_mode .sem-head,
body.card.nightMode .sem-head,
body.card.night_mode .sem-head {
  color: #d0c7b6 !important;
  border-bottom-color: #6b6356 !important;
}
body.nightMode .sem-q,
body.night_mode .sem-q,
body.card.nightMode .sem-q,
body.card.night_mode .sem-q {
  color: #faf7f0 !important;
}
body.nightMode .sem-step,
body.night_mode .sem-step,
body.card.nightMode .sem-step,
body.card.night_mode .sem-step {
  border-bottom-color: #3f3a32 !important;
}
body.nightMode .sem-num,
body.night_mode .sem-num,
body.card.nightMode .sem-num,
body.card.night_mode .sem-num {
  color: #d9f99d !important;
}
body.nightMode .sem-note,
body.night_mode .sem-note,
body.card.nightMode .sem-note,
body.card.night_mode .sem-note {
  color: #d4cbb9 !important;
}
body.nightMode .sem-note .sem-nb,
body.night_mode .sem-note .sem-nb,
body.card.nightMode .sem-note .sem-nb,
body.card.night_mode .sem-note .sem-nb {
  color: #fda4af !important;
}
body.nightMode .sem-hint,
body.night_mode .sem-hint,
body.card.nightMode .sem-hint,
body.card.night_mode .sem-hint {
  color: #d6cebe !important;
}
body.nightMode .mono-a,
body.night_mode .mono-a,
body.card.nightMode .mono-a,
body.card.night_mode .mono-a,
body.card.nightMode .fn-note,
body.card.night_mode .fn-note,
body.card.nightMode .mg-def,
body.card.night_mode .mg-def,
body.nightMode .sem-text,
body.night_mode .sem-text,
body.card.nightMode .sem-text,
body.card.night_mode .sem-text,
body.card.nightMode .nom-def-body,
body.card.night_mode .nom-def-body,
body.card.nightMode .nom-name,
body.card.night_mode .nom-name {
  color: #ebe5d9 !important;
}
/* design-swiss */
body.nightMode .swiss-shell,
body.night_mode .swiss-shell,
body.card.nightMode .swiss-shell,
body.card.night_mode .swiss-shell {
  background: #1c2028 !important;
  color: #f8fafc !important;
  box-shadow: inset 0 0 0 1px #3b4454 !important;
}
body.nightMode .swiss-h1,
body.night_mode .swiss-h1,
body.nightMode .swiss-front-face .swiss-h1,
body.night_mode .swiss-front-face .swiss-h1,
body.card.nightMode .swiss-front-face .swiss-h1,
body.card.night_mode .swiss-front-face .swiss-h1 {
  color: #f8fafc !important;
}
body.nightMode .swiss-auth,
body.night_mode .swiss-auth,
body.nightMode .swiss-front-face .swiss-auth,
body.night_mode .swiss-front-face .swiss-auth,
body.card.nightMode .swiss-front-face .swiss-auth,
body.card.night_mode .swiss-front-face .swiss-auth {
  color: #cbd5e1 !important;
}
body.nightMode .swiss-def-t,
body.night_mode .swiss-def-t,
body.nightMode .swiss-back-face .swiss-def-t,
body.night_mode .swiss-back-face .swiss-def-t,
body.card.nightMode .swiss-back-face .swiss-def-t,
body.card.night_mode .swiss-back-face .swiss-def-t {
  color: #ff6b63 !important;
}
body.nightMode .swiss-def-p,
body.night_mode .swiss-def-p,
body.nightMode .swiss-back-face .swiss-def-p,
body.night_mode .swiss-back-face .swiss-def-p,
body.card.nightMode .swiss-back-face .swiss-def-p,
body.card.night_mode .swiss-back-face .swiss-def-p,
body.nightMode .swiss-back-face .swiss-auth,
body.night_mode .swiss-back-face .swiss-auth,
body.card.nightMode .swiss-back-face .swiss-auth,
body.card.night_mode .swiss-back-face .swiss-auth {
  color: #f1f5f9 !important;
}
/* design-manuscript */
body.card.nightMode .manuscript-card,
body.card.night_mode .manuscript-card {
  background: #211f1c !important;
  border-color: #3a342c !important;
  color: #edeae2 !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
}
body.card.nightMode .manuscript-fig,
body.card.night_mode .manuscript-fig {
  color: #b5aa97 !important;
}
body.card.nightMode .manuscript-q,
body.card.night_mode .manuscript-q {
  color: #f3efe6 !important;
}
body.card.nightMode .manuscript-btn,
body.card.night_mode .manuscript-btn {
  color: #d6d0c4 !important;
  border-color: #3e3830 !important;
  background: #2a2621 !important;
}
body.card.nightMode .manuscript-btn:hover:not(.answered),
body.card.night_mode .manuscript-btn:hover:not(.answered) {
  color: #f9f6ef !important;
  border-color: #6b6356 !important;
}
body.card.nightMode .manuscript-btn.correct,
body.card.night_mode .manuscript-btn.correct {
  color: #fca5a5 !important;
  border-color: #f87171 !important;
}
body.card.nightMode .expl-text,
body.card.night_mode .expl-text {
  border-top-color: #3e3830 !important;
  color: #c7bfb1 !important;
}
/* design-polaroid */
body.card.nightMode .polar-card,
body.card.night_mode .polar-card {
  background: #22252c !important;
  color: #f3f4f6 !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.5) !important;
}
body.card.nightMode .polar-inner,
body.card.night_mode .polar-inner {
  border-color: #363b47 !important;
}
body.card.nightMode .polar-dot,
body.card.night_mode .polar-dot {
  background: #4b5563 !important;
}
body.card.nightMode .polar-icon,
body.card.night_mode .polar-icon {
  color: #6b7280 !important;
}
body.card.nightMode .polar-q,
body.card.night_mode .polar-q,
body.card.nightMode .polar-name,
body.card.night_mode .polar-name {
  color: #f3f4f6 !important;
}
body.card.nightMode .polar-hint,
body.card.night_mode .polar-hint,
body.card.nightMode .polar-source,
body.card.night_mode .polar-source {
  color: #9ca3af !important;
}
body.card.nightMode .polar-avatar,
body.card.night_mode .polar-avatar {
  background: #2f3542 !important;
  color: #e5e7eb !important;
}
/* design-architect */
body.nightMode .arch-card,
body.night_mode .arch-card,
body.card.nightMode .arch-card,
body.card.night_mode .arch-card {
  background-color: #151d2b !important;
  border-color: #3b557a !important;
  background-image: linear-gradient(rgba(147, 197, 253, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(147, 197, 253, 0.14) 1px, transparent 1px) !important;
  color: #f1f5f9 !important;
}
body.nightMode .arch-marker,
body.night_mode .arch-marker,
body.card.nightMode .arch-marker,
body.card.night_mode .arch-marker {
  border-color: #93c5fd !important;
}
body.nightMode .arch-idx,
body.night_mode .arch-idx,
body.card.nightMode .arch-idx,
body.card.night_mode .arch-idx {
  background: #1e293b !important;
  border-color: #476894 !important;
  color: #bfdbfe !important;
}
body.nightMode .arch-q,
body.night_mode .arch-q,
body.card.nightMode .arch-q,
body.card.night_mode .arch-q {
  background: #1e293b !important;
  border-color: #60a5fa !important;
  color: #f8fafc !important;
}
body.nightMode .arch-content,
body.night_mode .arch-content,
body.card.nightMode .arch-content,
body.card.night_mode .arch-content {
  background: #1d4ed8 !important;
  border: 1px solid #60a5fa !important;
  color: #ffffff !important;
}
body.nightMode .arch-formula,
body.night_mode .arch-formula,
body.card.nightMode .arch-formula,
body.card.night_mode .arch-formula {
  color: #ffffff !important;
}
body.nightMode .arch-content p,
body.night_mode .arch-content p,
body.card.nightMode .arch-content p,
body.card.night_mode .arch-content p {
  color: #e0f2fe !important;
}
/* design-lexicon */
body.card.nightMode .lex-card,
body.card.night_mode .lex-card {
  background: #201e1a !important;
  border-color: #3a352c !important;
  color: #edeae2 !important;
}
body.card.nightMode .lex-src,
body.card.night_mode .lex-src,
body.card.nightMode .lex-pho,
body.card.night_mode .lex-pho,
body.card.nightMode .lex-pos,
body.card.night_mode .lex-pos {
  color: #a8a093 !important;
}
body.card.nightMode .lex-word,
body.card.night_mode .lex-word,
body.card.nightMode .lex-def,
body.card.night_mode .lex-def {
  color: #f5f2eb !important;
}
body.card.nightMode .lex-back-content,
body.card.night_mode .lex-back-content {
  border-top-color: #3a352c !important;
}
body.card.nightMode .lex-etym,
body.card.night_mode .lex-etym {
  color: #b8b0a2 !important;
  border-left-color: #524b3f !important;
}
/* design-botanical */
body.card.nightMode .bot-card,
body.card.night_mode .bot-card {
  background: #18211b !important;
  border-color: #2b3b30 !important;
  color: #e6efe8 !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
}
body.card.nightMode .bot-blob1,
body.card.night_mode .bot-blob1 {
  background: #233b2c !important;
  mix-blend-mode: normal !important;
  opacity: 0.45 !important;
}
body.card.nightMode .bot-blob2,
body.card.night_mode .bot-blob2 {
  background: #332e23 !important;
  mix-blend-mode: normal !important;
  opacity: 0.4 !important;
}
body.card.nightMode .bot-spec,
body.card.night_mode .bot-spec,
body.card.nightMode .bot-icon,
body.card.night_mode .bot-icon {
  color: #9cb8a2 !important;
}
body.card.nightMode .bot-h1,
body.card.night_mode .bot-h1,
body.card.nightMode .bot-cn,
body.card.night_mode .bot-cn {
  color: #e8f3ea !important;
}
body.card.nightMode .bot-div,
body.card.night_mode .bot-div {
  background: #4b6452 !important;
}
body.card.nightMode .bot-back-box,
body.card.night_mode .bot-back-box {
  background: rgba(24, 33, 27, 0.88) !important;
  border-color: rgba(156, 184, 162, 0.22) !important;
}
body.card.nightMode .bot-desc,
body.card.night_mode .bot-desc {
  color: #c7d8cb !important;
}
/* design-eink */
body.card.nightMode .eink-card,
body.card.night_mode .eink-card {
  background: #1b1d20 !important;
  border-color: #3f444c !important;
  color: #e5e7eb !important;
}
body.card.nightMode .eink-status,
body.card.night_mode .eink-status {
  color: #9ca3af !important;
  border-bottom-color: rgba(156, 163, 175, 0.2) !important;
}
body.card.nightMode .eink-tag,
body.card.night_mode .eink-tag,
body.card.nightMode .eink-sub,
body.card.night_mode .eink-sub,
body.card.nightMode .eink-footer,
body.card.night_mode .eink-footer {
  color: #9ca3af !important;
}
body.card.nightMode .eink-h1,
body.card.night_mode .eink-h1,
body.card.nightMode .eink-p,
body.card.night_mode .eink-p {
  color: #f3f4f6 !important;
  text-shadow: none !important;
}
`,Ee=`
html, body { min-height: 100vh; scrollbar-gutter: auto; }
body { box-sizing: border-box; margin: 0; align-content: center; align-content: safe center; }
`;function qe(r,t={}){const o=[Ce,ve(r||"")];return t.surfaceColor&&o.push(`html, body { background: ${t.surfaceColor}; }`),t.darkMode&&o.push(Se),t.stage&&o.push(Ee),o.join(`
`)}const W=r=>{if(typeof document>"u"||typeof MutationObserver>"u")return()=>{};const t=new MutationObserver(r);return t.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme"]}),()=>t.disconnect()},Ae=()=>{if(typeof document>"u")return!1;const r=document.documentElement;return r.classList.contains("dark")||r.getAttribute("data-theme")==="dark"};function Le(){return _.useSyncExternalStore(W,Ae,()=>!1)}let N=null;function Te(){if(typeof document>"u")return null;const r=document.documentElement,t=`${r.className}|${r.getAttribute("data-theme")??""}`;if(N?.key===t)return N.value;if(!document.body)return null;const o=document.createElement("div");o.style.cssText="position:absolute;visibility:hidden;pointer-events:none;background:hsl(var(--background))",document.body.appendChild(o);const e=getComputedStyle(o).backgroundColor||null;return o.remove(),N={key:t,value:e},e}function De(){return _.useSyncExternalStore(W,Te,()=>null)}export{ee as H,Fe as S,Ie as T,se as a,qe as b,Le as c,je as e,ze as h,De as u};
