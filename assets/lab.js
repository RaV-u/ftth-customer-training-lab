const [cases,tools,pages,extra]=window.FieldLab,$=id=>document.getElementById(id), Esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const menus={lab:'معمل المكالمة',desk:'الأدوات الحرة',guide:'شرح الأدوات والدليل',calls:'طلبات العملاء'}
let scores={};try{scores=JSON.parse(localStorage.getItem('ftth-scores-v3')||'{}')}catch{}
const stateKey = 'ftth-call-draft';
let openedView = '';
function storeDraft() {
  try { localStorage.setItem(stateKey, JSON.stringify({ idx, cur, v, f, notes, number })); } catch {}
}
function show(key, updateHash = true) {
  if (!Object.hasOwn(menus, key)) key = 'calls';
  for (const name of Object.keys(menus)) $(name).hidden = name !== key;
  $('nav').innerHTML = Object.entries(menus).map(([name, label]) =>
    `<button class="${name === key ? 'on' : ''}" aria-current="${name === key ? 'page' : 'false'}" onclick="show('${name}')">${label}</button>`).join('');
  if (key === 'calls') {
    jobs();
    window.dispatchEvent(new Event('ftth-requests-opened'));
  }
  if (key === 'desk' && !$('sim').getAttribute('src')) $('sim').src = './tools/index.html#home';
  if (updateHash && location.hash !== '#' + key) history.pushState(null, '', '#' + key);
  if (openedView !== key) scrollTo(0, 0);
  openedView = key;
}
function desk(route) {
  if (route !== undefined) $('sim').src = './tools/index.html#' + route;
  show('desk');
}
function openLocation() {
  const route = location.hash.slice(1);
  if (route === 'lab/adf') {
    if (f.end) start(0, {});
    show('lab', false);
    tab(6);
    return;
  }
  show(route || 'calls', false);
}
window.addEventListener('popstate', openLocation);
window.addEventListener('hashchange', openLocation);
let selectedPdf = '';
$('pdf-source').addEventListener('change', event => {
  if (selectedPdf) URL.revokeObjectURL(selectedPdf);
  const file = event.target.files[0];
  selectedPdf = file ? URL.createObjectURL(file) : '';
  $('book').removeAttribute('src');
  $('book').hidden = true;
  $('pdf-links').hidden = !selectedPdf;
  $('pdf-external').href = selectedPdf;
});
$('open-pdf').addEventListener('click', () => {
  const page = Math.max(1, Number.parseInt($('pdf-page').value, 10) || 1);
  $('book').src = selectedPdf + '#page=' + page;
  $('book').hidden = false;
});
$('pick').onchange=()=>{$('playlist').replaceChildren(...Array.from($('pick').files,(f,i)=>new Option(f.name,i)));$('playlist').onchange()}
$('playlist').onchange=()=>{let v=$('player');if(v.getAttribute('src'))URL.revokeObjectURL(v.src);let f=$('pick').files[$('playlist').value];if(f)v.src=URL.createObjectURL(f);else{v.removeAttribute('src');v.load()}}
const btn=(name,action,cl='')=>'<button class="'+cl+'" onclick="'+action+'">'+name+'</button>',help=(a,b)=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>'
$('tools').innerHTML=tools.map(([a,b,c])=>'<article><h2>'+a+'</h2><p>'+b+'</p>'+btn('افتح التدريب',c=='lab'?"show('lab');tab(5)":"desk('"+c+"')")+'</article>').join('')
$('chapters').innerHTML=pages.slice(3).map(([a,b,rs])=>help(a,rs.map(([n,t])=>'<b>'+n+'</b><p>'+t+'</p>').join(''))).join('')
function jobs(){let q=$('filter').value.trim().toLowerCase();$('score').textContent=Object.keys(scores).length+' / '+cases.length+' مكتملة';$('jobs').innerHTML=cases.map(([a,k,b],i)=>[a,b].join(' ').toLowerCase().includes(q)?'<article><span class="pill">'+(scores[k]?'✓ تم الحل • ':'طلب ')+(i+1)+'</span><h3>'+a+'</h3>'+help('خطوات الحل',b)+btn('ابدأ المكالمة','start('+i+')','primary')+'</article>':'').join('')||'مفيش مكالمات مطابقة';$('extras').innerHTML=extra.filter(x=>JSON.stringify(x).toLowerCase().includes(q)).map(x=>'<article><small>'+x.type+' • '+x.level+'</small><h3>'+x.title+'</h3>'+x.brief+help('خطوات الحل',x.steps.map(s=>'<b>'+s[0]+'</b><p>'+s[1].find(o=>o[1])?.[0]+' — '+s[2]+'</p>').join(''))+btn('جرّب الأسئلة',"desk('case/"+x.id+"')")+'</article>').join('')||'مفيش تدريبات مطابقة'}
$('filter').oninput=jobs
let idx,k,v,f,h,req,answer,job,blink,account,line,nameC,model,mode,notes,cur,code,op,serial,state,host,logs,number,errors
const is=(...keys)=>keys.includes(k),tabs=['BSS','CST 360','ASSIA','IR Report Cases','OM','Ticket Maker','ADF','قرار المكالمة']
const names={tt:'إنشاء تذكرة متابعة',billing:'تأكيد المديونية',acct:'فحص الحساب',offer:'حالة الخدمات',port:'بيانات الخط والعطل',search:'بحث برقم الحساب',diag:'فحص الإشارة والنطاق',ir:'مطابقة العطل العام',wire:'سؤال العميل عن الجهاز',serial1:'قراءة سيريال الجهاز',serial2:'قراءة سيريال المنفذ',order:'مراجعة الطلب',log:'قراءة آخر اتصال',lookup:'بحث الشكاوى',gen:'تجهيز التحديث',save:'حفظ البلاغ',end:'إبلاغ العميل'}
const tips={tt:'في قرار المكالمة اختار الفريق واكتب وصف مختصر ثم احفظ التذكرة.',billing:'افتح Billing في BSS وشوف هل فيه مبلغ متأخر فعلًا.',acct:'افتح BSS واضغط Overview.',offer:'افتح Supplementary Offering وراجع حالة الرقم الأرضي وFBB.',port:'من CST 360 افتح Port Details وخد رقم الحساب.',search:'في ASSIA اكتب Account Number المنقول من CST 360.',diag:'افتح OLT Diagnostics وشغّل Real Time Diagnostics.',ir:'ابحث في IR باستخدام Hostname الظاهر في ASSIA وطابق المنفذ.',wire:'من Ticket Maker اضغط سؤال العميل عن اللمبات والتوصيلات.',serial1:'افتح Port Actions في CST 360 واضغط Get All Online Values.',serial2:'اضغط Get Serial on Port في CST 360 وقارن الرقمين.',order:'في OM افتح Current Activity وتحقق من التحويل وطريقة التسليم.',log:'افتح Subscriber Database Logs في CST 360. قارن وقت النجاح بالتحويل أو آخر 30 يوم.',lookup:'في ADF اكتب 02 في City Code والرقم المحلي في Tel No.',gen:'استخدم بيانات العميل والجهاز ونتيجة ASSIA في Ticket Maker ثم Generate Update.',save:'ارجع لـADF وأكمل النموذج أو حدث الموجود. لو خارج النطاق ارجع لـTicket Maker.',end:'افتح قرار المكالمة واختر الإجراء المدعوم بنتائج الفحص.'}
const actions={down:'Data & Voice Down',weak:'High Attenuation',wcap:'WCAP',bill:'شرح سبب الإيقاف والسداد',group:'مراجعة العطل الجماعي مع المشرف',out:'إبلاغ العميل بتحديث العطل العام',dup:'Duplicated ONT ID • Field Support',recent:'إعادة فحص الإشارة والتوهين',home:'تأكيد تسليم الجهاز مع الزيارة',sd:'SD Team – Delay',fo:'FO Fiber – Delay',unms:'Voice Issue • UNMS',scope:'Broadband • SLS',open:'متابعة الشكوى القائمة'}
function start(i, resume){idx=i;k=cases[i][1];v={};f={};h={};errors=0;notes='';number='';cur=0;job=is('home','sd','fo');blink=is('voice','wcap','mig','recent');answer=is('voice','mig')?'wcap':k;mode=blink?'wcap':is('weak')?'weak':'down';code={down:51,weak:52,wcap:55}[mode]
account='ACC-'+(7301+i);line=String(55501001+i);nameC=['نور','سارة','كريم','هاني'][i%4]+' عادل';model=i%2?'HG8145V5':'F670L';host='LAB-CAI-0'+(i%4+1);serial='SIM00'+(351+i);state=is('weak')?'In Service':is('unms','recent')?'In Service':'Out of Service';logs=is('recent')?'Accepted • 1 day ago':is('mig')?'Accepted • 9 days ago':is('wcap')?'Accepted • 42 days ago':is('voice')?'No data service':'No recent records'
op=is('down','wcap','voice','mig','weak','open','scope')
req=['acct','offer'];if(is('bill'))req.push('billing');if(job)req.push('order');else if(!is('bill')){req.push('port','search','diag','ir');if(!is('out','group')){req.push('wire');if(!is('unms'))req.push('serial1','serial2');if(blink&&!is('voice'))req.push('order','log');if(op)req.push('lookup','gen','save')}}
if(is('sd','fo','dup','unms'))req.push('tt');req.push('end');$('num').textContent='مكالمة '+(idx+1)+' من '+cases.length;$('brief').textContent=cases[idx][0];$('identity').textContent=nameC+'  •  القاهرة  •  02 / '+line+'  •  متابعة 01000000001'+(is('voice')?'  •  مفيش رقم بديل':'  •  بديل 01000000002');if (resume) {
  v = resume.v || {};
  f = resume.f || {};
  notes = resume.notes || '';
  number = resume.number || '';
  tab(tabs[resume.cur] ? resume.cur : 0);
} else {
  show('lab');
  tab(0);
}}
function progress(){let a=req.filter(x=>f[x]).length;$('count').textContent=a+' / '+req.length;$('bar').style.width=100*a/req.length+'%';$('steps').innerHTML=req.map((x,i)=>'<div class="task '+(f[x]?'ok':'')+'">'+(f[x]?'✓ ':i+1+' • ')+names[x]+'</div>').join('');$('tip').textContent=tips[req.find(x=>!f[x])]||'اكتملت المكالمة. جرّب طلبًا تانيًا.'}
function tab(i){cur=i;$('tabs').innerHTML=tabs.map((x,j)=>btn(x,'tab('+j+')',i==j?'on':'')).join('');$('result').innerHTML='';render();progress();storeDraft()}
function mark(x){f[x]=true;tab(cur)}
const facts=o=>'<div class="facts">'+Object.entries(o).map(([a,b])=>'<div><small>'+a+'</small><b dir="auto">'+Esc(b)+'</b></div>').join('')+'</div>',go=(a,x)=>btn(a,"mark('"+x+"')",f[x]?'on':''),field=(a,n)=>'<label>'+a+'<input autocomplete="off" id="'+n+'" value="'+Esc(v[n]||'')+'" oninput="v[this.id]=this.value.trim();storeDraft()"></label>',select=(a,n,obj)=>'<label>'+a+'<select id="'+n+'" onchange="v[this.id]=this.value;storeDraft()"><option value="">— اختار —</option>'+Object.entries(obj).map(([x,y])=>'<option value="'+x+'" '+(v[n]==x?'selected':'')+'>'+y+'</option>').join('')+'</select></label>',msg=t=>'<div class="message">'+t+'</div>',check=(n,t)=>'<label><input type="checkbox" id="'+n+'" '+(v[n]?'checked':'')+' onchange="v[this.id]=this.checked;storeDraft()"> '+t+'</label>'
function error(t){errors++;$('result').innerHTML='<div class="message err">'+t+'</div>';$('result').scrollIntoView({block:'nearest'})}
function valid(stop){let a=req.slice(0,req.indexOf(stop)).find(x=>!f[x]);if(a){error('ناقصك خطوة • '+tips[a]);return false}return true}
function resetAdfSearch() {
  for (const key of ["city", "tel", "side", "tc", "follow", "mobile", "alt", "nt"]) delete v[key];
  delete f.lookup;
  delete f.form;
  tab(6);
}
function render(){let s='<h2>'+tabs[cur]+'</h2>',active=is('bill')?'Suspended':'Active'
if(f.end){$('ops').innerHTML='<span class="pill">✓ اكتملت المكالمة</span><h2>'+actions[answer]+'</h2>'+msg(cases[idx][2])+facts({'Reference':number||'Follow-up only','محاولات التصحيح':errors})+(notes?help('نص المتابعة',Esc(notes)):'')+btn('المكالمة التالية','start('+(idx+1)%cases.length+')','primary')+' '+btn('كل الطلبات',"show('calls')");return}
switch(cur){
case 0:s+='<p>راجع الحساب والخدمة قبل ما تبدأ الفحص.</p><div class="tabs">'+go('Overview','acct')+go('Supplementary Offering','offer')+go('Billing','billing')+go('Free Resource','free')+'</div>'
s+='<div class="bssbox"><span class="pill">FTTH</span><div><small>Subscriber • '+line+'</small><b>'+nameC+'</b></div><div style="margin-right:auto"><small>Service</small><b>'+(is('voice')?'FV':'FBB + FV')+'</b></div></div>'
if(f.acct)s+=facts({Customer:nameC,'Subscriber Status':active,Service:is('voice')?'Fixed Voice':'FTTH • FBB + FV','Line No':line})
if(f.offer)s+=facts({[line+' • Fixed Voice']:active,[line+' • FBB']:is('voice')?'Not subscribed':'Controlled',Reason:is('bill')?'Non Payment • FV':'—'})
if(f.billing)s+=facts({'Outstanding (EGP)':is('bill')?120:0,Payment:is('bill')?'Overdue':'Paid'})
if(f.free)s+=facts({'Free Resource':is('voice')?'—':'Home Internet',Remaining:is('voice')?'—':'84 GB'})
break
case 1:s+='<div class="tabs">'+go('Port Details','port')+go('Subscriber Database Logs','log')+go('Port Actions','pa')+'</div>'
if(!is('voice'))s+='<div class="bssbox"><div class="ring">60%</div><div><small>Offer management • Data remaining</small><b dir="ltr">84 / 140 GB</b></div></div>'
if(f.port)s+=facts({'Account Number':account,Outage:is('out')?'Possible • check IR':'No record','Frame / Card / Port':'0 / 4 / 8','Port Type':'FTTH'})
if(f.log)s+=facts({'Last successful session':logs})
if(f.pa)s+='<div class="tabs">'+go('Get All Online Values','serial1')+go('Get Serial on Port','serial2')+'</div>'+facts({'ONT Serial':f.serial1?serial:'—','Port Serial':f.serial2?(is('dup')?'SIM00999':serial):'—'})
break
case 2:s+=field('Account Number','acc')+btn('Search',"v.acc===account&&f.port?mark('search'):error('راجع رقم الحساب من Port Details في CST 360')",'primary')
if(f.search)s+=facts({'Account Number':account,Hostname:host})+go('OLT Diagnostics','olt')
if(f.olt)s+=' '+go('Real Time Diagnostics','diag')
if(f.diag)s+=facts({'OLT Status':'In Service','ONT Status':state,'Affected ONTs':is('group','out')?'All • same segment':is('unms')?'0':'1','Clear View':is('weak')?'ONT is degraded':state,'Frame / Card / Port':'0 / 4 / 8'})
break
case 3:s+=field('Hostname','hn')+btn('Search IR',"v.hn?.toUpperCase()===host&&f.search?mark('ir'):error('طابق Hostname من نتيجة البحث في ASSIA')",'primary')
if(f.ir)s+=is('out')?facts({Record:'IR-074 • Open',Scope:'0 / 4 / 8','Remaining SLA':'02h • مثال تدريبي'}):msg('No matching record • راجع نطاق الأجهزة المتأثرة قبل اعتبارها مشكلة فردية.')
break
case 4:s+=go('Current Activity','order')
if(f.order)s+=facts({'Order Type':is('mig')?'Migration':job?'New Subscription':'No active order','Current Activity':({home:'Home Visit',sd:'Network Activation',fo:'Survey',mig:'Call Back to CRM'})[k]||'—','Time in activity':({home:'12 hours',sd:'2 hours',fo:'6 days'})[k]||'—','Effective Date':is('mig')?'3 days ago':'—','CPE Delivery Method':is('home')?'Installation Visit':'—',Error:'None',Status:job?'Executing':is('mig')?'Completed':'—'})
break
case 5:s+=go('سؤال العميل عن اللمبات والتوصيلات','wire')
if(f.wire)s+=facts({'ONT Model':model,Power:'On',LOS:blink||is('weak','unms')?'Off':'Red',PON:blink?'Blinking':is('weak','unms')?'Stable':'Off',Cables:'Checked • OK'})
if(op&&!f.save){s+='<div class="ltr">'+field('Customer Name','cn')+field('ONT Model','md')+select('Physical • Problem','type',{down:actions.down,weak:actions.weak,wcap:'WCAP'})+select('Check Line State from ASSIA','ls',{'In Service':'In Service','Out of Service':'Out of Service'})+'</div>'+btn('Generate Update','generate()','primary')
if(f.gen)s+='<textarea readonly dir="ltr" id="update">'+Esc(notes)+'</textarea>'+btn('نسخ التحديث',"copyNote()")+' '+btn('افتح ADF','tab(6)')
if(f.lookup&&is('scope')&&!f.save)s+=msg('محاكاة فرع الملاحظات الميدانية فقط. راجع ص ٧١ في الدليل الأصلي، وتأكد من الويكي قبل اختيار مسار واحد.')+go('Broadband','broad')+(f.broad?check('wiki','تأكدت في السيناريو من مسار SLS وعدم وجود تذكرة مكررة')+btn('Create SLS Ticket','sls()','primary'):'')}
else s+='<p>راجع الفحوص وحدد الإجراء من تبويب قرار المكالمة.</p>'
break
case 6:s+='<div class="ltr"><div class="row2">'+field('City Code','city')+field('Tel No','tel')+'</div>'+btn('Search',"v.city==='02'&&v.tel===line?mark('lookup'):error('راجع الكود 02 ورقم الخط المحلي أعلى الصفحة')",'primary')+(!f.save?' '+btn('Reset','resetAdfSearch()'):'')+'</div>'
if(f.lookup){s+=msg(is('open')?'Open • ADF-2051 • Data & Voice Down':is('scope')?'Not in Scope • No technical or commercial data. راجع مسار الاستثناء في Ticket Maker.':'No open complaint')
if(op&&!is('scope')&&!f.save)s+=go(is('open')?'Update Complain':'Create Complain','form')
if(f.form&&!f.save)s+='<div class="ltr">'+(is('open')?'':field('Complain Side Code','side')+select('Complain Type Code','tc',{51:'51 • Data & Voice Down',52:'52 • High Attenuation',55:'55 • WCAP'})+field('Follow Up No','follow')+field('Mobile No','mobile')+field('Secondary Tel No','alt'))+'<label>Notes<textarea id="nt" oninput="v.nt=this.value.trim();storeDraft()">'+Esc(v.nt||'')+'</textarea></label>'+btn('إدراج آخر تحديث',"v.nt=notes;tab(6)")+' '+btn('Save','saveADF()','primary')+'</div>'}
break
case 7:if(req.includes('tt')&&!f.tt)s+='<div class="panel"><b>New Ticket • نموذج تدريبي</b>'+select('Assignment', 'team', {sd:'SD Team – Delay',fo:'FO Fiber – Delay',unms:'UNMS • Voice',dup:'FTTH Field Support',noc:'NOC'})+'<label>Ticket Notes<textarea id="descr" oninput="v.descr=this.value.trim();storeDraft()">'+Esc(v.descr||'')+'</textarea></label>'+btn('Save Ticket','createTT()','primary')+'</div>'
if(f.tt)s+=msg('تم إنشاء تذكرة تدريبية برقم '+number+'<p>'+Esc(v.descr)+'</p>')
s+=select('إيه الإجراء المناسب؟','action',actions)
if(op&&!is('scope','open'))s+=select('المدة التدريبية','sla',{12:'12 H',24:'24 H',48:'48 H'})+check('power','طلبت من العميل يسيب الـONT شغال طول المتابعة')
if(op||f.tt)s+=field('رقم البلاغ اللي هتقوله للعميل','ref')
if(is('fo','sd'))s+=select('مدة تذكرة التأخير','delay',{24:'24 H',72:'72 H',12:'12 WH'})
s+=check('tell','شرحت للعميل النتيجة والخطوة الجاية بدون وعد غير موثّق')+btn('تأكيد وإنهاء المكالمة','finish()','primary')
}
if(f.save)s+=msg('تم الحفظ في المحاكاة • '+number+'  '+btn('قرار المكالمة','tab(7)'))
$('ops').innerHTML=s}
function generate(){if(!valid('gen'))return
if(v.cn!==nameC||v.md?.toUpperCase()!==model)return error('طابق الاسم من BSS والموديل من رد العميل.')
if(v.ls!==state)return error('راجع ONT Status في ASSIA. اتأكد إنك بتقرأ حالة الجهاز الصحيح.')
if(v.type!==mode)return error('راجع اللمبات وClear View وسجل الاتصال قبل تحديد التصنيف.')
notes=[nameC,model,actions[mode],state,'LOS '+(blink||is('weak')?'Off':'Red'),'PON '+(blink?'Blinking':is('weak')?'Stable':'Off'),'No outage • SN matched • cabling checked',blink?logs:'',is('mig')?'Migration effective 3 days ago':''].filter(Boolean).join(' | ');mark('gen')}
function copyNote(){$('update').select();try{document.execCommand('copy')}catch{}$('result').innerHTML=msg('التحديث جاهز. في ADF تقدر تستخدم زر إدراج آخر تحديث.')}
function saveADF(){if(!valid('save'))return
if(!is('open')&&(v.side?.toUpperCase()!=='20FTTH'||Number(v.tc)!==code))return error('راجع كود الجهة 20FTTH ونوع الشكوى في الدليل.')
if(!is('open')&&(v.follow!=='01000000001'||(is('voice')?(v.mobile||v.alt):(v.mobile!=='01000000002'||v.alt!=='01000000002'))))return error('راجع رقم المتابعة والبديل من أعلى المكالمة. لو مفيش بديل سيب حقوله فاضية.')
if(v.nt!==notes)return error('راجع Notes وانقل النص الناتج من Generate Update.')
number=is('open')?'ADF-2051':'ADF-'+(3100+idx);mark('save')}
function sls(){if(!valid('save'))return;if(!v.wiki)return error('راجع اختلاف الإجراء قبل تسجيل التذكرة.');number='SLS-3912';mark('save')}
function createTT(){if(!valid('tt'))return;if(v.team!==k)return error('راجع نوع العطل أو المرحلة الحالية قبل اختيار الفريق.');if((v.descr||'').length<10)return error('اكتب ملخص للفحص والسبب في عشر حروف على الأقل.');number='TT-'+(6500+idx);mark('tt')}
function finish(){if(!valid('end'))return;if(v.action!==answer)return error('القرار مش متوافق مع الفحص. راجع نتائج الحالة أو افتح الحل من طلبات العملاء.')
if((op||f.tt)&&v.ref!==number)return error('انقل رقم البلاغ الظاهر بعد الحفظ.')
if(op&&!is('scope','open')&&(Number(v.sla)!==(blink?48:24)||!v.power))return error('راجع مدة نوع الشكوى واطلب بقاء الجهاز شغال.')
if(is('fo','sd')&&Number(v.delay)!==(is('fo')?24:72))return error('راجع مدة تذكرة التأخير منفصلة عن مدة المرحلة.')
if(!v.tell)return error('وضّح للعميل الخطوة الجاية الأول.')
scores[k]=true;try{localStorage.setItem('ftth-scores-v3',JSON.stringify(scores))}catch{}mark('end')}
let resume;
try { resume = JSON.parse(localStorage.getItem(stateKey)); } catch {}
start(cases[resume?.idx] ? resume.idx : 0, resume || {});
openLocation();
