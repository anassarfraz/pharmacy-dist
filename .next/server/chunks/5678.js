"use strict";exports.id=5678,exports.ids=[5678],exports.modules={49303:(e,t,i)=>{e.exports=i(30517)},63662:(e,t,i)=>{i.d(t,{I8:()=>c,handlers:()=>$});var a=i(83512),r=i(80772),n=i(42023),o=i.n(n),s=i(23028);for(let e of["NEXTAUTH_URL","AUTH_URL"]){let t=process.env[e];t&&/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(t.trim())&&delete process.env[e]}let l={pages:{signIn:"/login"},callbacks:{jwt:async({token:e,user:t})=>(t&&(e.role=t.role,e.id=t.id,e.store=t.store,e.storeName=t.storeName),e),session:async({session:e,token:t})=>(e.user&&(e.user.role=t.role,e.user.id=t.id,e.user.store=t.store,e.user.storeName=t.storeName),e)},session:{strategy:"jwt"},secret:process.env.NEXTAUTH_SECRET,trustHost:!0,providers:[]},d="true"===process.env.DEMO_MODE,{handlers:$,signIn:g,signOut:m,auth:c}=(0,a.ZP)({...l,providers:[(0,r.Z)({name:"Credentials",credentials:{email:{label:"Email",type:"email"},password:{label:"Password",type:"password"}},async authorize(e){if(!e?.email||!e?.password)return null;if(d){let t=e.email.toString().toLowerCase(),i=e.password.toString();if("admin@pharmacy.com"===t&&"admin123"===i||"staff@pharmacy.com"===t&&"staff123"===i){let e=s.bs.find(e=>e.email===t);if(e)return{id:e._id,name:e.name,email:e.email,role:e.role}}return null}let t=(await i.e(3330).then(i.bind(i,93330))).default;await i.e(6897).then(i.bind(i,46897));let a=(await i.e(5748).then(i.bind(i,75748))).default;await a();let r=await t.findOne({email:e.email.toString().toLowerCase().trim()}).populate("store");return r&&r.isActive&&await o().compare(e.password.toString(),r.password)?{id:r._id.toString(),name:r.name,email:r.email,role:r.role,store:r.store?._id?.toString()||null,storeName:r.storeName||r.store?.storeName||null}:null}})]})},23028:(e,t,i)=>{i.d(t,{Be:()=>n,WT:()=>o,YF:()=>r,bs:()=>a,cn:()=>s,hZ:()=>l});let a=[{_id:"demo-admin-1",name:"Demo Admin",email:"admin@pharmacy.com",role:"admin",isActive:!0,createdAt:new Date("2024-01-01")},{_id:"demo-staff-1",name:"Demo Staff",email:"staff@pharmacy.com",role:"staff",isActive:!0,createdAt:new Date("2024-01-15")}],r=[{_id:"med-1",name:"Paracetamol 500mg",genericName:"Acetaminophen",batchNumber:"PCM-2024-001",expiryDate:new Date("2025-12-31"),manufacturer:"PharmaCorp",category:"Pain Relief",purchasePrice:2.5,salePrice:5,stock:500,minStock:50,unit:"tablets",createdAt:new Date("2024-01-10")},{_id:"med-2",name:"Amoxicillin 250mg",genericName:"Amoxicillin",batchNumber:"AMX-2024-002",expiryDate:new Date("2025-06-30"),manufacturer:"MediCare Ltd",category:"Antibiotic",purchasePrice:8,salePrice:15,stock:30,minStock:50,unit:"capsules",createdAt:new Date("2024-01-12")},{_id:"med-3",name:"Vitamin C 1000mg",genericName:"Ascorbic Acid",batchNumber:"VTC-2024-003",expiryDate:new Date("2024-03-15"),manufacturer:"HealthPlus",category:"Supplements",purchasePrice:5,salePrice:10,stock:200,minStock:100,unit:"tablets",createdAt:new Date("2024-01-15")},{_id:"med-4",name:"Ibuprofen 400mg",genericName:"Ibuprofen",batchNumber:"IBU-2024-004",expiryDate:new Date("2026-08-20"),manufacturer:"PharmaCorp",category:"Pain Relief",purchasePrice:3.5,salePrice:7,stock:350,minStock:75,unit:"tablets",createdAt:new Date("2024-01-20")}],n=[{_id:"sale-1",invoiceNumber:"INV-1738123456-001",items:[{medicine:"med-1",medicineName:"Paracetamol 500mg",quantity:20,price:5,total:100},{medicine:"med-4",medicineName:"Ibuprofen 400mg",quantity:10,price:7,total:70}],subtotal:170,discount:10,total:160,paymentMethod:"cash",customerName:"John Doe",soldBy:"demo-admin-1",soldByName:"Demo Admin",createdAt:new Date("2024-01-25T10:30:00")},{_id:"sale-2",invoiceNumber:"INV-1738123457-002",items:[{medicine:"med-2",medicineName:"Amoxicillin 250mg",quantity:15,price:15,total:225}],subtotal:225,discount:0,total:225,paymentMethod:"card",soldBy:"demo-staff-1",soldByName:"Demo Staff",createdAt:new Date("2024-01-26T14:20:00")}],o=[{_id:"purchase-1",invoiceNumber:"PUR-1738123458-001",supplier:"supplier-1",supplierName:"MediSupply Co.",items:[{medicine:"med-1",medicineName:"Paracetamol 500mg",quantity:1e3,price:2.5,total:2500}],subtotal:2500,discount:100,total:2400,paid:2400,due:0,paymentStatus:"paid",purchasedBy:"demo-admin-1",purchasedByName:"Demo Admin",createdAt:new Date("2024-01-05")}],s=[{_id:"supplier-1",name:"MediSupply Co.",contactPerson:"Robert Smith",phone:"+1234567890",email:"contact@medisupply.com",address:"123 Medical District, Healthcare City",isActive:!0,createdAt:new Date("2024-01-01")},{_id:"supplier-2",name:"PharmaDirect Ltd",contactPerson:"Sarah Johnson",phone:"+1234567891",email:"info@pharmadirect.com",address:"456 Pharmacy Avenue, Medtown",isActive:!0,createdAt:new Date("2024-01-02")}],l=[{_id:"expense-1",category:"Rent",amount:1500,description:"Monthly office rent",date:new Date("2024-01-01"),createdBy:"demo-admin-1",createdByName:"Demo Admin",createdAt:new Date("2024-01-01")},{_id:"expense-2",category:"Utilities",amount:250,description:"Electricity and water bill",date:new Date("2024-01-15"),createdBy:"demo-admin-1",createdByName:"Demo Admin",createdAt:new Date("2024-01-15")},{_id:"expense-3",category:"Salaries",amount:3e3,description:"Staff salaries for January",date:new Date("2024-01-31"),createdBy:"demo-admin-1",createdByName:"Demo Admin",createdAt:new Date("2024-01-31")}]},62218:(e,t,i)=>{i.d(t,{Ll:()=>v,Nw:()=>L,Ve:()=>k});var a=i(20629),r=i.n(a),n=i(92048),o=i.n(n),s=i(19801),l=i.n(s),d=i(55315),$=i.n(d),g=i(17360),m=i(61282),c=i(21764),h=i(75748),p=i(74311),f=i(31773);let u={showLogo:!1,showStoreName:!0,showTagline:!1,showAddress:!1,showCity:!1,showPhone:!0,showEmail:!1,showTaxNumber:!1,showWebsite:!1,showHeaderTitle:!0,showCustomHeader:!0,showInvoiceNumber:!0,showDateTime:!0,showCashier:!0,showCustomer:!0,showCustomerPhone:!1,showPaymentMethod:!0,showItemDiscount:!1,showSubtotal:!0,showDiscount:!0,showDiscountPercentage:!1,showRoundOff:!1,showPaidAndChange:!0,showBalanceDue:!0,showFooterMessage:!0,showWarrantyInfo:!1,showReturnPolicy:!0,showPromotionalMessage:!1,showHealthyDayLine:!1},w={defaultHeaderTitle:"SALES RECEIPT",invoice:"Invoice:",dateTime:"Date & Time:",cashier:"Cashier:",customer:"Customer:",phone:"Phone:",payMethod:"Pay Method:",item:"ITEM",qtyRate:"QTY x RATE",total:"TOTAL",units:"pcs",itemDisc:"Item Disc:",subtotal:"Subtotal:",discount:"Discount:",originalTotal:"Original Total:",refunds:"Returns / Refund:",netTotal:"NET TOTAL:",adjustedNet:"ADJUSTED NET:",paid:"Amount Paid:",change:"Change Return:",balanceDue:"Balance Due:",fullReturnBanner:"*** FULLY RETURNED / REFUNDED ***",healthyDayNote:"*** HAVE A HEALTHY DAY ***",defaultFooter:"Thank you for your business!",telLabel:"Tel:",emailLabel:"Email:",taxLabel:"Tax / NTN:",webLabel:"Web:"},y={defaultHeaderTitle:"فروخت کی رسید",invoice:"بل نمبر:",dateTime:"تاریخ / وقت:",cashier:"کیشیئر:",customer:"گاہک:",phone:"فون:",payMethod:"ادائیگی:",item:"تفصیلِ دوا",qtyRate:"تعداد \xd7 قیمت",total:"کل رقم",units:"عدد",itemDisc:"رعایت:",subtotal:"مجموعی رقم:",discount:"بل رعایت:",originalTotal:"اصل بل:",refunds:"واپسی / ریفنڈ:",netTotal:"کل قابلِ ادائیگی:",adjustedNet:"بقیہ کل رقم:",paid:"وصول شدہ رقم:",change:"واپس بقایا:",balanceDue:"ادھار / بقایا:",fullReturnBanner:"*** مکمل بل واپس کر دیا گیا ***",healthyDayNote:"*** اللہ آپ کو صحت عطا فرمائے ***",defaultFooter:"آپ کی تشریف آوری کا شکریہ!",telLabel:"فون:",emailLabel:"ای میل:",taxLabel:"این ٹی این:",webLabel:"ویب:"},b={defaultHeaderTitle:"SALES RECEIPT / فروخت کی رسید",invoice:"Invoice / بل نمبر:",dateTime:"Date / تاریخ:",cashier:"Cashier / کیشیئر:",customer:"Customer / گاہک:",phone:"Phone / فون:",payMethod:"Payment / ادائیگی:",item:"ITEM / تفصیل",qtyRate:"QTY \xd7 RATE / تعداد",total:"TOTAL / کل",units:"pcs / عدد",itemDisc:"Disc / رعایت:",subtotal:"Subtotal / مجموعی:",discount:"Discount / رعایت:",originalTotal:"Original / اصل:",refunds:"Refund / واپسی:",netTotal:"NET TOTAL / کل رقم:",adjustedNet:"NET / کل رقم:",paid:"Paid / ادا شدہ:",change:"Change / بقایا:",balanceDue:"Due / ادھار:",fullReturnBanner:"*** FULLY REFUNDED / مکمل واپسی ***",healthyDayNote:"*** HAVE A HEALTHY DAY / صحت مند رہیں ***",defaultFooter:"Thank you! / آپ کی آمد کا شکریہ!",telLabel:"Tel / فون:",emailLabel:"Email:",taxLabel:"Tax / NTN:",webLabel:"Web:"};function x(e,t){let i=String(e||"cash").toLowerCase();if("ur"!==t&&"bilingual"!==t)return i.toUpperCase();let a={cash:"نقد",card:"کارڈ",online:"آن لائن",bank:"بینک",credit:"ادھار / کھاتہ",khata:"کھاتہ",mixed:"مکس"}[i]||i;return"bilingual"===t?`${i.toUpperCase()} / ${a}`:a}function S(e){let t=e||{},i=t.printerSettings||{},a=i.storeBranding||{},r=i.receiptContent||{},n=i.layout||{},o=i.fields||{},s=i.behavior||{},l=t.softwareEngineer||{},d="ur"===n.language||"bilingual"===n.language?n.language:"en",$="58mm"===n.paperWidth?"58mm":"80mm",g="compact"===n.fontSize||"large"===n.fontSize?n.fontSize:"normal",m="left"===n.headerAlign||"right"===n.headerAlign?n.headerAlign:"center",c=!1!==n.boldThermalMode,h="mono"===n.fontFamily?"mono":"sans",p="classic"===n.receiptTheme||"compact-no-rate"===n.receiptTheme||"boxed-border"===n.receiptTheme||"boxed-no-rate"===n.receiptTheme||"boxed-4col"===n.receiptTheme||"modern-minimal"===n.receiptTheme?n.receiptTheme:"classic-4col",f="normal"===n.inkThickness||"bold"===n.inkThickness||"thick"===n.inkThickness||"ultra"===n.inkThickness?n.inkThickness:c?"bold":"normal",x="normal"===n.headerThickness||"bold"===n.headerThickness||"thick"===n.headerThickness||"ultra"===n.headerThickness?n.headerThickness:f,S={...u,...Object.fromEntries(Object.entries(o).filter(([,e])=>"boolean"==typeof e))},D="string"==typeof a.companyName?a.companyName.trim():"",P="string"==typeof t.storeName?t.storeName.trim():"",N="string"==typeof a.tagline?a.tagline.trim():"",M="string"==typeof a.address&&a.address.trim()?a.address.trim():"string"==typeof t.storeAddress&&"123 Medical Street"!==t.storeAddress.trim()?t.storeAddress.trim():"",A="string"==typeof a.city&&a.city.trim()?a.city.trim():"string"==typeof t.storeCity&&"Healthcare City, HC 12345"!==t.storeCity.trim()?t.storeCity.trim():"",T="string"==typeof a.phoneNumber&&a.phoneNumber.trim()?a.phoneNumber.trim():"string"==typeof t.storePhone&&"(555) 123-4567"!==t.storePhone.trim()?t.storePhone.trim():"",v="string"==typeof a.email&&a.email.trim()?a.email.trim():"string"==typeof t.storeEmail&&"support@pharmacare.com"!==t.storeEmail.trim()?t.storeEmail.trim():"",R="string"==typeof a.taxNumber&&a.taxNumber.trim()?a.taxNumber.trim():"string"!=typeof t.taxNumber||["TAX-123456789","TAX-PK-982103"].includes(t.taxNumber.trim())?"":t.taxNumber.trim(),k="string"==typeof a.websiteUrl?a.websiteUrl.trim():"",C="ur"===d?y:"bilingual"===d?b:w,H="string"==typeof r.logoUrl&&r.logoUrl.trim()||"string"==typeof t.logoUrl&&t.logoUrl.trim()||"",W="string"==typeof r.headerText&&r.headerText.trim()?r.headerText.trim():C.defaultHeaderTitle,E="string"==typeof r.customHeaderText?r.customHeaderText.trim():"",L="string"==typeof r.footerMessage&&r.footerMessage.trim()?r.footerMessage.trim():"string"==typeof t.receiptFooter&&t.receiptFooter.trim()?t.receiptFooter.trim():C.defaultFooter,F="string"==typeof r.warrantyInfo?r.warrantyInfo.trim():"",I="string"==typeof r.returnPolicy?r.returnPolicy.trim():"",_="string"==typeof r.promotionalMessage?r.promotionalMessage.trim():"";return{storeName:D&&("PharmaCare"!==D||!P||"PharmaCare"===P)?D:P||D||"My Pharmacy",tagline:N,address:M,city:A,phone:T,email:v,taxNumber:R,websiteUrl:k,logoUrl:H,logoWidth:Math.max(20,Math.min(500,Number(r.logoWidth)||150)),logoHeight:Math.max(20,Math.min(300,Number(r.logoHeight)||48)),headerTitle:W,customHeaderText:E,footerMessage:L,warrantyInfo:F,returnPolicy:I,promotionalMessage:_,developerText:l.footerText||"Software Enquiry Contact: 03117765261",language:d,paperWidth:$,fontSize:g,headerAlign:m,boldThermalMode:c,fontFamily:h,inkThickness:f,headerThickness:x,receiptTheme:p,fields:S,behavior:{autoPrint:s.autoPrint??!0,numberOfCopies:Number(s.numberOfCopies)||1,printPreview:void 0===s.printPreview||!!s.printPreview,showPreviewDialog:!!s.showPreviewDialog,emailReceipt:!!s.emailReceipt,backgroundServerPrint:!1!==s.backgroundServerPrint,targetPrinterName:"string"==typeof s.targetPrinterName?s.targetPrinterName.trim():""},labels:C}}new Date().toISOString();var D=i(40644);function P(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}let N=(0,c.promisify)(m.execFile);function M(){let e=process.env.TEMP||process.env.TMP||l().tmpdir();return $().resolve(e,"pharmacare-server-print")}let A=globalThis;function T(){if("win32"!==process.platform)return[];let e=[$().join(process.env["ProgramFiles(x86)"]||"C:\\Program Files (x86)","Microsoft","Edge","Application","msedge.exe"),$().join(process.env.ProgramFiles||"C:\\Program Files","Microsoft","Edge","Application","msedge.exe"),$().join(process.env.LocalAppData||"","Microsoft","Edge","Application","msedge.exe"),$().join(process.env.ProgramFiles||"C:\\Program Files","Google","Chrome","Application","chrome.exe"),$().join(process.env["ProgramFiles(x86)"]||"C:\\Program Files (x86)","Google","Chrome","Application","chrome.exe"),$().join(process.env.LocalAppData||"","Google","Chrome","Application","chrome.exe"),$().join(process.env.ProgramFiles||"C:\\Program Files","BraveSoftware","Brave-Browser","Application","brave.exe")].filter(Boolean),t=[];for(let i of e)try{o().existsSync(i)&&!t.includes(i)&&t.push(i)}catch{}return t}function v(){return T()[0]||null}async function R(e,t,i=45e3){let a=M();await r().mkdir(a,{recursive:!0});let n=$().join(a,`ps_${Date.now()}_${Math.random().toString(36).slice(2,7)}.ps1`);try{return await r().writeFile(n,"\uFEFF"+e,"utf8"),await N("powershell.exe",["-NoProfile","-NonInteractive","-ExecutionPolicy","Bypass","-File",n],{timeout:i,env:{...process.env,...t}})}catch(i){if(i?.killed||i?.signal==="SIGTERM")throw Error("Print spooler timed out — ensure the selected thermal printer is turned on and not set to a Save/PDF dialog printer.");let e=String(i?.stderr||"").trim(),t=String(i?.stdout||"").trim();throw Error((e||t).split(/\r?\n/).map(e=>e.trim()).find(e=>e&&!e.startsWith("At ")&&!e.startsWith("+")&&!e.startsWith("CategoryInfo")&&!e.startsWith("FullyQualifiedErrorId"))||e||t||(i?.code?`Windows print spooler exited with code ${i.code}`:"Windows print spooler command failed"))}finally{await r().unlink(n).catch(()=>{})}}async function k(){if("win32"!==process.platform)return{supported:!1,printers:[],defaultPrinter:null};try{let e=`
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$defSettings = New-Object System.Drawing.Printing.PrinterSettings
$defName = $defSettings.PrinterName
foreach ($p in [System.Drawing.Printing.PrinterSettings]::InstalledPrinters) {
  $flag = if ($p -eq $defName) { '1' } else { '0' }
  Write-Output "$flag|$p"
}
`,{stdout:t}=await R(e,{},1e4),i=String(t||"").split(/\r?\n/).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.indexOf("|");return -1===t?{name:e,isDefault:!1}:{isDefault:"1"===e.slice(0,t),name:e.slice(t+1)}}),a=i.find(e=>e.isDefault)?.name||null;return{supported:!0,printers:i,defaultPrinter:a}}catch{return{supported:!0,printers:[],defaultPrinter:null}}}async function C(e){let t=String(e||"").trim();if(!t)return"";if(t.startsWith("data:"))return t;if(t.startsWith("/"))try{let e=t.replace(/^\/+/,"").split("?")[0],i=$().resolve(process.cwd(),"public",e),a=$().resolve(process.cwd(),"public");if(i.startsWith(a)&&o().existsSync(i)){let e=await r().readFile(i),t=$().extname(i).toLowerCase();return`data:${".svg"===t?"image/svg+xml":".jpg"===t||".jpeg"===t?"image/jpeg":".gif"===t?"image/gif":".webp"===t?"image/webp":"image/png"};base64,${e.toString("base64")}`}}catch{}return t}async function H(e){if("win32"!==process.platform)throw Error("Direct server background printing is supported on Windows Server PCs.");let t=e.sale?._headerTitleOverride?{...e.settings||{},printerSettings:{...e.settings?.printerSettings||{},receiptContent:{...e.settings?.printerSettings?.receiptContent||{},headerText:e.sale._headerTitleOverride}}}:e.settings,i=T(),a=S(t);if(a.fields.showLogo&&a.logoUrl&&a.logoUrl.startsWith("/")){let e=await C(a.logoUrl);e&&e!==a.logoUrl&&(t={...t||{},logoUrl:e,printerSettings:{...t?.printerSettings||{},receiptContent:{...t?.printerSettings?.receiptContent||{},logoUrl:e}}})}let n=S(t),s="58mm"===n.paperWidth?58:80,l=58===s?219:302,d=Math.max(1,Math.min(5,n.behavior.numberOfCopies||1)),m=n.behavior.targetPrinterName||"",c="ultra"===n.inkThickness?230:"thick"===n.inkThickness?215:"bold"===n.inkThickness?195:165,h=function(e,t){let i=S(t),{fields:a,labels:r,language:n,paperWidth:o,fontSize:s,headerAlign:l,boldThermalMode:d,fontFamily:$,inkThickness:g}=i,m="ur"===n,c=t?.currencySymbol||"Rs",h="compact"===s?{base:"11px",title:"14.5px",meta:"10.5px",item:"11px",net:"13px",footer:"9.5px"}:"large"===s?{base:"13.5px",title:"19px",meta:"12.5px",item:"13px",net:"16px",footer:"11.5px"}:{base:"12px",title:"17px",meta:"11.5px",item:"12px",net:"14.5px",footer:"10.5px"},p="ur"===n||"bilingual"===n?"'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', 'Segoe UI', Tahoma, Arial, sans-serif":"mono"===$?"'Courier New', Courier, monospace":"'Arial', 'Tahoma', 'Segoe UI', sans-serif",f={normal:{base:500,strong:700,stroke:"0px",dash:"1px dashed #000000",solid:"1px solid #000000"},bold:{base:d?700:500,strong:800,stroke:"0px",dash:"1.5px dashed #000000",solid:"2px solid #000000"},thick:{base:800,strong:900,stroke:"0.28px #000000",dash:"2px dashed #000000",solid:"2px solid #000000"},ultra:{base:900,strong:900,stroke:"0.48px #000000",dash:"2px dashed #000000",solid:"2.5px solid #000000"}},u=f[g||"bold"],w=f[i.headerThickness||g||"bold"],y="58mm"===o?219:302,b=i.receiptTheme||"classic-4col",N="compact-no-rate"===b||"boxed-no-rate"===b,M="classic-4col"===b||"boxed-4col"===b,A="boxed-border"===b||"boxed-no-rate"===b||"boxed-4col"===b,T="modern-minimal"===b,v=A||T?u.solid:u.dash,R=A?"border:1px solid #000;":"",k=void 0!==e.paidAmount?Number(e.paidAmount):Number(e.total||0),C=void 0!==e.dueAmount?Number(e.dueAmount):Math.max(0,Number(e.total||0)-k),H=k>Number(e.total||0)?k-Number(e.total||0):0,W=Number((e.items||[]).reduce((e,t)=>e+(Number(t.discount)||0),0).toFixed(2)),E=a.showItemDiscount?Number(e.subtotal||0):Number((Number(e.subtotal||0)+W).toFixed(2)),L=a.showItemDiscount?Number(e.discount||0):Number((Number(e.discount||0)+W).toFixed(2)),F=!a.showItemDiscount&&W>0?E>0?Number((L/E*100).toFixed(1)):0:Number(e.discountPercent||0),I=a.showAddress&&i.address||a.showCity&&i.city||a.showPhone&&i.phone||a.showEmail&&i.email||a.showWebsite&&i.websiteUrl||a.showTaxNumber&&i.taxNumber,_=a.showInvoiceNumber||a.showDateTime||a.showCashier||a.showCustomer&&!!e.customerName||a.showCustomerPhone&&!!e.customerPhone||a.showPaymentMethod,O=(e.items||[]).map(e=>{let t=Number(e.price||0),i=Number.isInteger(t)?String(t):t.toFixed(2),n=Number(e.total||e.quantity*t||0),o="",s=M?4:3;e.returnedQuantity>0&&(o+=`<tr><td colspan="${s}" style="font-size:${h.footer};color:#000;font-weight:${u.strong};padding-bottom:2px;">(-${P(e.returnedQuantity)} returned)</td></tr>`),a.showItemDiscount&&e.discount>0&&(o+=`<tr><td colspan="${s}" style="font-size:${h.footer};color:#000;padding-bottom:2px;">* ${P(r.itemDisc)} -${P((0,D.xG)(e.discount,c))} ${e.discountPercent?`(${P(e.discountPercent)}%)`:""}</td></tr>`);let l=M?`<td dir="ltr" style="${R}padding:3px 2px;text-align:center;font-size:${h.meta};font-weight:${u.base};white-space:nowrap;vertical-align:top;">${P(e.quantity)}</td><td dir="ltr" style="${R}padding:3px 2px;text-align:center;font-size:${h.meta};font-weight:${u.base};white-space:nowrap;vertical-align:top;">${P(i)}</td>`:`<td dir="ltr" style="${R}padding:${A?"3px 2px":"3px 2px 2px 2px"};text-align:center;font-size:${h.meta};font-weight:${u.base};white-space:nowrap;vertical-align:top;">${N?P(e.quantity):`${P(e.quantity)}&times;${P(i)}`}</td>`;return`
        <tr>
          <td dir="auto" style="${R}padding:${A?"3px 4px":"3px 4px 2px 0"};font-weight:${u.strong};font-size:${h.item};word-break:break-word;vertical-align:top;">
            ${P(e.medicineName)}
          </td>
          ${l}
          <td dir="ltr" style="${R}padding:${A?"3px 4px":"3px 0 2px 2px"};text-align:${m?"left":"right"};font-size:${h.meta};font-weight:${u.strong};white-space:nowrap;vertical-align:top;">
            ${P((0,D.xG)(n,c))}
          </td>
        </tr>
        ${o}
      `}).join(""),B=a.showFooterMessage||a.showReturnPolicy&&i.returnPolicy||a.showWarrantyInfo&&i.warrantyInfo||a.showPromotionalMessage&&i.promotionalMessage||a.showHealthyDayLine;return`<!DOCTYPE html>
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
      ${a.showLogo&&i.logoUrl?`<div style="margin-bottom:4px;"><img src="${P(i.logoUrl)}" style="width:${i.logoWidth||150}px;height:${i.logoHeight||48}px;max-width:100%;object-fit:contain;" /></div>`:""}
      ${a.showStoreName?`<div dir="auto" style="font-size:${h.title};font-weight:${w.strong};text-transform:${m?"none":"uppercase"};letter-spacing:${m?"0":"0.4px"};${T?"background:#000;color:#fff;padding:4px 6px;margin-bottom:3px;":""}">${P(i.storeName)}</div>`:""}
      ${a.showTagline&&i.tagline?`<div dir="auto" style="font-size:${h.footer};font-weight:${w.base};font-style:${m?"normal":"italic"};margin-bottom:2px;">${P(i.tagline)}</div>`:""}
      ${a.showCustomHeader&&i.customHeaderText?`<div dir="auto" style="font-size:${h.meta};font-weight:${w.base};white-space:pre-line;margin-top:3px;line-height:1.45;">${P(i.customHeaderText)}</div>`:""}
      ${I?`
        <div style="font-size:${h.footer};font-weight:${w.base};line-height:1.35;margin-top:3px;">
          ${a.showAddress&&i.address?`<div dir="auto">${P(i.address)}</div>`:""}
          ${a.showCity&&i.city?`<div dir="auto">${P(i.city)}</div>`:""}
          ${a.showPhone&&i.phone?`<div dir="auto">${P(r.telLabel)} ${P(i.phone)}</div>`:""}
          ${a.showEmail&&i.email?`<div>${P(r.emailLabel)} ${P(i.email)}</div>`:""}
          ${a.showWebsite&&i.websiteUrl?`<div>${P(r.webLabel)} ${P(i.websiteUrl)}</div>`:""}
          ${a.showTaxNumber&&i.taxNumber?`<div>${P(r.taxLabel)} ${P(i.taxNumber)}</div>`:""}
        </div>`:""}
      ${a.showHeaderTitle&&i.headerTitle?`<div dir="auto" style="display:inline-block;margin-top:5px;padding:2px 8px;border:${u.solid};font-size:${h.meta};font-weight:${w.strong};">${P(i.headerTitle)}</div>`:""}
    </div>

    <div style="border-bottom:${u.dash};margin:5px 0;"></div>

    ${"full"===e.returnStatus?`<div style="border:2px dashed #000;text-align:center;font-weight:${u.strong};font-size:${h.meta};padding:3px;margin:4px 0;">${P(r.fullReturnBanner)}</div>`:""}

    ${_?`
      <div style="font-size:${h.meta};">
        <table>
          <tbody>
            ${a.showInvoiceNumber?`<tr><td style="padding:1px 0;width:40%;">${P(r.invoice)}</td><td dir="ltr" style="text-align:${m?"left":"right"};font-weight:${u.strong};padding:1px 0;">${P(e.invoiceNumber)}</td></tr>`:""}
            ${a.showDateTime?`<tr><td style="padding:1px 0;">${P(r.dateTime)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:1px 0;">${P((0,D.o0)(e.createdAt))}</td></tr>`:""}
            ${a.showCashier?`<tr><td style="padding:1px 0;">${P(r.cashier)}</td><td dir="auto" style="text-align:${m?"left":"right"};padding:1px 0;">${P(e.soldByName||"Staff")}</td></tr>`:""}
            ${a.showCustomer&&e.customerName?`<tr><td style="padding:1px 0;">${P(r.customer)}</td><td dir="auto" style="text-align:${m?"left":"right"};font-weight:${u.strong};padding:1px 0;">${P(e.customerName)}</td></tr>`:""}
            ${a.showCustomerPhone&&e.customerPhone?`<tr><td style="padding:1px 0;">${P(r.phone)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:1px 0;">${P(e.customerPhone)}</td></tr>`:""}
            ${a.showPaymentMethod?`<tr><td style="padding:1px 0;">${P(r.payMethod)}</td><td style="text-align:${m?"left":"right"};font-weight:${u.strong};padding:1px 0;">${P(x(e.paymentMethod,n))}</td></tr>`:""}
          </tbody>
        </table>
      </div>
      <div style="border-bottom:${u.dash};margin:5px 0;"></div>
    `:""}

    <table style="table-layout:fixed;${R}">
      <thead>
        <tr style="font-size:${h.meta};font-weight:${u.strong};border-bottom:${u.solid};${A?"background:#f3f4f6;":""}">
          <th style="${R}width:${M?"58mm"===o?"40%":"44%":N?"58mm"===o?"56%":"58%":"58mm"===o?"44%":"47%"};text-align:${m?"right":"left"};padding:${A?"3px 4px":"0 0 3px 0"};">${P(r.item)}</th>
          ${M?`<th style="${R}width:${"58mm"===o?"16%":"14%"};text-align:center;padding:3px 2px;white-space:nowrap;">${m?"تعداد":"QTY"}</th><th style="${R}width:${"58mm"===o?"19%":"18%"};text-align:center;padding:3px 2px;white-space:nowrap;">${m?"ریٹ":"RATE"}</th>`:`<th style="${R}width:${N?"58mm"===o?"18%":"17%":"58mm"===o?"30%":"28%"};text-align:center;padding:${A?"3px 2px":"0 0 3px 0"};white-space:nowrap;">${N?m?"تعداد":"QTY":P(r.qtyRate)}</th>`}
          <th style="${R}width:${M?"58mm"===o?"25%":"24%":"58mm"===o?"26%":"25%"};text-align:${m?"left":"right"};padding:${A?"3px 4px":"0 0 3px 0"};white-space:nowrap;">${P(r.total)}</th>
        </tr>
      </thead>
      <tbody>${O}</tbody>
    </table>

    <div style="border-bottom:${v};margin:5px 0;"></div>

    <div style="font-size:${h.meta};">
      <table>
        <tbody>
          ${a.showSubtotal?`<tr><td style="padding:2px 0;">${P(r.subtotal)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${P((0,D.xG)(E,c))}</td></tr>`:""}
          ${a.showDiscount&&L>0?`<tr><td style="padding:2px 0;">${P(a.showDiscountPercentage&&F>0?`${r.discount.replace(":","")} (${F}%):`:r.discount)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">-${P((0,D.xG)(L,c))}</td></tr>`:""}
          ${a.showRoundOff&&0!==Number(e.roundOff)&&!Number.isNaN(Number(e.roundOff))?`<tr><td style="padding:2px 0;">Round Off / Adj:</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${P(Number(e.roundOff)>0?`+${(0,D.xG)(Number(e.roundOff),c)}`:(0,D.xG)(Number(e.roundOff),c))}</td></tr>`:""}
          ${e.returnedAmount>0?`
            <tr><td style="padding:2px 0;">${P(r.originalTotal)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${P((0,D.xG)(e.total,c))}</td></tr>
            <tr style="font-weight:${u.strong};"><td style="padding:2px 0;">${P(r.refunds)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">-${P((0,D.xG)(e.returnedAmount,c))}</td></tr>
          `:""}
          <tr style="border-top:${u.solid};${T?"background:#000;color:#fff;":""}">
            <td style="padding:${T?"4px 5px":"4px 0"};font-size:${h.net};font-weight:${u.strong};">${P(e.returnedAmount>0?r.adjustedNet:r.netTotal)}</td>
            <td dir="ltr" style="text-align:${m?"left":"right"};padding:${T?"4px 5px":"4px 0"};font-size:${h.net};font-weight:${u.strong};">${P((0,D.xG)(void 0!==e.netTotal?e.netTotal:e.total-(e.returnedAmount||0),c))}</td>
          </tr>
          ${a.showPaidAndChange?`
            <tr><td style="padding:2px 0;">${P(r.paid)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${P((0,D.xG)(k,c))}</td></tr>
            ${H>0?`<tr><td style="padding:2px 0;font-weight:${u.strong};">${P(r.change)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;font-weight:${u.strong};">${P((0,D.xG)(H,c))}</td></tr>`:""}
          `:""}
          ${a.showBalanceDue&&C>0?`<tr style="font-weight:${u.strong};"><td style="padding:2px 0;">${P(r.balanceDue)}</td><td dir="ltr" style="text-align:${m?"left":"right"};padding:2px 0;">${P((0,D.xG)(C,c))}</td></tr>`:""}
        </tbody>
      </table>
    </div>

    ${B?`
      <div style="border-bottom:${u.dash};margin:5px 0;"></div>
      <div style="text-align:${l};font-size:${h.footer};line-height:1.4;">
        ${a.showFooterMessage&&i.footerMessage?`<div dir="auto" style="font-weight:${u.strong};font-size:${h.meta};margin-bottom:2px;white-space:pre-line;">${P(i.footerMessage)}</div>`:""}
        ${a.showWarrantyInfo&&i.warrantyInfo?`<div dir="auto" style="margin:2px 0;white-space:pre-line;">${P(i.warrantyInfo)}</div>`:""}
        ${a.showReturnPolicy&&i.returnPolicy?`<div dir="auto" style="margin:3px 0;white-space:pre-line;">* ${P(i.returnPolicy)}</div>`:""}
        ${a.showPromotionalMessage&&i.promotionalMessage?`<div dir="auto" style="margin:3px 0;white-space:pre-line;">${P(i.promotionalMessage)}</div>`:""}
        ${a.showHealthyDayLine?`<div style="margin-top:4px;">${P(r.healthyDayNote)}</div>`:""}
      </div>
    `:""}

    <div style="border-top:${u.dash};margin-top:6px;padding-top:4px;text-align:center;font-size:${"58mm"===o?"8.5px":"9.5px"};font-weight:${u.base};white-space:nowrap;overflow:hidden;letter-spacing:-0.1px;">
      ${P(i.developerText)}
    </div>
  </div>
</body>
</html>`}(e.sale,t),p=M();await r().mkdir(p,{recursive:!0});let f=`${e.jobId||Date.now()}_${Math.random().toString(36).slice(2,7)}`,u=$().join(p,`receipt_${f}.html`),w=$().join(p,`receipt_${f}.png`),y=[];try{await r().writeFile(u,h,"utf8");let a=(0,g.pathToFileURL)(u).href,n=!1,b="",x=$().join(p,"browser-profile");for(let e of(await r().mkdir(x,{recursive:!0}),["SingletonLock","SingletonSocket","SingletonCookie"]))await r().unlink($().join(x,e)).catch(()=>{});let S=[];for(let e of(A.__pharmacareWorkingBrowser&&S.push(A.__pharmacareWorkingBrowser),i))for(let t of["--headless=new","--headless"])(A.__pharmacareWorkingBrowser?.exe!==e||A.__pharmacareWorkingBrowser?.flag!==t)&&S.push({exe:e,flag:t});for(let{exe:e,flag:t}of S){if(n)break;try{if(await N(e,[t,"--disable-gpu","--no-sandbox","--hide-scrollbars","--no-first-run","--disable-default-apps","--disable-extensions","--disable-background-networking","--disable-sync","--mute-audio","--virtual-time-budget=800",`--user-data-dir=${x}`,"--force-device-scale-factor=2",`--window-size=${l},2200`,`--screenshot=${w}`,a],{timeout:1e4}),o().existsSync(w)&&o().statSync(w).size>200){n=!0,A.__pharmacareWorkingBrowser={exe:e,flag:t};break}b=`${$().basename(e)} (${t}) exited without creating PNG`}catch(e){b=e?.stderr||e?.message||"Headless browser execution failed"}}if(!n&&i.length>0){let e=$().join(p,`profile_${f}_retry`);y.push(e),await r().mkdir(e,{recursive:!0});try{await N(i[0],["--headless=new","--disable-gpu","--no-sandbox","--hide-scrollbars","--no-first-run","--virtual-time-budget=800",`--user-data-dir=${e}`,"--force-device-scale-factor=2",`--window-size=${l},2200`,`--screenshot=${w}`,a],{timeout:12e3}),o().existsSync(w)&&o().statSync(w).size>200&&(n=!0)}catch{}}if(n||(console.warn(`[ServerPrinter] Headless render unavailable (${b||"no browser found"}). Using native .NET GDI+ thermal renderer.`),await W(e.sale,t,w)),!o().existsSync(w))throw Error(`Failed to render receipt image (${b||"unknown error"}).`);let D=`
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
`;await R(D,{PHARMACARE_PNG:w,PHARMACARE_PRINTER:m,PHARMACARE_WIDTH_HI:String(58===s?228:315),PHARMACARE_COPIES:String(d),PHARMACARE_THRESHOLD:String(c),PHARMACARE_RASTER_DLL:$().join(p,"PharmaCareRaster_v1.dll")})}finally{for(let e of(await r().unlink(u).catch(()=>{}),await r().unlink(w).catch(()=>{}),y))await r().rm(e,{recursive:!0,force:!0}).catch(()=>{})}}async function W(e,t,i){let a=S(t),r=t?.currencySymbol||"Rs",n="58mm"===a.paperWidth?58:80,o="ur"===a.language,s=Array.isArray(e?.items)?e.items.map(e=>{let t=Number(e.quantity||0),i=Number(e.price||0),n=Number.isInteger(i)?String(i):i.toFixed(2),o=Number(e.total||t*i||0),s=Number(e.discount||0),l=Number(e.discountPercent||0),d=a.fields.showItemDiscount&&s>0?`* ${a.labels.itemDisc} -${(0,D.xG)(s,r)}${l?` (${l}%)`:""}`:"";return{name:String(e.medicineName||"Item"),qtyRate:`${t}x${n}`,total:(0,D.xG)(o,r),itemDiscLine:d}}):[],l=e?.paidAmount!==void 0?Number(e.paidAmount):Number(e?.total||0),d=e?.dueAmount!==void 0?Number(e.dueAmount):Math.max(0,Number(e?.total||0)-l),$=l>Number(e?.total||0)?l-Number(e?.total||0):0,g=e?.netTotal!==void 0?Number(e.netTotal):Number(e?.total||0)-Number(e?.returnedAmount||0),m=Number((Array.isArray(e?.items)?e.items:[]).reduce((e,t)=>e+(Number(t.discount)||0),0).toFixed(2)),c=a.fields.showItemDiscount?Number(e?.subtotal||0):Number((Number(e?.subtotal||0)+m).toFixed(2)),h=a.fields.showItemDiscount?Number(e?.discount||0):Number((Number(e?.discount||0)+m).toFixed(2)),p=!a.fields.showItemDiscount&&m>0?c>0?Number((h/c*100).toFixed(1)):0:Number(e?.discountPercent||0),f="";if(a.fields.showLogo&&a.logoUrl){let e=a.logoUrl.match(/^data:image\/(png|jpe?g|gif|bmp);base64,(.+)$/i);e?.[2]&&(f=e[2])}let u="compact"===a.fontSize?{title:29,bold:23,reg:22,small:20,net:26}:"large"===a.fontSize?{title:38,bold:26,reg:26,small:24,net:32}:{title:34,bold:24,reg:24,small:22,net:29},w=[];a.fields.showAddress&&a.address&&w.push(a.address),a.fields.showCity&&a.city&&w.push(a.city),a.fields.showPhone&&a.phone&&w.push(`${a.labels.telLabel} \u200E${a.phone}`),a.fields.showEmail&&a.email&&w.push(`${a.labels.emailLabel} ${a.email}`),a.fields.showWebsite&&a.websiteUrl&&w.push(`${a.labels.webLabel} ${a.websiteUrl}`),a.fields.showTaxNumber&&a.taxNumber&&w.push(`${a.labels.taxLabel} ${a.taxNumber}`);let y={imgWidth:58===n?438:604,isRtl:o,headerAlign:a.headerAlign||"center",fontStyle:"mono"===a.fontFamily?"Courier New":"Tahoma",inkThickness:a.inkThickness||"bold",scalePx:u,logoBase64:f,logoWidthPx:2*(a.logoWidth||150),logoHeightPx:2*(a.logoHeight||48),storeName:a.fields.showStoreName?a.storeName:"",tagline:a.fields.showTagline?a.tagline:"",contactLines:w,headerTitle:a.fields.showHeaderTitle?a.headerTitle:"",customHeaderText:a.fields.showCustomHeader?a.customHeaderText:"",meta:[a.fields.showInvoiceNumber?[a.labels.invoice,String(e?.invoiceNumber||"")]:null,a.fields.showDateTime?[a.labels.dateTime,(0,D.o0)(e?.createdAt||new Date)]:null,a.fields.showCashier?[a.labels.cashier,String(e?.soldByName||"Staff")]:null,a.fields.showCustomer&&e?.customerName?[a.labels.customer,String(e.customerName)]:null,a.fields.showCustomerPhone&&e?.customerPhone?[a.labels.phone,String(e.customerPhone)]:null,a.fields.showPaymentMethod?[a.labels.payMethod,x(e?.paymentMethod,a.language)]:null].filter(Boolean),colHeaders:[a.labels.item,a.labels.qtyRate,a.labels.total],items:s,totals:[a.fields.showSubtotal?[a.labels.subtotal,(0,D.xG)(c,r),!1]:null,a.fields.showDiscount&&h>0?[a.fields.showDiscountPercentage&&p>0?`${a.labels.discount.replace(":","")} (${p}%):`:a.labels.discount,`-${(0,D.xG)(h,r)}`,!1]:null,a.fields.showRoundOff&&0!==Number(e?.roundOff||0)?["Round Off / Adj:",Number(e.roundOff)>0?`+${(0,D.xG)(Number(e.roundOff),r)}`:(0,D.xG)(Number(e.roundOff),r),!1]:null,[e?.returnedAmount>0?a.labels.adjustedNet:a.labels.netTotal,(0,D.xG)(g,r),!0],a.fields.showPaidAndChange?[a.labels.paid,(0,D.xG)(l,r),!1]:null,a.fields.showPaidAndChange&&$>0?[a.labels.change,(0,D.xG)($,r),!1]:null,a.fields.showBalanceDue&&d>0?[a.labels.balanceDue,(0,D.xG)(d,r),!1]:null].filter(Boolean),footerMessage:a.fields.showFooterMessage?a.footerMessage:"",warrantyInfo:a.fields.showWarrantyInfo?a.warrantyInfo:"",returnPolicy:a.fields.showReturnPolicy?a.returnPolicy:"",promotionalMessage:a.fields.showPromotionalMessage?a.promotionalMessage:"",healthyDayLine:a.fields.showHealthyDayLine?a.labels.healthyDayNote:"",developerText:a.developerText||"Software Enquiry Contact: 03117765261"},b=`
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

if ($cfg.logoBase64) {
  try {
    $logoBytes = [Convert]::FromBase64String($cfg.logoBase64)
    $logoMs = New-Object System.IO.MemoryStream(, $logoBytes)
    $logoImg = [System.Drawing.Image]::FromStream($logoMs)
    $maxLW = [Math]::Min($usableW, [double]$cfg.logoWidthPx)
    $maxLH = [double]$cfg.logoHeightPx
    $ratio = [Math]::Min($maxLW / [Math]::Max(1, $logoImg.Width), $maxLH / [Math]::Max(1, $logoImg.Height))
    $drawW = [int][Math]::Round($logoImg.Width * $ratio)
    $drawH = [int][Math]::Round($logoImg.Height * $ratio)
    $lx = switch ($cfg.headerAlign) {
      'left'  { $margin }
      'right' { $w - $margin - $drawW }
      default { [int](($w - $drawW) / 2) }
    }
    $g.DrawImage($logoImg, $lx, $y, $drawW, $drawH)
    $y += $drawH + 8
    $logoImg.Dispose()
    $logoMs.Dispose()
  } catch {}
}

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
  if ($item.itemDiscLine) {
    $dSz = $g.MeasureString($item.itemDiscLine, $fSmall, [int]$usableW)
    $dh = [int][Math]::Ceiling($dSz.Height) + 4
    $dSf = if ($cfg.isRtl) { $sfRtlRight } else { $sfLeft }
    $g.DrawString($item.itemDiscLine, $fSmall, $black, (MakeRect $margin $y $usableW $dh), $dSf)
    $y += $dh + 2
  }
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
`;await R(b,{PHARMACARE_RECEIPT_JSON:JSON.stringify(y),PHARMACARE_NATIVE_PNG:i},2e4)}async function E(){if("win32"===process.platform&&"true"!==process.env.DEMO_MODE){if(A.__pharmacarePrintWorkerRunning){A.__pharmacarePrintPendingKick=!0;return}A.__pharmacarePrintWorkerRunning=!0;try{await (0,h.default)();let e=new Date(Date.now()-12e4);await p.Z.updateMany({status:"printing",updatedAt:{$lt:e}},{$set:{status:"pending"}});let t=await f.Z.find({"printerSettings.behavior.backgroundServerPrint":!1}).distinct("store"),i=new Map;for(let e=0;e<100;e++){let e={status:"pending"};t.length>0&&(e.store={$nin:t});let a=await p.Z.findOne(e).sort({createdAt:1}).lean();if(!a)break;let r=String(a.store),n=i.get(r);n||(n=await f.Z.findOne({store:r}).lean(),i.set(r,n||{}));let o=await p.Z.findOneAndUpdate({_id:a._id,status:"pending"},{$set:{status:"printing"}},{new:!0});if(o)try{await H({sale:o.saleData,settings:n,jobId:String(o._id)}),await p.Z.updateOne({_id:o._id},{$set:{status:"completed",printedAt:new Date,errorMessage:""}})}catch(e){await p.Z.updateOne({_id:o._id},{$set:{status:"failed",errorMessage:e?.message||"Server background print failed"}})}}}catch(e){console.error("[ServerPrinter] Queue worker error:",e)}finally{A.__pharmacarePrintWorkerRunning=!1,A.__pharmacarePrintPendingKick&&(A.__pharmacarePrintPendingKick=!1,setTimeout(()=>{E().catch(()=>{})},250).unref?.())}}}function L(){"win32"===process.platform&&"true"!==process.env.DEMO_MODE&&setTimeout(()=>{E().catch(()=>{})},50).unref?.()}},40644:(e,t,i)=>{function a(e,t){let i="number"!=typeof e||isNaN(e)?0:e,a=t||"Rs",r=Math.abs(i).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});return i<0?`-${a} ${r}`:`${a} ${r}`}function r(e){return new Date(e).toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function n(e="INV"){let t=Date.now();return`${e}-${t}-${Math.floor(1e3*Math.random())}`}i.d(t,{W2:()=>n,o0:()=>r,xG:()=>a})}};