import{c as d,j as e,z as p,r as l,M as j,a6 as k}from"./index-XeXHxJKD.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=d("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=d("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=d("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);function v({titulo:o,aoFechar:s,pequeno:i=!1,rodape:t,children:n,rotuloId:r="titulo-modal",papel:y="dialog",focarRodape:u=!1}){const m=l.useRef(null),x=l.useRef(s);return x.current=s,l.useEffect(()=>{var c,h;const a=u?".modal-rodape button":"input:not([disabled]), select, textarea, .modal-rodape button";(h=(c=m.current)==null?void 0:c.querySelector(a))==null||h.focus()},[u]),l.useEffect(()=>{const a=c=>c.key==="Escape"&&x.current();return document.addEventListener("keydown",a),()=>document.removeEventListener("keydown",a)},[]),e.jsx("div",{className:"modal-fundo",onMouseDown:a=>a.target===a.currentTarget&&s(),children:e.jsxs("div",{ref:m,className:`modal${i?" pequeno":""}`,role:y,"aria-modal":"true","aria-labelledby":r,children:[o&&e.jsxs("div",{className:"modal-cab",children:[e.jsx("h2",{id:r,children:o}),e.jsx(j,{icone:k,rotulo:"Fechar",onClick:s})]}),e.jsx("div",{className:"modal-corpo",children:n}),t&&e.jsx("div",{className:"modal-rodape",children:t})]})})}function b({titulo:o,children:s,rotuloConfirmar:i="Excluir",aoConfirmar:t,aoFechar:n,carregando:r}){return e.jsxs(v,{pequeno:!0,papel:"alertdialog",rotuloId:"titulo-confirmacao",aoFechar:n,focarRodape:!0,rodape:e.jsxs(e.Fragment,{children:[e.jsx(p,{variante:"secundario",onClick:n,children:"Cancelar"}),e.jsx(p,{variante:"perigo",icone:f,onClick:t,carregando:r,children:i})]}),children:[e.jsx("div",{className:"icone-perigo",children:e.jsx(f,{size:22,"aria-hidden":"true"})}),e.jsx("h2",{id:"titulo-confirmacao",style:{margin:"0 0 8px",fontSize:20},children:o}),s]})}export{b as D,v as M,E as P,f as T,g as a};
