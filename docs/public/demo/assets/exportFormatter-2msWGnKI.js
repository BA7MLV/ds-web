import{b as $}from"./vendor-i18n-CxOtV7Ik.js";import{p as x}from"./EssayGradingWorkbench-DaQ3JdxW.js";function c(o,e){return $.t(`essay_grading:export.${o}`,e)}function w(o){return o.replace(/^#{1,6}\s*/,"").replace(/\*\*([^*]+)\*\*/g,"$1")}function l(o,e){return w(c(o,e))}function m(o){return o?$.t(`essay_grading:markers.error.${o}`,{defaultValue:o}):""}function b(o){return $.t(`essay_grading:score.grade.${o}`,{defaultValue:o.toUpperCase()})}function u(o){return $.t(`essay_grading:data_layer.export.${o}`)}function _(o){return o.replace(/\|/g,"\\|").replace(/\n/g," ")}function p(o){const n={del:"essay_grading:markers.delete",ins:"essay_grading:markers.insert",replace:"essay_grading:markers.replace",note:"essay_grading:markers.note",good:"essay_grading:markers.good"}[o];return n?$.t(n):""}function j(o){const e=[],n=t=>t.replace(/\s*\n\s*/g," ").trim();for(const t of o)switch(t.type){case"del":e.push({label:p("del"),body:`${n(t.content)}${t.reason?`（${n(t.reason)}）`:""}`});break;case"ins":e.push({label:p("ins"),body:n(t.content)});break;case"replace":e.push({label:p("replace"),body:`${n(t.oldText??"")} → ${n(t.newText??"")}${t.reason?`（${n(t.reason)}）`:""}`});break;case"err":{const s=m(t.errorType)||p("note");e.push({label:s,body:`${n(t.content)}${t.explanation?` — ${n(t.explanation)}`:""}`});break}case"note":e.push({label:p("note"),body:`${n(t.content)}${t.comment?` — ${n(t.comment)}`:""}`});break;case"good":e.push({label:p("good"),body:n(t.content)});break}return e.filter(t=>t.body.length>0)}function A(o,e,n){let t="";if(n?.includeOriginal&&e.trim()&&(t+=c("original_text")+`

`,t+=e.trim(),t+=`

---

`),!o.trim())return t+u("empty_result")+`
`;const s=x(o,!0);s.score&&(t+=S(s.score),t+=`

---

`),t+=c("grading_details")+`

`,t+=E(s.markers).trim()||u("empty_result"),t+=`

`;const r=j(s.markers);return r.length>0&&(t+=`---

`+u("corrections_title")+`

`,t+=r.map((d,g)=>`${g+1}. **${d.label}**：${d.body}`).join(`
`),t+=`

`),s.polishItems.length>0&&(t+=`---

`+c("polish_suggestions")+`

`,t+=I(s.polishItems),t+=`

`),s.modelEssay&&(t+=`---

`+c("model_essay")+`

`,t+=s.modelEssay,t+=`
`),t}function S(o){let e=c("score_title",{total:o.total,max:o.maxTotal,grade:b(o.grade)})+`

`;return o.dimensions.length>0&&(e+=c("table_header")+`
`,e+=c("table_separator")+`
`,o.dimensions.forEach(n=>{const t=n.comment?_(n.comment):"-";e+=`| ${_(n.name)} | ${n.score} | ${n.maxScore} | ${t} |
`})),e}function E(o){return o.map(e=>{switch(e.type){case"text":return e.content;case"del":{const n=e.reason?` (${c("delete_reason")}${e.reason})`:"";return`~~${e.content}~~${n}`}case"ins":return`[+${c("insert")}: **${e.content}**]`;case"replace":{const n=e.reason?` (${e.reason})`:"";return`~~${e.oldText??""}~~ → **${e.newText??""}**${n}`}case"err":{const n=[];e.errorType&&n.push(m(e.errorType)),e.explanation&&n.push(e.explanation);const t=n.length>0?` (${n.join(": ")})`:"";return`${e.content}${t}`}case"note":{const n=p("note")||"批注";return e.comment?`${e.content} ([${n}] ${e.comment})`:e.content}case"good":{const n=p("good")||"亮点";return`**${e.content}** ([${n}])`}case"pending":return e.content;default:return e.content}}).join("")}function I(o){return o.map((e,n)=>`${c("original_sentence",{index:n+1})}${e.original}

   ${c("polished_sentence")}${e.polished}
`).join(`
`)}function D(o,e,n){const t="----------------------------------------",s=[];if(n?.includeOriginal&&e.trim()&&s.push(`${l("original_text")}

${e.trim()}`),!o.trim())return s.push(u("empty_result")),s.join(`

${t}

`)+`
`;const r=x(o,!0);r.score&&s.push(M(r.score)),s.push(`${l("grading_details")}

${C(r.markers).trim()||u("empty_result")}`);const d=j(r.markers);if(d.length>0){const g=d.map((h,y)=>`${y+1}. [${h.label}] ${h.body}`).join(`
`);s.push(`${w(u("corrections_title"))}

${g}`)}if(r.polishItems.length>0){const g=r.polishItems.map((h,y)=>`${l("original_sentence",{index:y+1})}${h.original}
${l("polished_sentence")}${h.polished}`).join(`

`);s.push(`${l("polish_suggestions")}

${g}`)}return r.modelEssay&&s.push(`${l("model_essay")}

${r.modelEssay}`),s.join(`

${t}

`)+`
`}function M(o){const e=[l("score_title",{total:o.total,max:o.maxTotal,grade:b(o.grade)})];return o.dimensions.forEach(n=>{const t=n.comment?` — ${n.comment.replace(/\n/g," ")}`:"";e.push(`${n.name}: ${n.score}/${n.maxScore}${t}`)}),e.join(`
`)}function C(o){return o.map(e=>{switch(e.type){case"del":{const n=e.reason?`(${l("delete_reason")}${e.reason})`:"";return`${e.content}${n}`}case"ins":return`[+${p("ins")}: ${e.content}]`;case"replace":{const n=e.reason?` (${e.reason})`:"";return`${e.oldText??""} → ${e.newText??""}${n}`}case"err":{const n=[];return e.errorType&&n.push(m(e.errorType)),e.explanation&&n.push(e.explanation),n.length>0?`${e.content}(${n.join(": ")})`:e.content}case"note":return e.comment?`${e.content} (${e.comment})`:e.content;case"good":case"text":case"pending":default:return e.content}}).join("")}function a(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(o){return o.replace(/\n/g,"<br>")}const i={del:"color:#dc2626;text-decoration:line-through;text-decoration-color:rgba(248,113,113,0.7);",ins:"color:#059669;text-decoration:underline;text-decoration-color:rgba(52,211,153,0.7);",replaceOld:"color:#dc2626;text-decoration:line-through;",replaceNew:"color:#059669;",note:"color:#2563eb;border-bottom:1px dashed #60a5fa;",good:"color:#b45309;background:#fef3c7;border-radius:2px;padding:0 2px;",err:"color:#dc2626;text-decoration:underline wavy;text-decoration-color:rgba(248,113,113,0.6);text-underline-offset:4px;",heading:"font-size:18px;font-weight:600;margin:24px 0 12px;",tableCell:"border:1px solid #d1d5db;padding:6px 10px;text-align:left;"};function F(o,e,n){const t=[];if(n?.includeOriginal&&e.trim()&&(t.push(f(l("original_text"))),t.push(`<p style="white-space:pre-wrap;">${a(e.trim())}</p>`)),!o.trim())return t.push(`<p style="color:#6b7280;">${a(u("empty_result"))}</p>`),T(t);const s=x(o,!0);return s.score&&t.push(R(s.score)),t.push(f(l("grading_details"))),t.push(`<p style="line-height:1.9;">${L(s.markers)}</p>`),s.polishItems.length>0&&(t.push(f(l("polish_suggestions"))),t.push(P(s.polishItems))),s.modelEssay&&(t.push(f(l("model_essay"))),t.push(`<p style="white-space:pre-wrap;">${a(s.modelEssay)}</p>`)),T(t)}function T(o){return["<!DOCTYPE html>","<html>",`<head><meta charset="utf-8"><title>${a($.t("essay_grading:page_title"))}</title></head>`,`<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;color:#1f2328;max-width:720px;margin:0 auto;padding:32px 24px;font-size:15px;">`,...o,"</body>","</html>"].join(`
`)}function f(o){return`<h2 style="${i.heading}">${a(o)}</h2>`}function R(o){const e=[];if(e.push(f(l("score_title",{total:o.total,max:o.maxTotal,grade:b(o.grade)}))),o.dimensions.length>0){const t=l("table_header").split("|").map(r=>r.trim()).filter(Boolean).map(r=>`<th style="${i.tableCell}background:#f3f4f6;">${a(r)}</th>`).join(""),s=o.dimensions.map(r=>{const d=r.comment?r.comment.replace(/\n/g," "):"-";return`<tr><td style="${i.tableCell}">${a(r.name)}</td><td style="${i.tableCell}">${r.score}</td><td style="${i.tableCell}">${r.maxScore}</td><td style="${i.tableCell}">${a(d)}</td></tr>`}).join("");e.push(`<table style="border-collapse:collapse;margin:8px 0;"><thead><tr>${t}</tr></thead><tbody>${s}</tbody></table>`)}return e.join(`
`)}function L(o){return o.map(e=>{const n=a(e.content??"");switch(e.type){case"del":{const t=e.reason?` title="${a(e.reason)}"`:"";return`<del style="${i.del}"${t}>${n}</del>`}case"ins":return`<ins style="${i.ins}">${n}</ins>`;case"replace":return`<span${e.reason?` title="${a(e.reason)}"`:""}><del style="${i.replaceOld}">${a(e.oldText??"")}</del><span style="color:#9ca3af;"> → </span><span style="${i.replaceNew}">${a(e.newText??"")}</span></span>`;case"note":{const t=e.comment?` title="${a(e.comment)}"`:"";return`<span style="${i.note}"${t}>${n}</span>`}case"good":return`<span style="${i.good}">${n}</span>`;case"err":{const t=[];e.errorType&&t.push(m(e.errorType)),e.explanation&&t.push(e.explanation);const s=t.length>0?` title="${a(t.join(": "))}"`:"";return`<span style="${i.err}"${s}>${n}</span>`}case"text":case"pending":default:return H(n)}}).join("")}function P(o){return`<ul style="list-style:none;padding:0;margin:0;">${o.map((n,t)=>`<li style="margin-bottom:12px;"><div>${a(l("original_sentence",{index:t+1}))}${a(n.original)}</div><div style="color:#059669;">${a(l("polished_sentence"))}${a(n.polished)}</div></li>`).join("")}</ul>`}export{F as formatGradingResultAsHtml,D as formatGradingResultAsPlainText,A as formatGradingResultForExport};
