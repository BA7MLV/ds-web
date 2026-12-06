const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./i18n-Dos0aUVL.css","./vendor-katex-DSydD-fn.css","./ui-boot-0aduaZIR.css"])))=>i.map(i=>d[i]);
import{c3 as A}from"./ui-boot-WtF6u0vr.js";import"./vendor-react-CK9Q3ZQe.js";import{_ as C}from"./vite-runtime-B5U0W3t5.js";import{f as x}from"./attachmentDstuAdapter-DNthwaKV.js";import"./i18n-BYGGzem5.js";import{b as w}from"./vendor-i18n-CxOtV7Ik.js";import"./openResource-zEpLsPKf.js";import"./core-DhEqZVGG.js";import{showGlobalNotification as f}from"./UnifiedNotification-CTCRgxG8.js";import{isWebUiShell as O,isIOS as R}from"./platform-9t1Gwv_1.js";import"./vfsRefApiEnhancements-Zt0Arldc.js";import{f as _}from"./fileManager-DJs2UsjQ.js";import{c as D}from"./clipboardUtils-CR0_dYfm.js";import{L as P,d as $}from"./noteLearningProps-DTiG2rKk.js";let T=!1;const b=400;function ln(e,n,r){return T?Promise.resolve([]):new Promise((a,s)=>{const t=document.createElement("input");t.type="file",t.hidden=!0,t.multiple=e,n&&(t.accept=n);const u=r?.signal;let d=!1,p=null,y=null;const h=()=>{p!==null&&(clearTimeout(p),p=null),y?.(),y=null,t.removeEventListener("change",i),t.removeEventListener("cancel",c),u?.removeEventListener("abort",m),t.remove()},o=l=>{d||(d=!0,T=!1,h(),a(l))},i=()=>o(Array.from(t.files??[])),c=()=>o([]),m=()=>o([]),g=()=>{d||(p!==null&&clearTimeout(p),p=setTimeout(()=>{p=null,o(Array.from(t.files??[]))},b))};if(u?.aborted){a([]);return}t.addEventListener("change",i,{once:!0}),t.addEventListener("cancel",c,{once:!0}),y=A("focus",()=>g()),u?.addEventListener("abort",m,{once:!0}),document.body.append(t),T=!0;try{t.click()}catch(l){d=!0,T=!1,h(),s(l)}})}const v=500,V=100,un=100,cn=450;function mn(e){return[...e].length}const S=/[\u0000-\u0008\u000A-\u001F\u007F]/;function dn(e){return e.trim()?[...e].length>v?"too_long":S.test(e)?"control_chars":null:"empty"}function fn(e){const n=e.trim();return n?[...n].length>V?"too_long":S.test(n)||n.includes("	")?"control_chars":null:"empty"}function W(e){return e.trim().startsWith("_")}function N(e){const n=[],r=[];for(const a of e)typeof a=="string"&&(W(a)?r.push(a):a.trim()&&n.push(a));return{userTags:n,systemTags:r}}function pn(e,n){const{systemTags:r}=N(e),{userTags:a,systemTags:s}=N(n),t=[...r];for(const u of s)t.includes(u)||t.push(u);return[...t,...a]}function gn(e){const n=e.replace(/[\r\n]+/g," ").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,""),r=[...n];return r.length>v?r.slice(0,v).join(""):n}function F(){return O()?!1:R()}function k(e,n){const r=e?.trim();return!r||/^(content|ph|asset):\/\//i.test(r)||/[/\\]web-exports[/\\]/i.test(r)?n:r}async function U(e,n,r,a="plain"){try{const s=async i=>{if(!e.startsWith("note_"))return i;const{getNoteEditor:c}=await C(async()=>{const{getNoteEditor:M}=await import("./noteDriver-Dh7xQgC6.js").then(L=>L.n);return{getNoteEditor:M}},__vite__mapDeps([0,1,2]),import.meta.url),m=c(e,r);if(!m)return i;if(!m.getFullDocument)throw new Error(n("contextMenu.exportNoteReaderNotReady",{defaultValue:"笔记全文读取能力尚未就绪，请稍后重试导出。"}));const g=m.getFullDocument();if(g.noteId!==e)throw new Error(n("contextMenu.exportNoteSwitched",{defaultValue:"笔记已切换，请重新导出。"}));const l=i.match(/^---\n[\s\S]*?\n---\n\n/)?.[0]??"";if(a==="layout")return l+g.markdown;const E=m;if(E.materializeFullDocument&&await E.materializeFullDocument(),m.isDocumentWindowed?.())throw new Error(n("contextMenu.exportFullTextNotLoaded",{defaultValue:"全文尚未加载，无法导出普通 Markdown。"}));return l+(m.getPlainMarkdown?.()??g.markdown)};if(F()){if(/^(note_|tr_|essay_)/.test(e))try{const i=await x.exportResource(`/${e}`,"markdown");if(i.ok&&i.value.payloadType==="text"&&typeof i.value.content=="string"&&await D(await s(i.value.content)))return f("success",n("contextMenu.exportCopiedMobile")),!0}catch{}return f("warning",`${n("contextMenu.exportFailed")}: ${n("contextMenu.exportUnsupportedMobile")}`),!1}const t=`/${e}`,u=await x.exportFormats(t);if(!u.ok)return f("error",u.error.toUserMessage()),!1;const d=u.value;if(d.length===0)return f("warning",n("contextMenu.exportNoFormats",{defaultValue:"该资源暂无可导出的格式"})),!1;const y=/^(note_|tr_|essay_)/.test(e)&&d.includes("markdown")?"markdown":d.includes("original")?"original":d[0];f("info",n("contextMenu.exporting",{defaultValue:"正在导出..."}));const h=await x.exportResource(t,y);if(!h.ok)return f("error",h.error.toUserMessage()),!1;const o=h.value;if(o.payloadType==="text"&&typeof o.content=="string"){const i=await _.saveTextFile({content:y==="markdown"?await s(o.content):o.content,title:n("contextMenu.exportSaveTitle",{defaultValue:"导出资源"}),defaultFileName:o.suggestedFilename,filters:[{name:o.suggestedFilename.endsWith(".json")?"JSON":"Markdown",extensions:[o.suggestedFilename.split(".").pop()||"md"]}]});if(!i.canceled){const c=k(i.path,o.suggestedFilename);return f("success",n("contextMenu.exportSuccess",{path:c,defaultValue:`已导出到: ${c}`})),!0}return!1}if(o.payloadType==="binary"&&o.dataBase64){const i=atob(o.dataBase64),c=new Uint8Array(i.length);for(let l=0;l<i.length;l++)c[l]=i.charCodeAt(l);const m=o.suggestedFilename.split(".").pop()||"bin",g=await _.saveBinaryFile({data:c,title:n("contextMenu.exportSaveTitle",{defaultValue:"导出资源"}),defaultFileName:o.suggestedFilename,filters:[{name:m.toUpperCase(),extensions:[m]}]});if(!g.canceled){const l=k(g.path,o.suggestedFilename);return f("success",n("contextMenu.exportSuccess",{path:l,defaultValue:`已导出到: ${l}`})),!0}return!1}if(o.payloadType==="file"&&o.tempPath){const i=await _.saveFromSource({sourcePath:o.tempPath,title:n("contextMenu.exportSaveTitle",{defaultValue:"导出资源"}),defaultFileName:o.suggestedFilename});if(!i.canceled){const c=k(i.path,o.suggestedFilename);return f("success",n("contextMenu.exportSuccess",{path:c,defaultValue:`已导出到: ${c}`})),!0}return!1}return!1}catch(s){const t=s instanceof Error?s.message:String(s);return f("error",`${n("contextMenu.exportFailed",{defaultValue:"导出失败"})}: ${t}`),!1}}const yn=Object.freeze(Object.defineProperty({__proto__:null,exportResourceById:U,isExportUnsupportedPlatform:F},Symbol.toStringTag,{value:"Module"})),I=[{id:"lecture",title:"听课笔记",summary:"目标、核心概念、例题推导与课后问题",markdown:`> {{date}}

## 本节目标

- 

## 核心概念


## 例题与推导


## 课后问题

- [ ] `},{id:"mistake",title:"错题复盘",summary:"原题、错因分析与同类题提醒",markdown:`> {{date}}

## 原题


## 我的解法


## 错因

- 

## 正确思路


## 同类提醒

- [ ] `},{id:"exam",title:"应试整理",summary:"考查范围、高频考点与考前速记",markdown:`> {{date}}

## 考查范围

- 

## 高频考点

- 

## 易错清单

- [ ] 

## 时间分配


## 考前速记

`},{id:"meeting",title:"会议记录",summary:"参会人、讨论要点、决议与行动项",markdown:`# {{title}}

> {{date}} {{time}}

## 参会人

- 

## 议程

1. 

## 讨论要点


## 决议

- 

## 行动项

- [ ] `},{id:"reading",title:"读书笔记",summary:"核心观点、精彩摘录与个人思考",markdown:`# {{title}}

> {{date}}

## 书籍信息

- 作者：
- 章节：

## 核心观点

- 

## 精彩摘录

> 

## 我的思考


## 行动启发

- [ ] `},{id:"weekly",title:"周计划",summary:"本周目标、重点任务与周末复盘",markdown:`> {{date}}

## 本周目标

- [ ] 

## 重点任务

1. 

## 每日安排

- 周一：
- 周二：
- 周三：
- 周四：
- 周五：
- 周末：

## 周末复盘

`},{id:"cornell",title:"康奈尔笔记",summary:"线索、笔记与总结三栏式记录法",markdown:`> {{date}}

## 线索（Cues）

- 

## 笔记（Notes）


## 总结（Summary）

`},{id:"literature",title:"文献笔记",summary:"文献信息、研究问题、方法与结论",markdown:`# {{title}}

> {{date}}

## 文献信息

- 标题：
- 作者：
- 来源 / DOI：
- 年份：

## 研究问题


## 方法


## 关键结论

- 

## 局限与疑问

- 

## 与我的研究关联

`}],B=[{id:"lecture",title:"Lecture notes",summary:"Goals, core concepts, derivations, follow-ups",markdown:`> {{date}}

## Learning goals

- 

## Core concepts


## Examples and derivations


## Follow-up questions

- [ ] `},{id:"mistake",title:"Mistake review",summary:"Original problem, root cause, reminders",markdown:`> {{date}}

## Original problem


## My approach


## Root cause

- 

## Correct approach


## Reminder for similar problems

- [ ] `},{id:"exam",title:"Exam review",summary:"Scope, high-frequency topics, final review",markdown:`> {{date}}

## Scope

- 

## High-frequency topics

- 

## Common mistakes

- [ ] 

## Time allocation


## Final review

`},{id:"meeting",title:"Meeting notes",summary:"Attendees, discussion, decisions, actions",markdown:`# {{title}}

> {{date}} {{time}}

## Attendees

- 

## Agenda

1. 

## Discussion


## Decisions

- 

## Action items

- [ ] `},{id:"reading",title:"Reading notes",summary:"Key ideas, highlights, personal thoughts",markdown:`# {{title}}

> {{date}}

## Book info

- Author: 
- Chapter: 

## Key ideas

- 

## Highlights

> 

## My thoughts


## Takeaways

- [ ] `},{id:"weekly",title:"Weekly plan",summary:"Weekly goals, focus tasks, retrospective",markdown:`> {{date}}

## Goals this week

- [ ] 

## Focus tasks

1. 

## Daily schedule

- Mon: 
- Tue: 
- Wed: 
- Thu: 
- Fri: 
- Weekend: 

## Retrospective

`},{id:"cornell",title:"Cornell notes",summary:"Cues, notes and summary layout",markdown:`> {{date}}

## Cues

- 

## Notes


## Summary

`},{id:"literature",title:"Literature notes",summary:"Source info, question, method, findings",markdown:`# {{title}}

> {{date}}

## Source

- Title: 
- Authors: 
- Venue / DOI: 
- Year: 

## Research question


## Method


## Key findings

- 

## Limitations and questions

- 

## Relevance to my work

`}];function hn(e){return e?.toLowerCase().startsWith("zh")?I:B}function H(e,n){try{return n.toLocaleDateString(e||void 0,{year:"numeric",month:"2-digit",day:"2-digit"})}catch{return n.toLocaleDateString()}}function j(e,n){try{return n.toLocaleTimeString(e||void 0,{hour:"2-digit",minute:"2-digit"})}catch{return n.toLocaleTimeString()}}function q(e,n={}){const r=n.now??new Date,a={date:n.date??H(n.locale,r),time:n.time??j(n.locale,r),title:n.title??""};return z(e.replace(/\{\{\s*(date|time|title)\s*\}\}/g,(s,t)=>a[t]))}function z(e){return e.replace(/^(\s*[-*+] \[[ xX]\])[ \t]*$/gm,"$1 <br />")}function wn(e,n,r,a="append"){const s=q(n,r).trim();if(!s)return e;if(a==="replace")return`${s}
`;if(!e.trim())return`${s}
`;const t=e.endsWith(`
`)?`
---

`:`

---

`;return`${e}${t}${s}
`}function Tn(e,n){const r={};for(const a of Object.keys(n))Object.keys(e).some(s=>s.trim().toLowerCase()===P[a])||(r[a]=n[a]);return $(e,r)}async function xn(e,n,r,a,s){const t=e.getDocument();if(t.noteId!==n.noteId||t.revision!==n.revision||t.markdown!==n.markdown)throw new Error(w.t("notes:personalTemplates.errors.note_changed"));if(!r.trim())throw new Error(w.t("notes:personalTemplates.errors.empty_body"));if(a==="insert"){if(!e.insertDocument||!s)throw new Error(w.t("notes:personalTemplates.errors.no_selection",{defaultValue:"请先在编辑器中选择插入位置，再重新预览。"}));if(await e.insertDocument(r,n,s)===!1)throw new Error(w.t("notes:personalTemplates.errors.not_applied"));return}const u=r.trim(),d=a==="replace"||!n.markdown.trim()?`${u}
`:`${n.markdown}${n.markdown.endsWith(`
`)?`
---

`:`

---

`}${u}
`;if(await e.replaceDocument(d,n)===!1)throw new Error(w.t("notes:personalTemplates.errors.not_applied"))}export{un as N,V as a,cn as b,v as c,wn as d,xn as e,mn as f,yn as g,U as h,Tn as i,hn as j,F as k,W as l,pn as m,N as n,dn as o,ln as p,q as r,gn as s,fn as v};
