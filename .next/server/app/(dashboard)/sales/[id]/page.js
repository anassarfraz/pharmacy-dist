(()=>{var e={};e.id=2638,e.ids=[2638],e.modules={11185:e=>{"use strict";e.exports=require("mongoose")},72934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},54580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},45869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},20399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},84770:e=>{"use strict";e.exports=require("crypto")},44880:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>n.a,__next_app__:()=>x,originalPathname:()=>c,pages:()=>m,routeModule:()=>p,tree:()=>d}),r(69996),r(66413),r(35866),r(1730);var a=r(23191),s=r(88716),i=r(37922),n=r.n(i),l=r(95231),o={};for(let e in l)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(o[e]=()=>l[e]);r.d(t,o);let d=["",{children:["(dashboard)",{children:["sales",{children:["[id]",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,69996)),"D:\\personal\\pharmacy\\src\\app\\(dashboard)\\sales\\[id]\\page.tsx"]}]},{}]},{}]},{layout:[()=>Promise.resolve().then(r.bind(r,66413)),"D:\\personal\\pharmacy\\src\\app\\(dashboard)\\layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,35866,23)),"next/dist/client/components/not-found-error"]}]},{layout:[()=>Promise.resolve().then(r.bind(r,1730)),"D:\\personal\\pharmacy\\src\\app\\layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,35866,23)),"next/dist/client/components/not-found-error"]}],m=["D:\\personal\\pharmacy\\src\\app\\(dashboard)\\sales\\[id]\\page.tsx"],c="/(dashboard)/sales/[id]/page",x={require:r,loadChunk:()=>Promise.resolve()},p=new a.AppPageRouteModule({definition:{kind:s.x.APP_PAGE,page:"/(dashboard)/sales/[id]/page",pathname:"/sales/[id]",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:d}})},1644:(e,t,r)=>{let a={b4bb0567322b00a419540b4a19fbac28edb464de:()=>Promise.resolve().then(r.bind(r,97883)).then(e=>e.signIn),ecb04c1e71043ad08c7aff2997eae69634bbac53:()=>Promise.resolve().then(r.bind(r,97883)).then(e=>e.signOut)};async function s(e,...t){return(await a[e]()).apply(null,t)}e.exports={b4bb0567322b00a419540b4a19fbac28edb464de:s.bind(null,"b4bb0567322b00a419540b4a19fbac28edb464de"),ecb04c1e71043ad08c7aff2997eae69634bbac53:s.bind(null,"ecb04c1e71043ad08c7aff2997eae69634bbac53")}},90959:(e,t,r)=>{Promise.resolve().then(r.bind(r,70939))},39183:(e,t,r)=>{"use strict";r.d(t,{Z:()=>a});let a=(0,r(76557).Z)("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]])},54689:(e,t,r)=>{"use strict";r.d(t,{Z:()=>a});let a=(0,r(76557).Z)("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]])},70939:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>f});var a=r(10326),s=r(17577),i=r(35047),n=r(99837),l=r(95964),o=r(86333),d=r(54689),m=r(12714),c=r(3869),x=r(92068),p=r(46420),h=r(62196),b=r(21930),g=r(29614),u=r(90434);function f(){let e=(0,i.useParams)(),[t,r]=(0,s.useState)(null),[f,y]=(0,s.useState)(null),[j,v]=(0,s.useState)(!0),[w,N]=(0,s.useState)("a4"),[k,P]=(0,s.useState)(!1),[z,S]=(0,s.useState)(!1),C=(0,s.useRef)(null),Z=(0,s.useRef)(null),R=(0,x.useReactToPrint)({content:()=>C.current,pageStyle:`
      @page {
        size: A4 portrait;
        margin: 10mm 10mm 12mm 10mm;
      }
      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          color: #000000 !important;
        }
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .a4-invoice-container {
          visibility: visible !important;
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          padding: 0 !important;
          margin: 0 !important;
        }
      }
    `}),q=(0,x.useReactToPrint)({content:()=>Z.current,pageStyle:`
      @page {
        size: 80mm auto;
        margin: 0;
      }
      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          color: #000000 !important;
        }
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .thermal-receipt-container {
          visibility: visible !important;
          display: block !important;
          width: 80mm !important;
          margin: 0 auto !important;
          padding: 4mm 3mm !important;
        }
      }
    `});return j?a.jsx("div",{className:"flex items-center justify-center min-h-[400px]",children:(0,a.jsxs)("div",{className:"text-center",children:[a.jsx("div",{className:"w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),a.jsx("p",{className:"text-gray-500 text-sm",children:"Loading invoice..."})]})}):t&&t.items?(0,a.jsxs)("div",{className:"max-w-4xl mx-auto space-y-6 pb-12",children:[(0,a.jsxs)("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-sm",children:[(0,a.jsxs)("div",{className:"flex items-center gap-3",children:[a.jsx(u.default,{href:"/sales",children:a.jsx(n.z,{variant:"ghost",size:"sm",className:"p-2",title:"Back to Sales",children:a.jsx(o.Z,{className:"h-4 w-4"})})}),(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[a.jsx("h1",{className:"text-xl sm:text-2xl font-bold text-gray-900",children:"Invoice Details"}),a.jsx("span",{className:"font-mono text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-800",children:t.invoiceNumber})]}),a.jsx("p",{className:"text-xs text-gray-500 mt-0.5",children:"Print in 80mm thermal or standard A4 format"})]})]}),(0,a.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,a.jsxs)("div",{className:"flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200",children:[a.jsx("button",{onClick:()=>N("a4"),type:"button",className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${"a4"===w?"bg-white text-gray-900 shadow-xs":"text-gray-500 hover:text-gray-900"}`,children:"A4 View"}),a.jsx("button",{onClick:()=>N("thermal"),type:"button",className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${"thermal"===w?"bg-white text-gray-900 shadow-xs":"text-gray-500 hover:text-gray-900"}`,children:"Thermal View"})]}),(0,a.jsxs)(n.z,{variant:"outline",size:"sm",onClick:()=>S(!0),className:"flex items-center gap-1.5 text-amber-700 border-amber-300 hover:bg-amber-50",title:"Process Medicine Return / Refund",children:[a.jsx(d.Z,{className:"h-4 w-4"}),"Return Items"]}),(0,a.jsxs)(n.z,{variant:"outline",size:"sm",onClick:()=>P(!0),className:"flex items-center gap-1.5",children:[a.jsx(m.Z,{className:"h-4 w-4"}),"Full Preview"]}),(0,a.jsxs)(n.z,{onClick:q,variant:"outline",size:"sm",className:"flex items-center gap-1.5 text-teal-700 border-teal-200 hover:bg-teal-50",children:[a.jsx(l.Z,{className:"h-4 w-4"}),"Print Thermal"]}),(0,a.jsxs)(n.z,{onClick:R,size:"sm",className:"flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white",children:[a.jsx(c.Z,{className:"h-4 w-4"}),"Print A4"]})]})]}),a.jsx("div",{className:"bg-slate-100/70 p-4 sm:p-8 rounded-2xl border border-gray-200 flex justify-center items-start min-h-[500px]",children:"thermal"===w?(0,a.jsxs)("div",{className:"relative my-2 animate-in zoom-in-95 duration-150",children:[a.jsx("div",{className:"h-3 bg-gray-200 border-x border-t border-gray-300 rounded-t-sm flex items-center justify-center overflow-hidden",children:a.jsx("div",{className:"w-full border-t border-dashed border-gray-400"})}),a.jsx("div",{className:"bg-white shadow-xl border-x border-gray-300",style:{width:"80mm",minHeight:"120mm"},children:a.jsx(p.A,{sale:t,settings:f})}),a.jsx("div",{className:"h-3 bg-gray-200 border-x border-b border-gray-300 rounded-b-sm flex items-center justify-center overflow-hidden",children:a.jsx("div",{className:"w-full border-t-2 border-dashed border-gray-400"})}),a.jsx("div",{className:"text-center text-[10px] text-gray-400 mt-2 font-mono",children:"80mm Thermal Receipt Simulation"})]}):a.jsx("div",{className:"w-full max-w-3xl bg-white shadow-xl rounded-xl border border-gray-200 overflow-hidden animate-in zoom-in-95 duration-150",children:a.jsx(h.q,{sale:t,settings:f})})}),k&&a.jsx(b.B,{sale:t,settings:f,isOpen:k,initialFormat:w,onClose:()=>P(!1)}),z&&a.jsx(g.a,{isOpen:z,initialSale:t,initialInvoiceNumber:t.invoiceNumber,onClose:()=>S(!1),onReturnSuccess:()=>{fetch(`/api/sales/${e.id}`).then(e=>e.json()).then(e=>{e&&!e.error&&r(e)}).catch(()=>{})}}),(0,a.jsxs)("div",{style:{position:"fixed",left:"-9999px",top:"-9999px",opacity:0,pointerEvents:"none"},children:[a.jsx("div",{ref:Z,children:a.jsx(p.A,{sale:t,settings:f})}),a.jsx("div",{ref:C,style:{width:"800px"},children:a.jsx(h.q,{sale:t,settings:f})})]})]}):(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center py-20 text-center",children:[a.jsx(l.Z,{className:"h-16 w-16 text-gray-400 mb-4"}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-2",children:"Invoice Not Found"}),a.jsx("p",{className:"text-gray-500 mb-6",children:"The requested transaction could not be located."}),a.jsx(u.default,{href:"/sales",children:(0,a.jsxs)(n.z,{variant:"outline",children:[a.jsx(o.Z,{className:"h-4 w-4 mr-2"}),"Back to Sales"]})})]})}},21930:(e,t,r)=>{"use strict";r.d(t,{B:()=>h});var a=r(10326),s=r(17577),i=r(99837),n=r(46420),l=r(62196),o=r(92068),d=r(12714),m=r(95964),c=r(3869),x=r(94019),p=r(51996);function h({sale:e,settings:t,isOpen:r,onClose:h,onNewSale:b,initialFormat:g="thermal"}){let[u,f]=(0,s.useState)(g),[y,j]=(0,s.useState)(!1),v=(0,s.useRef)(null),w=(0,s.useRef)(null),N=(0,o.useReactToPrint)({content:()=>v.current,pageStyle:`
      @page {
        size: 80mm auto;
        margin: 0;
      }
      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          color: #000000 !important;
        }
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .thermal-receipt-container {
          visibility: visible !important;
          display: block !important;
          width: 80mm !important;
          margin: 0 auto !important;
          padding: 4mm 3mm !important;
        }
      }
    `}),k=(0,o.useReactToPrint)({content:()=>w.current,pageStyle:`
      @page {
        size: A4 portrait;
        margin: 10mm 10mm 12mm 10mm;
      }
      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          color: #000000 !important;
        }
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .a4-invoice-container {
          visibility: visible !important;
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          padding: 0 !important;
          margin: 0 !important;
        }
      }
    `});return r&&e?(0,a.jsxs)("div",{className:"fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-xs p-2 sm:p-4 animate-in fade-in duration-200",children:[(0,a.jsxs)("div",{className:"bg-white w-full max-w-4xl h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100",children:[(0,a.jsxs)("div",{className:"px-5 py-3.5 bg-gray-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2.5",children:[a.jsx("div",{className:"p-1.5 rounded-lg bg-teal-500/20 text-teal-400",children:a.jsx(d.Z,{className:"h-5 w-5"})}),(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[a.jsx("h2",{className:"text-base sm:text-lg font-bold",children:"Print Preview"}),a.jsx("span",{className:"font-mono text-xs font-semibold px-2 py-0.5 rounded bg-white/10 text-teal-300",children:e.invoiceNumber})]}),a.jsx("p",{className:"text-xs text-gray-400",children:"Choose format and preview before printing"})]})]}),(0,a.jsxs)("div",{className:"flex items-center bg-gray-800 p-1 rounded-xl border border-gray-700",children:[(0,a.jsxs)("button",{onClick:()=>f("thermal"),type:"button",className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${"thermal"===u?"bg-teal-600 text-white shadow-sm":"text-gray-300 hover:text-white hover:bg-gray-700/50"}`,children:[a.jsx(m.Z,{className:"h-3.5 w-3.5"}),"Thermal (80mm)"]}),(0,a.jsxs)("button",{onClick:()=>f("a4"),type:"button",className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${"a4"===u?"bg-teal-600 text-white shadow-sm":"text-gray-300 hover:text-white hover:bg-gray-700/50"}`,children:[a.jsx(c.Z,{className:"h-3.5 w-3.5"}),"A4 Invoice"]})]}),a.jsx("button",{onClick:h,className:"text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-gray-800 transition-colors self-end sm:self-center",title:"Close Preview",children:a.jsx(x.Z,{className:"h-5 w-5"})})]}),a.jsx("div",{className:"flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-6 flex justify-center items-start",children:"thermal"===u?(0,a.jsxs)("div",{className:"relative my-2 animate-in zoom-in-95 duration-150",children:[a.jsx("div",{className:"h-3 bg-gray-200 border-x border-t border-gray-300 rounded-t-sm flex items-center justify-center overflow-hidden",children:a.jsx("div",{className:"w-full border-t border-dashed border-gray-400"})}),a.jsx("div",{className:"bg-white shadow-xl border-x border-gray-300",style:{width:"80mm",minHeight:"120mm"},children:a.jsx(n.A,{sale:e,settings:t})}),a.jsx("div",{className:"h-3 bg-gray-200 border-x border-b border-gray-300 rounded-b-sm flex items-center justify-center overflow-hidden",children:a.jsx("div",{className:"w-full border-t-2 border-dashed border-gray-400"})}),a.jsx("div",{className:"text-center text-[10px] text-gray-400 mt-2 font-mono",children:"80mm Standard POS Thermal Width"})]}):a.jsx("div",{className:"w-full max-w-3xl my-2 bg-white shadow-xl border border-gray-200 rounded-sm p-2 sm:p-6 animate-in zoom-in-95 duration-150",children:a.jsx(l.q,{sale:e,settings:t})})}),(0,a.jsxs)("div",{className:"px-5 py-3.5 bg-white border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 shrink-0",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2 text-xs text-gray-500",children:[a.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-emerald-500"}),(0,a.jsxs)("span",{children:["Ready to print • Format: ",a.jsx("strong",{children:"thermal"===u?"Thermal 80mm":"Standard A4"})]})]}),(0,a.jsxs)("div",{className:"flex flex-wrap items-center gap-2.5",children:[b&&(0,a.jsxs)(i.z,{variant:"outline",onClick:b,className:"text-xs flex items-center gap-1.5",children:[a.jsx(p.Z,{className:"h-4 w-4"}),"New Sale"]}),(0,a.jsxs)(i.z,{variant:"outline",onClick:N,className:`text-xs flex items-center gap-1.5 ${"thermal"===u?"border-teal-600 text-teal-700 bg-teal-50/50":""}`,children:[a.jsx(m.Z,{className:"h-4 w-4"}),"Print Thermal (80mm)"]}),(0,a.jsxs)(i.z,{onClick:k,className:`text-xs flex items-center gap-1.5 ${"a4"===u?"bg-teal-600 hover:bg-teal-700":""}`,children:[a.jsx(c.Z,{className:"h-4 w-4"}),"Print A4"]}),a.jsx(i.z,{variant:"ghost",onClick:h,className:"text-xs text-gray-500 hover:text-gray-800",children:"Close"})]})]})]}),(0,a.jsxs)("div",{style:{position:"fixed",left:"-9999px",top:"-9999px",opacity:0,pointerEvents:"none"},children:[a.jsx("div",{ref:v,children:a.jsx(n.A,{sale:e,settings:t})}),a.jsx("div",{ref:w,style:{width:"800px"},children:a.jsx(l.q,{sale:e,settings:t})})]})]}):null}},99837:(e,t,r)=>{"use strict";r.d(t,{z:()=>i});var a=r(10326);r(17577);var s=r(51223);function i({variant:e="primary",size:t="md",className:r,children:i,...n}){return a.jsx("button",{className:(0,s.cn)("inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",{primary:"bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500",secondary:"bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500",danger:"bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",success:"bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",outline:"border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500",ghost:"bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300"}[e],{sm:"px-3 py-1.5 text-sm",md:"px-4 py-2 text-base",lg:"px-6 py-3 text-lg"}[t],r),...n,children:i})}},27289:(e,t,r)=>{"use strict";function a(e,t=5e3){return null}function s(e,t){}function i(e){}function n(){}r.d(t,{E6:()=>s,e5:()=>i,gS:()=>n,se:()=>a})},69996:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>a});let a=(0,r(68570).createProxy)(String.raw`D:\personal\pharmacy\src\app\(dashboard)\sales\[id]\page.tsx#default`)}};var t=require("../../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[9276,7070,5800,5356,325,3087,9747,7708,8341,575,5748,8156,118,771,6420,2196,9614],()=>r(44880));module.exports=a})();