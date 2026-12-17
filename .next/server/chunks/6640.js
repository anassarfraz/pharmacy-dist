"use strict";exports.id=6640,exports.ids=[6640],exports.modules={26640:(e,t,i)=>{i.d(t,{ensureServerPrintWorkerStarted:()=>H});var r=i(20629),a=i.n(r),n=i(92048),o=i.n(n),s=i(19801),l=i.n(s),$=i(55315),d=i.n($),g=i(17360),m=i(61282),c=i(21764),h=i(23282),p=i(21824),f=i(63177);let u={showLogo:!1,showStoreName:!0,showTagline:!1,showAddress:!1,showCity:!1,showPhone:!0,showEmail:!1,showTaxNumber:!1,showWebsite:!1,showHeaderTitle:!0,showCustomHeader:!0,showInvoiceNumber:!0,showDateTime:!0,showCashier:!0,showCustomer:!0,showCustomerPhone:!1,showPaymentMethod:!0,showItemDiscount:!0,showSubtotal:!0,showDiscount:!0,showDiscountPercentage:!1,showRoundOff:!1,showPaidAndChange:!0,showBalanceDue:!0,showFooterMessage:!0,showWarrantyInfo:!1,showReturnPolicy:!0,showPromotionalMessage:!1,showHealthyDayLine:!1},w={defaultHeaderTitle:"SALES RECEIPT",invoice:"Invoice:",dateTime:"Date & Time:",cashier:"Cashier:",customer:"Customer:",phone:"Phone:",payMethod:"Pay Method:",item:"ITEM",qtyRate:"QTY x RATE",total:"TOTAL",units:"pcs",itemDisc:"Item Disc:",subtotal:"Subtotal:",discount:"Discount:",originalTotal:"Original Total:",refunds:"Returns / Refund:",netTotal:"NET TOTAL:",adjustedNet:"ADJUSTED NET:",paid:"Amount Paid:",change:"Change Return:",balanceDue:"Balance Due:",fullReturnBanner:"*** FULLY RETURNED / REFUNDED ***",healthyDayNote:"*** HAVE A HEALTHY DAY ***",defaultFooter:"Thank you for your business!",telLabel:"Tel:",emailLabel:"Email:",taxLabel:"Tax / NTN:",webLabel:"Web:"},y={defaultHeaderTitle:"فروخت کی رسید",invoice:"بل نمبر:",dateTime:"تاریخ / وقت:",cashier:"کیشیئر:",customer:"گاہک:",phone:"فون:",payMethod:"ادائیگی:",item:"تفصیلِ دوا",qtyRate:"تعداد \xd7 قیمت",total:"کل رقم",units:"عدد",itemDisc:"رعایت:",subtotal:"مجموعی رقم:",discount:"بل رعایت:",originalTotal:"اصل بل:",refunds:"واپسی / ریفنڈ:",netTotal:"کل قابلِ ادائیگی:",adjustedNet:"بقیہ کل رقم:",paid:"وصول شدہ رقم:",change:"واپس بقایا:",balanceDue:"ادھار / بقایا:",fullReturnBanner:"*** مکمل بل واپس کر دیا گیا ***",healthyDayNote:"*** اللہ آپ کو صحت عطا فرمائے ***",defaultFooter:"آپ کی تشریف آوری کا شکریہ!",telLabel:"فون:",emailLabel:"ای میل:",taxLabel:"این ٹی این:",webLabel:"ویب:"},b={defaultHeaderTitle:"SALES RECEIPT / فروخت کی رسید",invoice:"Invoice / بل نمبر:",dateTime:"Date / تاریخ:",cashier:"Cashier / کیشیئر:",customer:"Customer / گاہک:",phone:"Phone / فون:",payMethod:"Payment / ادائیگی:",item:"ITEM / تفصیل",qtyRate:"QTY \xd7 RATE / تعداد",total:"TOTAL / کل",units:"pcs / عدد",itemDisc:"Disc / رعایت:",subtotal:"Subtotal / مجموعی:",discount:"Discount / رعایت:",originalTotal:"Original / اصل:",refunds:"Refund / واپسی:",netTotal:"NET TOTAL / کل رقم:",adjustedNet:"NET / کل رقم:",paid:"Paid / ادا شدہ:",change:"Change / بقایا:",balanceDue:"Due / ادھار:",fullReturnBanner:"*** FULLY REFUNDED / مکمل واپسی ***",healthyDayNote:"*** HAVE A HEALTHY DAY / صحت مند رہیں ***",defaultFooter:"Thank you! / آپ کی آمد کا شکریہ!",telLabel:"Tel / فون:",emailLabel:"Email:",taxLabel:"Tax / NTN:",webLabel:"Web:"};function x(e,t){let i=String(e||"cash").toLowerCase();if("ur"!==t&&"bilingual"!==t)return i.toUpperCase();let r={cash:"نقد",card:"کارڈ",online:"آن لائن",bank:"بینک",credit:"ادھار / کھاتہ",khata:"کھاتہ",mixed:"مکس"}[i]||i;return"bilingual"===t?`${i.toUpperCase()} / ${r}`:r}function S(e){let t=e||{},i=t.printerSettings||{},r=i.storeBranding||{},a=i.receiptContent||{},n=i.layout||{},o=i.fields||{},s=i.behavior||{},l=t.softwareEngineer||{},$="ur"===n.language||"bilingual"===n.language?n.language:"en",d="58mm"===n.paperWidth?"58mm":"80mm",g="compact"===n.fontSize||"large"===n.fontSize?n.fontSize:"normal",m="left"===n.headerAlign||"right"===n.headerAlign?n.headerAlign:"center",c=!1!==n.boldThermalMode,h="mono"===n.fontFamily?"mono":"sans",p="classic"===n.receiptTheme||"compact-no-rate"===n.receiptTheme||"boxed-border"===n.receiptTheme||"boxed-no-rate"===n.receiptTheme||"boxed-4col"===n.receiptTheme||"modern-minimal"===n.receiptTheme?n.receiptTheme:"classic-4col",f="normal"===n.inkThickness||"bold"===n.inkThickness||"thick"===n.inkThickness||"ultra"===n.inkThickness?n.inkThickness:c?"bold":"normal",x="normal"===n.headerThickness||"bold"===n.headerThickness||"thick"===n.headerThickness||"ultra"===n.headerThickness?n.headerThickness:f,S={...u,...Object.fromEntries(Object.entries(o).filter(([,e])=>"boolean"==typeof e))},P="string"==typeof r.companyName?r.companyName.trim():"",D="string"==typeof t.storeName?t.storeName.trim():"",M="string"==typeof r.tagline?r.tagline.trim():"",T="string"==typeof r.address&&r.address.trim()?r.address.trim():"string"==typeof t.storeAddress&&"123 Medical Street"!==t.storeAddress.trim()?t.storeAddress.trim():"",N="string"==typeof r.city&&r.city.trim()?r.city.trim():"string"==typeof t.storeCity&&"Healthcare City, HC 12345"!==t.storeCity.trim()?t.storeCity.trim():"",R="string"==typeof r.phoneNumber&&r.phoneNumber.trim()?r.phoneNumber.trim():"string"==typeof t.storePhone&&"(555) 123-4567"!==t.storePhone.trim()?t.storePhone.trim():"",A="string"==typeof r.email&&r.email.trim()?r.email.trim():"string"==typeof t.storeEmail&&"support@pharmacare.com"!==t.storeEmail.trim()?t.storeEmail.trim():"",k="string"==typeof r.taxNumber&&r.taxNumber.trim()?r.taxNumber.trim():"string"!=typeof t.taxNumber||["TAX-123456789","TAX-PK-982103"].includes(t.taxNumber.trim())?"":t.taxNumber.trim(),v="string"==typeof r.websiteUrl?r.websiteUrl.trim():"",H="ur"===$?y:"bilingual"===$?b:w,C="string"==typeof a.logoUrl&&a.logoUrl.trim()||"string"==typeof t.logoUrl&&t.logoUrl.trim()||"",W="string"==typeof a.headerText&&a.headerText.trim()?a.headerText.trim():H.defaultHeaderTitle,E="string"==typeof a.customHeaderText?a.customHeaderText.trim():"",F="string"==typeof a.footerMessage&&a.footerMessage.trim()?a.footerMessage.trim():"string"==typeof t.receiptFooter&&t.receiptFooter.trim()?t.receiptFooter.trim():H.defaultFooter,L="string"==typeof a.warrantyInfo?a.warrantyInfo.trim():"",_="string"==typeof a.returnPolicy?a.returnPolicy.trim():"",O="string"==typeof a.promotionalMessage?a.promotionalMessage.trim():"";return{storeName:P&&("PharmaCare"!==P||!D||"PharmaCare"===D)?P:D||P||"My Pharmacy",tagline:M,address:T,city:N,phone:R,email:A,taxNumber:k,websiteUrl:v,logoUrl:C,logoWidth:Math.max(20,Math.min(500,Number(a.logoWidth)||150)),logoHeight:Math.max(20,Math.min(300,Number(a.logoHeight)||48)),headerTitle:W,customHeaderText:E,footerMessage:F,warrantyInfo:L,returnPolicy:_,promotionalMessage:O,developerText:l.footerText||"Software Enquiry Contact: 03117765261",language:$,paperWidth:d,fontSize:g,headerAlign:m,boldThermalMode:c,fontFamily:h,inkThickness:f,headerThickness:x,receiptTheme:p,fields:S,behavior:{autoPrint:s.autoPrint??!0,numberOfCopies:Number(s.numberOfCopies)||1,printPreview:void 0===s.printPreview||!!s.printPreview,showPreviewDialog:!!s.showPreviewDialog,emailReceipt:!!s.emailReceipt,backgroundServerPrint:!1!==s.backgroundServerPrint,targetPrinterName:"string"==typeof s.targetPrinterName?s.targetPrinterName.trim():""},labels:H}}function P(e,t){let i="number"!=typeof e||isNaN(e)?0:e,r=t||"Rs",a=Math.abs(i).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});return i<0?`-${r} ${a}`:`${r} ${a}`}function D(e){return new Date(e).toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function M(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}new Date().toISOString();let T=(0,c.promisify)(m.execFile),N=globalThis;async function R(e,t,i=45e3){let r=d().join(l().tmpdir(),"pharmacare-server-print");await a().mkdir(r,{recursive:!0});let n=d().join(r,`ps_${Date.now()}_${Math.random().toString(36).slice(2,7)}.ps1`);try{return await a().writeFile(n,"\uFEFF"+e,"utf8"),await T("powershell.exe",["-NoProfile","-NonInteractive","-ExecutionPolicy","Bypass","-File",n],{timeout:i,env:{...process.env,...t}})}catch(i){if(i?.killed||i?.signal==="SIGTERM")throw Error("Print spooler timed out — ensure the selected thermal printer is turned on and not set to a Save/PDF dialog printer.");let e=String(i?.stderr||"").trim(),t=String(i?.stdout||"").trim();throw Error((e||t).split(/\r?\n/).map(e=>e.trim()).find(e=>e&&!e.startsWith("At ")&&!e.startsWith("+")&&!e.startsWith("CategoryInfo")&&!e.startsWith("FullyQualifiedErrorId"))||e||t||(i?.code?`Windows print spooler exited with code ${i.code}`:"Windows print spooler command failed"))}finally{await a().unlink(n).catch(()=>{})}}async function A(e){if("win32"!==process.platform)throw Error("Direct server background printing is supported on Windows Server PCs.");let t=function(){if("win32"!==process.platform)return[];let e=[d().join(process.env["ProgramFiles(x86)"]||"C:\\Program Files (x86)","Microsoft","Edge","Application","msedge.exe"),d().join(process.env.ProgramFiles||"C:\\Program Files","Microsoft","Edge","Application","msedge.exe"),d().join(process.env.LocalAppData||"","Microsoft","Edge","Application","msedge.exe"),d().join(process.env.ProgramFiles||"C:\\Program Files","Google","Chrome","Application","chrome.exe"),d().join(process.env["ProgramFiles(x86)"]||"C:\\Program Files (x86)","Google","Chrome","Application","chrome.exe"),d().join(process.env.LocalAppData||"","Google","Chrome","Application","chrome.exe"),d().join(process.env.ProgramFiles||"C:\\Program Files","BraveSoftware","Brave-Browser","Application","brave.exe")].filter(Boolean),t=[];for(let i of e)try{o().existsSync(i)&&!t.includes(i)&&t.push(i)}catch{}return t}(),i=S(e.settings),r="58mm"===i.paperWidth?58:80,n=58===r?219:302,s=Math.max(1,Math.min(5,i.behavior.numberOfCopies||1)),$=i.behavior.targetPrinterName||"",m="ultra"===i.inkThickness?230:"thick"===i.inkThickness?215:"bold"===i.inkThickness?195:165,c=function(e,t){let i=S(t),{fields:r,labels:a,language:n,paperWidth:o,fontSize:s,headerAlign:l,boldThermalMode:$,fontFamily:d,inkThickness:g}=i,m="ur"===n,c=t?.currencySymbol||"Rs",h="compact"===s?{base:"11px",title:"14.5px",meta:"10.5px",item:"11px",net:"13px",footer:"9.5px"}:"large"===s?{base:"13.5px",title:"19px",meta:"12.5px",item:"13px",net:"16px",footer:"11.5px"}:{base:"12px",title:"17px",meta:"11.5px",item:"12px",net:"14.5px",footer:"10.5px"},p="ur"===n||"bilingual"===n?"'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', 'Segoe UI', Tahoma, Arial, sans-serif":"mono"===d?"'Courier New', Courier, monospace":"'Arial', 'Tahoma', 'Segoe UI', sans-serif",f={normal:{base:500,strong:700,stroke:"0px",dash:"1px dashed #000000",solid:"1px solid #000000"},bold:{base:$?700:500,strong:800,stroke:"0px",dash:"1.5px dashed #000000",solid:"2px solid #000000"},thick:{base:800,strong:900,stroke:"0.28px #000000",dash:"2px dashed #000000",solid:"2px solid #000000"},ultra:{base:900,strong:900,stroke:"0.48px #000000",dash:"2px dashed #000000",solid:"2.5px solid #000000"}},u=f[g||"bold"],w=f[i.headerThickness||g||"bold"],y="58mm"===o?219:302,b=i.receiptTheme||"classic-4col",T="compact-no-rate"===b||"boxed-no-rate"===b,N="classic-4col"===b||"boxed-4col"===b,R="boxed-border"===b||"boxed-no-rate"===b||"boxed-4col"===b,A="modern-minimal"===b,k=R||A?u.solid:u.dash,v=R?"border:1px solid #000;":"",H=void 0!==e.paidAmount?Number(e.paidAmount):Number(e.total||0),C=void 0!==e.dueAmount?Number(e.dueAmount):Math.max(0,Number(e.total||0)-H),W=H>Number(e.total||0)?H-Number(e.total||0):0,E=r.showAddress&&i.address||r.showCity&&i.city||r.showPhone&&i.phone||r.showEmail&&i.email||r.showWebsite&&i.websiteUrl||r.showTaxNumber&&i.taxNumber,F=r.showInvoiceNumber||r.showDateTime||r.showCashier||r.showCustomer&&!!e.customerName||r.showCustomerPhone&&!!e.customerPhone||r.showPaymentMethod,L=(e.items||[]).map(e=>{let t=Number(e.price||0),i=Number.isInteger(t)?String(t):t.toFixed(2),n=Number(e.total||e.quantity*t||0),o="",s=N?4:3;e.returnedQuantity>0&&(o+=`<tr><td colspan="${s}" style="font-size:${h.footer};color:#000;font-weight:${u.strong};padding-bottom:2px;">(-${M(e.returnedQuantity)} returned)</td></tr>`),r.showItemDiscount&&e.discount>0&&(o+=`<tr><td colspan="${s}" style="font-size:${h.footer};color:#000;padding-bottom:2px;">* ${M(a.itemDisc)} -${M(P(e.discount,c))} ${e.discountPercent?`(${M(e.discountPercent)}%)`:""}</td></tr>`);let l=N?`<td dir="ltr" style="${v}padding:3px 2px;text-align:center;font-size:${h.meta};font-weight:${u.base};white-space:nowrap;vertical-align:top;">${M(e.quantity)}</td><td dir="ltr" style="${v}padding:3px 2px;text-align:center;font-size:${h.meta};font-weight:${u.base};white-space:nowrap;vertical-align:top;">${M(i)}</td>`:`<td dir="ltr" style="${v}padding:${R?"3px 2px":"3px 2px 2px 2px"};text-align:center;font-size:${h.meta};font-weight:${u.base};white-space:nowrap;vertical-align:top;">${T?M(e.quantity):`${M(e.quantity)}&times;${M(i)}`}</td>`;return`
        <tr>
          <td dir="auto" style="${v}padding:${R?"3px 4px":"3px 4px 2px 0"};font-weight:${u.strong};font-size:${h.item};word-break:break-word;vertical-align:top;">
            ${M(e.medicineName)}
          </td>
          ${l}
          <td dir="ltr" style="${v}padding:${R?"3px 4px":"3px 0 2px 2px"};text-align:${m?"left":"right"};font-size:${h.meta};font-weight:${u.strong};white-space:nowrap;vertical-align:top;">
            ${M(P(n,c))}
          </td>
        </tr>
        ${o}
      `}).join(""),_=r.showFooterMessage||r.showReturnPolicy&&i.returnPolicy||r.showWarrantyInfo&&i.warrantyInfo||r.showPromotionalMessage&&i.promotionalMessage||r.showHealthyDayLine;return`<!DOCTYPE html>
<html dir="${m?"rtl":"ltr"}">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; color: #000000 !important; -webkit-font-smoothing: none !important; }
    html, body {
      margin: 0;
      padding: 0;
      width: ${y}px;
      background: #ffffff;
      color: #000000;
      font-family: ${p};
      font-size: ${h.base};
      font-weight: ${u.base};
      line-height: ${"ur"===n?"1.45":"1.3"};
      text-align: ${m?"right":"left"};
      -webkit-text-stroke: ${u.stroke};
      paint-order: stroke fill;
    }
    .receipt {
      width: ${y}px;
      padding: 0 3px 3px 3px;
    }
    table { width: 100%; border-collapse: collapse; }
  </style>
</head>
<body>
  <div class="receipt">
    <div style="text-align:${l};margin-bottom:5px;-webkit-text-stroke:${w.stroke};">
      ${r.showLogo&&i.logoUrl?`<div style="margin-bottom:4px;"><img src="${M(i.logoUrl)}" style="width:${i.logoWidth||150}px;height:${i.logoHeight||48}px;max-width:100%;object-fit:contain;" /></div>`:""}
      ${r.showStoreName?`<div dir="auto" style="font-size:${h.title};font-weight:${w.strong};text-transform:${m?"none":"uppercase"};letter-spacing:${m?"0":"0.4px"};${A?"background:#000;color:#fff;padding:4px 6px;margin-bottom:3px;":""}">${M(i.storeName)}</div>`:""}
      ${r.showTagline&&i.tagline?`<div dir="auto" style="font-size:${h.footer};font-weight:${w.base};font-style:${m?"normal":"italic"};margin-bottom:2px;">${M(i.tagline)}</div>`:""}
      ${r.showCustomHeader&&i.customHeaderText?`<div dir="auto" style="font-size:${h.meta};font-weight:${w.base};white-space:pre-line;margin-top:3px;line-height:1.45;">${M(i.customHeaderText)}</div>`:""}
      ${E?`
        <div style="font-size:${h.footer};font-weight:${w.base};line-height:1.35;margin-top:3px;">
          ${r.showAddress&&i.address?`<div dir="auto">${M(i.address)}</div>`:""}
          ${r.showCity&&i.city?`<div dir="auto">${M(i.city)}</div>`:""}
          ${r.showPhone&&i.phone?`<div dir="auto">${M(a.telLabel)} ${M(i.phone)}</div>`:""}
          ${r.showEmail&&i.email?`<div>${M(a.emailLabel)} ${M(i.email)}</div>`:""}
          ${r.showWebsite&&i.websiteUrl?`<div>${M(a.webLabel)} ${M(i.websiteUrl)}</div>`:""}
          ${r.showTaxNumber&&i.taxNumber?`<div>${M(a.taxLabel)} ${M(i.taxNumber)}</div>`:""}
        </div>`:""}
      ${r.showHeaderTitle&&i.headerTitle?`<div dir="auto" style="display:inline-block;margin-top:5px;padding:2px 8px;border:${u.solid};font-size:${h.meta};font-weight:${w.strong};">${M(i.headerTitle)}</div>`:""}
    </div>

    <div style="border-bottom:${u.dash};margin:5px 0;"></div>

    ${"full"===e.returnStatus?`<div style="border:2px dashed #000;text-align:center;font-weight:${u.strong};font-size:${h.meta};padding:3px;margin:4px 0;">${M(a.fullReturnBanner)}</div>`:""}

    ${F?`
      <div style="font-size:${h.meta};">
        <table>
          <tbody>
            ${r.showInvoiceNumber?`<tr><td style="padding:1px 0;width:40%;">${M(a.invoice)}</td><td dir="ltr" style="text-align:${m?"left":"right"};font-weight:${u.strong};padding:1px 0;">${M(e.invoiceNumber)}</td></tr>`:""}
            ${r.showDateTime?`<tr><td style="padding:1px 0;">${M(a.dateTime)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:1px 0;">${M(D(e.createdAt))}</td></tr>`:""}
            ${r.showCashier?`<tr><td style="padding:1px 0;">${M(a.cashier)}</td><td dir="auto" style="text-align:${m?"left":"right"};padding:1px 0;">${M(e.soldByName||"Staff")}</td></tr>`:""}
            ${r.showCustomer&&e.customerName?`<tr><td style="padding:1px 0;">${M(a.customer)}</td><td dir="auto" style="text-align:${m?"left":"right"};font-weight:${u.strong};padding:1px 0;">${M(e.customerName)}</td></tr>`:""}
            ${r.showCustomerPhone&&e.customerPhone?`<tr><td style="padding:1px 0;">${M(a.phone)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:1px 0;">${M(e.customerPhone)}</td></tr>`:""}
            ${r.showPaymentMethod?`<tr><td style="padding:1px 0;">${M(a.payMethod)}</td><td style="text-align:${m?"left":"right"};font-weight:${u.strong};padding:1px 0;">${M(x(e.paymentMethod,n))}</td></tr>`:""}
          </tbody>
        </table>
      </div>
      <div style="border-bottom:${u.dash};margin:5px 0;"></div>
    `:""}

    <table style="table-layout:fixed;${v}">
      <thead>
        <tr style="font-size:${h.meta};font-weight:${u.strong};border-bottom:${u.solid};${R?"background:#f3f4f6;":""}">
          <th style="${v}width:${N?"58mm"===o?"40%":"44%":T?"58mm"===o?"56%":"58%":"58mm"===o?"44%":"47%"};text-align:${m?"right":"left"};padding:${R?"3px 4px":"0 0 3px 0"};">${M(a.item)}</th>
          ${N?`<th style="${v}width:${"58mm"===o?"16%":"14%"};text-align:center;padding:3px 2px;white-space:nowrap;">${m?"تعداد":"QTY"}</th><th style="${v}width:${"58mm"===o?"19%":"18%"};text-align:center;padding:3px 2px;white-space:nowrap;">${m?"ریٹ":"RATE"}</th>`:`<th style="${v}width:${T?"58mm"===o?"18%":"17%":"58mm"===o?"30%":"28%"};text-align:center;padding:${R?"3px 2px":"0 0 3px 0"};white-space:nowrap;">${T?m?"تعداد":"QTY":M(a.qtyRate)}</th>`}
          <th style="${v}width:${N?"58mm"===o?"25%":"24%":"58mm"===o?"26%":"25%"};text-align:${m?"left":"right"};padding:${R?"3px 4px":"0 0 3px 0"};white-space:nowrap;">${M(a.total)}</th>
        </tr>
      </thead>
      <tbody>${L}</tbody>
    </table>

    <div style="border-bottom:${k};margin:5px 0;"></div>

    <div style="font-size:${h.meta};">
      <table>
        <tbody>
          ${r.showSubtotal?`<tr><td style="padding:2px 0;">${M(a.subtotal)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${M(P(e.subtotal,c))}</td></tr>`:""}
          ${r.showDiscount&&e.discount>0?`<tr><td style="padding:2px 0;">${M(r.showDiscountPercentage&&e.discountPercent?`${a.discount.replace(":","")} (${e.discountPercent}%):`:a.discount)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">-${M(P(e.discount,c))}</td></tr>`:""}
          ${r.showRoundOff&&0!==Number(e.roundOff)&&!Number.isNaN(Number(e.roundOff))?`<tr><td style="padding:2px 0;">Round Off / Adj:</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${M(Number(e.roundOff)>0?`+${P(Number(e.roundOff),c)}`:P(Number(e.roundOff),c))}</td></tr>`:""}
          ${e.returnedAmount>0?`
            <tr><td style="padding:2px 0;">${M(a.originalTotal)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${M(P(e.total,c))}</td></tr>
            <tr style="font-weight:${u.strong};"><td style="padding:2px 0;">${M(a.refunds)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">-${M(P(e.returnedAmount,c))}</td></tr>
          `:""}
          <tr style="border-top:${u.solid};${A?"background:#000;color:#fff;":""}">
            <td style="padding:${A?"4px 5px":"4px 0"};font-size:${h.net};font-weight:${u.strong};">${M(e.returnedAmount>0?a.adjustedNet:a.netTotal)}</td>
            <td dir="ltr" style="text-align:${m?"left":"right"};padding:${A?"4px 5px":"4px 0"};font-size:${h.net};font-weight:${u.strong};">${M(P(void 0!==e.netTotal?e.netTotal:e.total-(e.returnedAmount||0),c))}</td>
          </tr>
          ${r.showPaidAndChange?`
            <tr><td style="padding:2px 0;">${M(a.paid)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${M(P(H,c))}</td></tr>
            ${W>0?`<tr><td style="padding:2px 0;font-weight:${u.strong};">${M(a.change)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;font-weight:${u.strong};">${M(P(W,c))}</td></tr>`:""}
          `:""}
          ${r.showBalanceDue&&C>0?`<tr style="font-weight:${u.strong};"><td style="padding:2px 0;">${M(a.balanceDue)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${M(P(C,c))}</td></tr>`:""}
        </tbody>
      </table>
    </div>

    ${_?`
      <div style="border-bottom:${u.dash};margin:5px 0;"></div>
      <div style="text-align:${l};font-size:${h.footer};line-height:1.4;">
        ${r.showFooterMessage&&i.footerMessage?`<div dir="auto" style="font-weight:${u.strong};font-size:${h.meta};margin-bottom:2px;white-space:pre-line;">${M(i.footerMessage)}</div>`:""}
        ${r.showWarrantyInfo&&i.warrantyInfo?`<div dir="auto" style="margin:2px 0;white-space:pre-line;">${M(i.warrantyInfo)}</div>`:""}
        ${r.showReturnPolicy&&i.returnPolicy?`<div dir="auto" style="margin:3px 0;white-space:pre-line;">* ${M(i.returnPolicy)}</div>`:""}
        ${r.showPromotionalMessage&&i.promotionalMessage?`<div dir="auto" style="margin:3px 0;white-space:pre-line;">${M(i.promotionalMessage)}</div>`:""}
        ${r.showHealthyDayLine?`<div style="margin-top:4px;">${M(a.healthyDayNote)}</div>`:""}
      </div>
    `:""}

    <div style="border-top:${u.dash};margin-top:6px;padding-top:4px;text-align:center;font-size:${"58mm"===o?"8.5px":"9.5px"};font-weight:${u.base};white-space:nowrap;overflow:hidden;letter-spacing:-0.1px;">
      ${M(i.developerText)}
    </div>
  </div>
</body>
</html>`}(e.sale,e.settings),h=d().join(l().tmpdir(),"pharmacare-server-print");await a().mkdir(h,{recursive:!0});let p=`${e.jobId||Date.now()}_${Math.random().toString(36).slice(2,7)}`,f=d().join(h,`receipt_${p}.html`),u=d().join(h,`receipt_${p}.png`),w=[];try{await a().writeFile(f,c,"utf8");let i=(0,g.pathToFileURL)(f).href,l=!1,y="",b=d().join(h,"browser-profile");for(let e of(await a().mkdir(b,{recursive:!0}),["SingletonLock","SingletonSocket","SingletonCookie"]))await a().unlink(d().join(b,e)).catch(()=>{});let x=[];for(let e of(N.__pharmacareWorkingBrowser&&x.push(N.__pharmacareWorkingBrowser),t))for(let t of["--headless=new","--headless"])(N.__pharmacareWorkingBrowser?.exe!==e||N.__pharmacareWorkingBrowser?.flag!==t)&&x.push({exe:e,flag:t});for(let{exe:e,flag:t}of x){if(l)break;try{if(await T(e,[t,"--disable-gpu","--no-sandbox","--hide-scrollbars","--no-first-run","--disable-default-apps","--disable-extensions","--disable-background-networking","--disable-sync","--mute-audio","--virtual-time-budget=800",`--user-data-dir=${b}`,"--force-device-scale-factor=2",`--window-size=${n},2200`,`--screenshot=${u}`,i],{timeout:1e4}),o().existsSync(u)&&o().statSync(u).size>200){l=!0,N.__pharmacareWorkingBrowser={exe:e,flag:t};break}y=`${d().basename(e)} (${t}) exited without creating PNG`}catch(e){y=e?.stderr||e?.message||"Headless browser execution failed"}}if(!l&&t.length>0){let e=d().join(h,`profile_${p}_retry`);w.push(e),await a().mkdir(e,{recursive:!0});try{await T(t[0],["--headless=new","--disable-gpu","--no-sandbox","--hide-scrollbars","--no-first-run","--virtual-time-budget=800",`--user-data-dir=${e}`,"--force-device-scale-factor=2",`--window-size=${n},2200`,`--screenshot=${u}`,i],{timeout:12e3}),o().existsSync(u)&&o().statSync(u).size>200&&(l=!0)}catch{}}if(l||(console.warn(`[ServerPrinter] Headless render unavailable (${y||"no browser found"}). Using native .NET GDI+ thermal renderer.`),await k(e.sale,e.settings,u)),!o().existsSync(u))throw Error(`Failed to render receipt image (${y||"unknown error"}).`);let S=`
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$pngPath = $env:PHARMACARE_PNG
$printerName = $env:PHARMACARE_PRINTER
$paperWidthHundredths = [int]$env:PHARMACARE_WIDTH_HI
$copies = [int]$env:PHARMACARE_COPIES
$threshold = [int]$env:PHARMACARE_THRESHOLD
$dllPath = $env:PHARMACARE_RASTER_DLL

try {
  if ($dllPath -and (Test-Path $dllPath)) {
    Add-Type -Path $dllPath
  } else {
    $csCode = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class PharmaCareRaster {
  public static Bitmap CropAndThreshold(string pngPath, int threshold) {
    using (var src = new Bitmap(pngPath)) {
      int w = src.Width;
      int h = src.Height;
      var rect = new Rectangle(0, 0, w, h);
      var data = src.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
      int stride = Math.Abs(data.Stride);
      int byteCount = stride * h;
      byte[] pixels = new byte[byteCount];
      Marshal.Copy(data.Scan0, pixels, 0, byteCount);

      int firstY = -1;
      int lastY = 0;
      for (int y = 0; y < h; y++) {
        int rowOffset = y * stride;
        bool rowHasInk = false;
        for (int x = 0; x < w; x++) {
          int i = rowOffset + (x * 4);
          byte b = pixels[i];
          byte g = pixels[i + 1];
          byte r = pixels[i + 2];
          byte a = pixels[i + 3];
          if (a > 10 && (r < 248 || g < 248 || b < 248)) {
            rowHasInk = true;
            if (r < threshold || g < threshold || b < threshold) {
              pixels[i] = 0; pixels[i + 1] = 0; pixels[i + 2] = 0; pixels[i + 3] = 255;
            } else {
              pixels[i] = 255; pixels[i + 1] = 255; pixels[i + 2] = 255; pixels[i + 3] = 255;
            }
          } else {
            pixels[i] = 255; pixels[i + 1] = 255; pixels[i + 2] = 255; pixels[i + 3] = 255;
          }
        }
        if (rowHasInk) {
          if (firstY == -1) firstY = y;
          lastY = y;
        }
      }
      Marshal.Copy(pixels, 0, data.Scan0, byteCount);
      src.UnlockBits(data);

      if (firstY == -1) { firstY = 0; lastY = Math.Min(h - 1, 120); }
      int cropTop = Math.Max(0, firstY - 2);
      int cropHeight = Math.Min(h - cropTop, Math.Max(40, (lastY - cropTop) + 14));
      return src.Clone(new Rectangle(0, cropTop, w, cropHeight), PixelFormat.Format32bppArgb);
    }
  }
}
"@
    if ($dllPath) {
      try {
        Add-Type -ReferencedAssemblies System.Drawing -OutputAssembly $dllPath -TypeDefinition $csCode
      } catch {
        # Fallback if another process wrote it concurrently
      }
      if (Test-Path $dllPath) {
        Add-Type -Path $dllPath
      } else {
        Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition $csCode
      }
    } else {
      Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition $csCode
    }
  }

  $cropped = [PharmaCareRaster]::CropAndThreshold($pngPath, $threshold)
  try {
    $w = $cropped.Width
    $cropHeight = $cropped.Height
    $doc = New-Object System.Drawing.Printing.PrintDocument
    $doc.PrintController = New-Object System.Drawing.Printing.StandardPrintController
    if ($printerName) {
      $doc.PrinterSettings.PrinterName = $printerName
    }
    if (-not $doc.PrinterSettings.IsValid) {
      throw "Printer '$($doc.PrinterSettings.PrinterName)' is not valid or not installed."
    }
    $resolvedName = [string]$doc.PrinterSettings.PrinterName
    if ($resolvedName -match '^(Microsoft Print to PDF|Microsoft XPS Document Writer|Fax)$') {
      throw "Selected printer '$resolvedName' requires a Save File popup. Please select your physical Thermal Printer in Settings -> Printer & Receipt (or set it as Windows Default Printer)."
    }

    $wantCopies = [Math]::Max(1, [Math]::Min(5, $copies))
    $maxCopies = [Math]::Max(1, [int]$doc.PrinterSettings.MaximumCopies)
    $loopCopies = 1
    if ($wantCopies -le $maxCopies) {
      $doc.PrinterSettings.Copies = $wantCopies
    } else {
      $doc.PrinterSettings.Copies = 1
      $loopCopies = $wantCopies
    }

    $paperHeightHundredths = [Math]::Max(60, [int][Math]::Ceiling(($cropHeight / [double]$w) * $paperWidthHundredths) + 8)
    $paperSize = New-Object System.Drawing.Printing.PaperSize('PharmaCareThermal', $paperWidthHundredths, $paperHeightHundredths)
    try {
      $doc.DefaultPageSettings.PaperSize = $paperSize
    } catch {}
    $doc.DefaultPageSettings.Margins = New-Object System.Drawing.Printing.Margins(0, 0, 0, 0)
    $doc.OriginAtMargins = $false

    $doc.add_PrintPage({
      param($sender, $e)
      $e.Graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $e.Graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
      $availW = [double]$e.PageSettings.PrintableArea.Width
      $startX = [int][Math]::Max(0, [Math]::Floor($e.PageSettings.PrintableArea.X))
      if ($availW -gt 80 -and $availW -le 420) {
        $targetW = [int][Math]::Floor($availW)
      } else {
        $targetW = $paperWidthHundredths
        $startX = 0
      }
      $targetH = [int][Math]::Round(($cropHeight / [double]$w) * $targetW)
      $e.Graphics.DrawImage($cropped, $startX, 0, $targetW, $targetH)
      $e.HasMorePages = $false
    })

    for ($c = 0; $c -lt $loopCopies; $c++) {
      $doc.Print()
    }
    $doc.Dispose()
  } finally {
    $cropped.Dispose()
  }
} catch {
  [Console]::Error.WriteLine($_.Exception.GetBaseException().Message)
  exit 1
}
`;await R(S,{PHARMACARE_PNG:u,PHARMACARE_PRINTER:$,PHARMACARE_WIDTH_HI:String(58===r?228:315),PHARMACARE_COPIES:String(s),PHARMACARE_THRESHOLD:String(m),PHARMACARE_RASTER_DLL:d().join(h,"PharmaCareRaster_v1.dll")})}finally{for(let e of(await a().unlink(f).catch(()=>{}),await a().unlink(u).catch(()=>{}),w))await a().rm(e,{recursive:!0,force:!0}).catch(()=>{})}}async function k(e,t,i){let r=S(t),a=t?.currencySymbol||"Rs",n="58mm"===r.paperWidth?58:80,o="ur"===r.language,s=Array.isArray(e?.items)?e.items.map(e=>{let t=Number(e.quantity||0),i=Number(e.price||0),r=Number.isInteger(i)?String(i):i.toFixed(2),n=Number(e.total||t*i||0);return{name:String(e.medicineName||"Item"),qtyRate:`${t}x${r}`,total:P(n,a)}}):[],l=e?.paidAmount!==void 0?Number(e.paidAmount):Number(e?.total||0),$=e?.dueAmount!==void 0?Number(e.dueAmount):Math.max(0,Number(e?.total||0)-l),d=l>Number(e?.total||0)?l-Number(e?.total||0):0,g=e?.netTotal!==void 0?Number(e.netTotal):Number(e?.total||0)-Number(e?.returnedAmount||0),m="compact"===r.fontSize?{title:29,bold:23,reg:22,small:20,net:26}:"large"===r.fontSize?{title:38,bold:26,reg:26,small:24,net:32}:{title:34,bold:24,reg:24,small:22,net:29},c=[];r.fields.showAddress&&r.address&&c.push(r.address),r.fields.showCity&&r.city&&c.push(r.city),r.fields.showPhone&&r.phone&&c.push(`${r.labels.telLabel} \u200E${r.phone}`),r.fields.showEmail&&r.email&&c.push(`${r.labels.emailLabel} ${r.email}`),r.fields.showWebsite&&r.websiteUrl&&c.push(`${r.labels.webLabel} ${r.websiteUrl}`),r.fields.showTaxNumber&&r.taxNumber&&c.push(`${r.labels.taxLabel} ${r.taxNumber}`);let h={imgWidth:58===n?438:604,isRtl:o,headerAlign:r.headerAlign||"center",fontStyle:"mono"===r.fontFamily?"Courier New":"Tahoma",inkThickness:r.inkThickness||"bold",scalePx:m,storeName:r.fields.showStoreName?r.storeName:"",tagline:r.fields.showTagline?r.tagline:"",contactLines:c,headerTitle:r.fields.showHeaderTitle?r.headerTitle:"",customHeaderText:r.fields.showCustomHeader?r.customHeaderText:"",meta:[r.fields.showInvoiceNumber?[r.labels.invoice,String(e?.invoiceNumber||"")]:null,r.fields.showDateTime?[r.labels.dateTime,D(e?.createdAt||new Date)]:null,r.fields.showCashier?[r.labels.cashier,String(e?.soldByName||"Staff")]:null,r.fields.showCustomer&&e?.customerName?[r.labels.customer,String(e.customerName)]:null,r.fields.showCustomerPhone&&e?.customerPhone?[r.labels.phone,String(e.customerPhone)]:null,r.fields.showPaymentMethod?[r.labels.payMethod,x(e?.paymentMethod,r.language)]:null].filter(Boolean),colHeaders:[r.labels.item,r.labels.qtyRate,r.labels.total],items:s,totals:[r.fields.showSubtotal?[r.labels.subtotal,P(e?.subtotal||0,a),!1]:null,r.fields.showDiscount&&Number(e?.discount||0)>0?[r.labels.discount,`-${P(e.discount,a)}`,!1]:null,r.fields.showRoundOff&&0!==Number(e?.roundOff||0)?["Round Off / Adj:",Number(e.roundOff)>0?`+${P(Number(e.roundOff),a)}`:P(Number(e.roundOff),a),!1]:null,[e?.returnedAmount>0?r.labels.adjustedNet:r.labels.netTotal,P(g,a),!0],r.fields.showPaidAndChange?[r.labels.paid,P(l,a),!1]:null,r.fields.showPaidAndChange&&d>0?[r.labels.change,P(d,a),!1]:null,r.fields.showBalanceDue&&$>0?[r.labels.balanceDue,P($,a),!1]:null].filter(Boolean),footerMessage:r.fields.showFooterMessage?r.footerMessage:"",warrantyInfo:r.fields.showWarrantyInfo?r.warrantyInfo:"",returnPolicy:r.fields.showReturnPolicy?r.returnPolicy:"",promotionalMessage:r.fields.showPromotionalMessage?r.promotionalMessage:"",healthyDayLine:r.fields.showHealthyDayLine?r.labels.healthyDayNote:"",developerText:r.developerText||"Software Enquiry Contact: 03117765261"},p=`
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$cfg = $env:PHARMACARE_RECEIPT_JSON | ConvertFrom-Json
$outPath = $env:PHARMACARE_NATIVE_PNG
$w = [int]$cfg.imgWidth
$bmp = New-Object System.Drawing.Bitmap($w, 3400)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::White)
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::SingleBitPerPixelGridFit
$black = [System.Drawing.Brushes]::Black
$pen = New-Object System.Drawing.Pen([System.Drawing.Color]::Black, 3)
$dashPen = New-Object System.Drawing.Pen([System.Drawing.Color]::Black, 2)
$dashPen.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash

$fontName = if ($cfg.fontStyle) { $cfg.fontStyle } else { 'Tahoma' }
$fWeight = if ($cfg.inkThickness -eq 'normal') { [System.Drawing.FontStyle]::Regular } else { [System.Drawing.FontStyle]::Bold }
$pxUnit = [System.Drawing.GraphicsUnit]::Pixel
$fTitle = New-Object System.Drawing.Font($fontName, [float]$cfg.scalePx.title, [System.Drawing.FontStyle]::Bold, $pxUnit)
$fNet   = New-Object System.Drawing.Font($fontName, [float]$cfg.scalePx.net, [System.Drawing.FontStyle]::Bold, $pxUnit)
$fBold  = New-Object System.Drawing.Font($fontName, [float]$cfg.scalePx.bold, [System.Drawing.FontStyle]::Bold, $pxUnit)
$fReg   = New-Object System.Drawing.Font($fontName, [float]$cfg.scalePx.reg, $fWeight, $pxUnit)
$fSmall = New-Object System.Drawing.Font($fontName, [float]$cfg.scalePx.small, $fWeight, $pxUnit)

$sfHeader = New-Object System.Drawing.StringFormat
$sfHeader.Alignment = switch ($cfg.headerAlign) {
  'left'  { [System.Drawing.StringAlignment]::Near }
  'right' { [System.Drawing.StringAlignment]::Far }
  default { [System.Drawing.StringAlignment]::Center }
}
$sfCenter = New-Object System.Drawing.StringFormat
$sfCenter.Alignment = [System.Drawing.StringAlignment]::Center
$sfLeft = New-Object System.Drawing.StringFormat
$sfLeft.Alignment = [System.Drawing.StringAlignment]::Near
$sfRight = New-Object System.Drawing.StringFormat
$sfRight.Alignment = [System.Drawing.StringAlignment]::Far
$sfRtlRight = New-Object System.Drawing.StringFormat
$sfRtlRight.Alignment = [System.Drawing.StringAlignment]::Near
$sfRtlRight.FormatFlags = [System.Drawing.StringFormatFlags]::DirectionRightToLeft
if ($cfg.isRtl) {
  $sfHeader = New-Object System.Drawing.StringFormat
  $sfHeader.FormatFlags = [System.Drawing.StringFormatFlags]::DirectionRightToLeft
  $sfHeader.Alignment = switch ($cfg.headerAlign) {
    'left'  { [System.Drawing.StringAlignment]::Far }
    'right' { [System.Drawing.StringAlignment]::Near }
    default { [System.Drawing.StringAlignment]::Center }
  }
}

function MakeRect([double]$rx, [double]$ry, [double]$rw, [double]$rh) {
  return New-Object System.Drawing.RectangleF -ArgumentList @([float]$rx, [float]$ry, [float]$rw, [float]$rh)
}

$y = 6
$margin = 6
$usableW = $w - ($margin * 2)

if ($cfg.storeName) {
  $sz = $g.MeasureString($cfg.storeName, $fTitle, $usableW)
  $g.DrawString($cfg.storeName, $fTitle, $black, (MakeRect $margin $y $usableW ($sz.Height + 6)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
if ($cfg.tagline) {
  $sz = $g.MeasureString($cfg.tagline, $fSmall, $usableW)
  $g.DrawString($cfg.tagline, $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 4)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 4
}
if ($cfg.customHeaderText) {
  $sz = $g.MeasureString($cfg.customHeaderText, $fSmall, $usableW)
  $g.DrawString($cfg.customHeaderText, $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 4)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
foreach ($cLine in @($cfg.contactLines)) {
  if ($cLine) {
    $sz = $g.MeasureString($cLine, $fSmall, $usableW)
    $g.DrawString($cLine, $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 4)), $sfHeader)
    $y += [int][Math]::Ceiling($sz.Height) + 3
  }
}
if ($cfg.headerTitle) {
  $y += 6
  $sz = $g.MeasureString($cfg.headerTitle, $fBold, $usableW)
  $g.DrawString($cfg.headerTitle, $fBold, $black, (MakeRect $margin $y $usableW ($sz.Height + 8)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 10
}
$g.DrawLine($dashPen, $margin, $y, $w - $margin, $y)
$y += 10

foreach ($row in @($cfg.meta)) {
  $rowH = [int]$cfg.scalePx.small + 10
  if ($cfg.isRtl) {
    $g.DrawString($row[1], $fSmall, $black, (MakeRect $margin $y ($usableW * 0.56) $rowH), $sfLeft)
    $g.DrawString($row[0], $fSmall, $black, (MakeRect ($margin + ($usableW * 0.56)) $y ($usableW * 0.44) $rowH), $sfRtlRight)
  } else {
    $g.DrawString($row[0], $fSmall, $black, (MakeRect $margin $y ($usableW * 0.44) $rowH), $sfLeft)
    $g.DrawString($row[1], $fSmall, $black, (MakeRect ($margin + ($usableW * 0.44)) $y ($usableW * 0.56) $rowH), $sfRight)
  }
  $y += $rowH
}
$g.DrawLine($dashPen, $margin, $y, $w - $margin, $y)
$y += 10

$c1 = $usableW * 0.47
$c2 = $usableW * 0.28
$c3 = $usableW * 0.25
$hdrH = [int]$cfg.scalePx.small + 10
if ($cfg.isRtl) {
  $g.DrawString($cfg.colHeaders[2], $fBold, $black, (MakeRect $margin $y $c3 $hdrH), $sfLeft)
  $g.DrawString($cfg.colHeaders[1], $fBold, $black, (MakeRect ($margin + $c3) $y $c2 $hdrH), $sfCenter)
  $g.DrawString($cfg.colHeaders[0], $fBold, $black, (MakeRect ($margin + $c3 + $c2) $y $c1 $hdrH), $sfRtlRight)
} else {
  $g.DrawString($cfg.colHeaders[0], $fBold, $black, (MakeRect $margin $y $c1 $hdrH), $sfLeft)
  $g.DrawString($cfg.colHeaders[1], $fBold, $black, (MakeRect ($margin + $c1) $y $c2 $hdrH), $sfCenter)
  $g.DrawString($cfg.colHeaders[2], $fBold, $black, (MakeRect ($margin + $c1 + $c2) $y $c3 $hdrH), $sfRight)
}
$y += $hdrH
$g.DrawLine($pen, $margin, $y, $w - $margin, $y)
$y += 8

foreach ($item in @($cfg.items)) {
  $sz = $g.MeasureString($item.name, $fReg, [int]$c1)
  $rh = [Math]::Max([int]$cfg.scalePx.reg + 10, [int][Math]::Ceiling($sz.Height) + 6)
  if ($cfg.isRtl) {
    $g.DrawString($item.total, $fBold, $black, (MakeRect $margin $y $c3 $rh), $sfLeft)
    $g.DrawString($item.qtyRate, $fSmall, $black, (MakeRect ($margin + $c3) $y $c2 $rh), $sfCenter)
    $g.DrawString($item.name, $fReg, $black, (MakeRect ($margin + $c3 + $c2) $y $c1 $rh), $sfRtlRight)
  } else {
    $g.DrawString($item.name, $fReg, $black, (MakeRect $margin $y $c1 $rh), $sfLeft)
    $g.DrawString($item.qtyRate, $fSmall, $black, (MakeRect ($margin + $c1) $y $c2 $rh), $sfCenter)
    $g.DrawString($item.total, $fBold, $black, (MakeRect ($margin + $c1 + $c2) $y $c3 $rh), $sfRight)
  }
  $y += $rh + 4
}
$g.DrawLine($dashPen, $margin, $y, $w - $margin, $y)
$y += 10

foreach ($t in @($cfg.totals)) {
  $fnt = if ($t[2]) { $fNet } else { $fSmall }
  $th = if ($t[2]) { [int]$cfg.scalePx.net + 14 } else { [int]$cfg.scalePx.small + 10 }
  if ($t[2]) {
    $g.DrawLine($pen, $margin, $y, $w - $margin, $y)
    $y += 8
  }
  if ($cfg.isRtl) {
    $g.DrawString($t[1], $fnt, $black, (MakeRect $margin $y ($usableW * 0.44) $th), $sfLeft)
    $g.DrawString($t[0], $fnt, $black, (MakeRect ($margin + ($usableW * 0.44)) $y ($usableW * 0.56) $th), $sfRtlRight)
  } else {
    $g.DrawString($t[0], $fnt, $black, (MakeRect $margin $y ($usableW * 0.56) $th), $sfLeft)
    $g.DrawString($t[1], $fnt, $black, (MakeRect ($margin + ($usableW * 0.56)) $y ($usableW * 0.44) $th), $sfRight)
  }
  $y += $th
}
$g.DrawLine($dashPen, $margin, $y, $w - $margin, $y)
$y += 10

if ($cfg.footerMessage) {
  $sz = $g.MeasureString($cfg.footerMessage, $fBold, $usableW)
  $g.DrawString($cfg.footerMessage, $fBold, $black, (MakeRect $margin $y $usableW ($sz.Height + 6)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
if ($cfg.warrantyInfo) {
  $sz = $g.MeasureString($cfg.warrantyInfo, $fSmall, $usableW)
  $g.DrawString($cfg.warrantyInfo, $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 6)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
if ($cfg.returnPolicy) {
  $sz = $g.MeasureString("* $($cfg.returnPolicy)", $fSmall, $usableW)
  $g.DrawString("* $($cfg.returnPolicy)", $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 6)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
if ($cfg.promotionalMessage) {
  $sz = $g.MeasureString($cfg.promotionalMessage, $fSmall, $usableW)
  $g.DrawString($cfg.promotionalMessage, $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 6)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
if ($cfg.healthyDayLine) {
  $sz = $g.MeasureString($cfg.healthyDayLine, $fSmall, $usableW)
  $g.DrawString($cfg.healthyDayLine, $fSmall, $black, (MakeRect $margin $y $usableW ($sz.Height + 6)), $sfHeader)
  $y += [int][Math]::Ceiling($sz.Height) + 6
}
$g.DrawLine($dashPen, $margin, $y, $w - $margin, $y)
$y += 8
$g.DrawString($cfg.developerText, $fSmall, $black, (MakeRect $margin $y $usableW 30), $sfCenter)
$y += 34

$g.Dispose()
$finalRect = New-Object System.Drawing.Rectangle(0, 0, $w, [Math]::Min(3400, [Math]::Max(120, $y)))
$croppedBmp = $bmp.Clone($finalRect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bmp.Dispose()
$croppedBmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$croppedBmp.Dispose()
`;await R(p,{PHARMACARE_RECEIPT_JSON:JSON.stringify(h),PHARMACARE_NATIVE_PNG:i},2e4)}async function v(){if("win32"===process.platform&&"true"!==process.env.DEMO_MODE){if(N.__pharmacarePrintWorkerRunning){N.__pharmacarePrintPendingKick=!0;return}N.__pharmacarePrintWorkerRunning=!0;try{await (0,h.Z)();let e=new Date(Date.now()-12e4);await p.Z.updateMany({status:"printing",updatedAt:{$lt:e}},{$set:{status:"pending"}});let t=await f.Z.find({"printerSettings.behavior.backgroundServerPrint":!1}).distinct("store"),i=new Map;for(let e=0;e<100;e++){let e={status:"pending"};t.length>0&&(e.store={$nin:t});let r=await p.Z.findOne(e).sort({createdAt:1}).lean();if(!r)break;let a=String(r.store),n=i.get(a);n||(n=await f.Z.findOne({store:a}).lean(),i.set(a,n||{}));let o=await p.Z.findOneAndUpdate({_id:r._id,status:"pending"},{$set:{status:"printing"}},{new:!0});if(o)try{await A({sale:o.saleData,settings:n,jobId:String(o._id)}),await p.Z.updateOne({_id:o._id},{$set:{status:"completed",printedAt:new Date,errorMessage:""}})}catch(e){await p.Z.updateOne({_id:o._id},{$set:{status:"failed",errorMessage:e?.message||"Server background print failed"}})}}}catch(e){console.error("[ServerPrinter] Queue worker error:",e)}finally{N.__pharmacarePrintWorkerRunning=!1,N.__pharmacarePrintPendingKick&&(N.__pharmacarePrintPendingKick=!1,setTimeout(()=>{v().catch(()=>{})},250).unref?.())}}}function H(){"win32"===process.platform&&"true"!==process.env.DEMO_MODE&&"phase-production-build"!==process.env.NEXT_PHASE&&(N.__pharmacarePrintWorkerStarted||(N.__pharmacarePrintWorkerStarted=!0,setTimeout(()=>{v().catch(()=>{})},8e3).unref?.()))}}};