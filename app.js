app.oninput=e=>{const t=e.target,row=t.closest('[data-row]');
 if(t.id=='cdate'){cdate=t.value>day()?'':t.value;return render()}
 if(t.id=='ps'){app.querySelectorAll('.box [data-pick]').forEach(x=>x.hidden=!norm(t.value).split(' ').every(w=>x.dataset.name.includes(w)));return}
 if(t.id=='cq'){app.querySelectorAll('[data-cart]').forEach(x=>x.hidden=!x.dataset.name.includes(norm(t.value)));return}
 if('qty'in t.dataset||'cost'in t.dataset)return cartTotal();
 if(t.id=='q')q=t.value;if(t.id=='note'){S.notes[sel]=t.value;S.rev++;put()}if(t.id=='shop'||t.id=='desc'){S[t.id]=t.value;S.rev++;put();if($('#inv'))$('#inv').value=invText()}if(t.id=='photo'&&t.files[0]){const u=URL.createObjectURL(t.files[0]);loadImg(u).then(i=>{const k=Math.min(1,800/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);S.photo=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(u);save('Foto guardada')}).catch(()=>say('No se pudo leer esa imagen.'))}if(t.id=='hd')hd=t.value;
 if(row){if(S.draft.day!=cd())S.draft={day:cd()};const d=S.draft[row.dataset.row]||={};d['dev' in t.dataset?'dev':'fin']=t.value;put();}
 sure='';if('conv'in t.dataset)calc();filter()};
app.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset,_k=d.key&&press(d.key),p=S.P.find(x=>x.id==(d.send||d.edit||d.del));
 if('go'in d){open=fopen=false;S.role=d.go;put();q=cat=sub=hd='';role=d.go;tab=role=='v'?'Cierre':'Almacén';form=null;sure='';sel=day();return render()}
 if('cat'in d||'sub'in d){if('cat'in d){cat=d.cat;sub=''}else sub=d.sub;$('#chips').innerHTML=chips();return filter()}
 if(d.remind){S.remind=+d.remind;return save('Recordatorio cambiado')}
 if(d.tool){tool=tool==d.tool?'':d.tool;if(tool!='q'&&d.tool=='q'){q='';$('#q').value=''}
  document.querySelectorAll('[data-pop]').forEach(e=>e.hidden=e.dataset.pop!=tool);document.querySelectorAll('[data-tool]').forEach(e=>e.classList.toggle('on',e.dataset.tool==tool||(e.dataset.tool=='q'&&!!q)||(e.dataset.tool=='f'&&!!cat)));if(tool=='q')$('#q').focus();return filter()}
 if(d.per){per=d.per;return render()}
 if(d.item){form={in:+d.item};return render()}
 if(d.det){form={id:+d.det,det:1};render();return scrollTo(0,0)}
 if(d.buy){form={...S.P.find(x=>x.id==d.buy),buy:1};render();return scrollTo(0,0)}
 if(d.view){S.view=d.view;return save('Acomodo cambiado')}
 if(d.sort){S.sort=d.sort;return save('Orden cambiado')}
 if(d.who){S.who=d.who;return save('Permiso de entradas cambiado')}
 if(d.in){const x=S.P.find(x=>x.id==d.in),n=+$('#n'+x.id).value;if(!Number.isInteger(n)||n<1)return say('Escribe una cantidad válida.');x.e+=n;x.a-=n;mov('Entrada en tienda',x,n);return save(`Entrada en tienda: ${n} de ${x.n}`)}
 if(d.size){S.size=+d.size;return save('Tamaño de letra cambiado')}
 if(d.tab){q=cat=sub=hd=tool='';low=false;form=null;fopen=fopen&&['Finanzas','Calendario','Ajustes'].includes(d.tab);tab=d.tab;sure='';return render()}
 if(d.day){sel=d.day;return render()}
 if(d.month){month=new Date(month.getFullYear(),month.getMonth()+ +d.month,1);return render()}
 if(d.mode){S.mode=d.mode;return save('Modo cambiado')}
 if(d.themeName){S.theme=d.themeName;return save('Colores cambiados')}
 if(d.send){const n=+$('#s'+p.id).value;if(!Number.isInteger(n)||n<1||n>p.a)return say(`Escribe una cantidad entre 1 y ${p.a}.`);p.a-=n;p.e+=n;mov('Envío a tienda',p,n);return save(`Enviado a la tienda: ${n} de ${p.n}`)}
 if(d.edit){form={...p};render();return scrollTo(0,0)}
 if(d.del){if(sure!='del'+p.id){sure='del'+p.id;return render()}S.P=S.P.filter(x=>x!=p);form=null;sure='';return save('Producto borrado. Los cierres anteriores se conservan.')}
 const a=d.act;
 if(a=='wipeall'){if($('#wp').value!==S.pass)return say('Contraseña incorrecta.');if($('#wc').value.trim().toUpperCase()!=='BORRAR')return say('Escribe BORRAR para confirmar.');
  backup(true);Object.assign(S,{P:[],days:{},mov:[],log:[],gastos:[],memo:[],bills:[],sign:{},notes:{},closeAt:{},rates:{},draft:{},seq:0,ops:[],done:[],known:{}});S.reset=Math.max(Date.now(),(S.reset||0)+1);delete S.snap;delete S.ver;delete S.lver;sure='';form=null;return save('Borrado general hecho. Llegará a los demás equipos al conectarse.')}
 if(a=='alset'){const t=$('#al').value,m=$('#alm').value.trim();if(!t)return say('Elige la hora.');const[hour,minute]=t.split(':').map(Number);return NAT.LanServer.alarm({hour,minute,message:m||'Gestor de tienda'}).then(()=>say(`Alarma puesta a las ${t}.`)).catch(()=>say('No se pudo poner la alarma en este teléfono.'))}
 if(a=='allist')return NAT.LanServer.alarm({list:true}).catch(()=>say('Abre la app Reloj del teléfono.'));
 if(a=='nsv'){Object.assign(NT(),{freq:$('#nfreq').value,hour:$('#nhour').value||'09:00'});save('Notificaciones guardadas');return plan(true)}
 if(a=='nstock'||a=='nnotes'){const k=a=='nstock'?'stock':'notes';NT()[k]=!NT()[k];save('Notificaciones actualizadas');return plan(true)}
 if(a=='ntest')return testNote().catch(()=>say('No se pudo enviar la prueba.'));
 if(a=='bg'){S.bg=S.bg===false;save('Segundo plano '+(S.bg?'activado':'desactivado'));return bgCheck()}
 if(a=='bk')return backup(false);
 if(a=='hub'){const typed=$('#hkey')?.value.trim();if(typed&&typed.length<4)return say('La clave necesita al menos 4 números.');S.lanKey=typed||S.lanKey||String(Math.floor(100000+Math.random()*900000));NAT.LanServer.start({key:S.lanKey,reset:true}).then(()=>{S.lanMode='hub';delete S.lbase;S.lver=0;save('Red activada')}).catch(()=>say('No se pudo crear la red.'));return}
 if(a=='join'){const ip=$('#lip').value.trim(),k=$('#lkey').value.trim();if(!/^\d+\.\d+\.\d+\.\d+$/.test(ip)||!k)return say('Escribe la dirección y la clave.');return joinHub(ip,k)}
 if(a=='find')return findHub();
 if(a=='lanoff'){if(S.lanMode=='hub')NAT.LanServer.stop();delete S.lanMode;delete S.lbase;delete S.lver;sure='';return save('Red desactivada')}
 if(d.choose){const p=S.P.find(x=>x.id==d.choose);$('#rp').value=p.id;$('#chosen').innerHTML=`Elegido: <b>${esc(p.n)}</b>`;app.querySelectorAll('.pi').forEach(x=>x.classList.toggle('on',x===b));return}
 if(a=='osave'&&!$('#rp').value)return say('Elige un producto.');
 if(a=='pass'&&S.pass&&$('#op').value!==S.pass)return say('La contraseña actual no es correcta.');
 if(a=='fpass'&&S.fpass&&$('#of').value!==S.fpass)return say('La contraseña actual de finanzas no es correcta.');
 if(d.step){const e=b.closest('[data-cart]').querySelector('[data-qty]');e.value=Math.max(0,(+e.value||0)+ +d.step)||'';return cartTotal()}
 if(a=='cart'){form={cart:1};return render()}
 if(a=='csave')return cartSave();
 if(d.bimg)return billImg(S.bills.find(x=>x.id==d.bimg));
 if(d.bvoid){if(sure!='b'+d.bvoid){sure='b'+d.bvoid;return render()}const bl=S.bills.find(x=>x.id==d.bvoid),l=S.mov.filter(m=>m.bill==bl.id&&canVoid(m));sure='';if(!l.every(voidCheck))return say('Parte de esa compra ya salió del almacén. No se puede anular.');l.forEach(voidMov);bl.void=true;return save('Compra anulada')}
 if(d.void){const[num,t]=d.void.split('|'),m=S.mov.find(m=>m.num==num&&m.t==t);if(sure!='v'+num){sure='v'+num;return render()}sure='';if(!voidCheck(m))return say('Ya no están esas unidades. No se puede anular.');voidMov(m);return save(`Anulado: ${m.type} de ${m.n}`)}
 if(a=='fixopen'){form={fix:sel};return render()}
 if(a=='fixsave')return fixDay();
 if(a=='closer'){S.closer=S.closer?'':S.devId;return save('Permiso de cierre cambiado')}
 if(a=='pick'){S.pick=S.pick===false;cdate='';return save('Opción de fecha cambiada')}
 if(a=='quick'){S.quick=$('#quick').value;return save('Botones rápidos guardados')}
 if(a=='close'&&S.closer&&S.closer!==S.devId)return say('Los cierres se hacen en otro equipo.');
 if(a=='close'&&later(cd()))return say('Hay un cierre posterior. La dueña debe usar Corregir en el calendario.');
 if(a=='check'){const out=t=>{const e=$('#chk');if(e)e.textContent=t};out('Comprobando…');rpc('sincronizar',{p_codigo:S.code,p_dispositivo:S.devId,p_version:S.ver||0,p_datos:null}).then(r=>out(`✅ Conexión y código correctos. ${r.version==(S.ver||0)?'Este equipo tiene la última versión.':'Hay cambios nuevos en la nube: toca Sincronizar ahora.'}`)).catch(e=>out('❌ '+netMsg(e)));return}
 if(a=='unlink'){if(sure!='unlink'){sure='unlink';return render()}delete S.code;delete S.base;delete S.ver;sure='';syncErr='';return save('Código quitado. Tus datos siguen en este equipo.')}
 if(d.note!==undefined){const n=S.memo.find(x=>x.id==d.note);color=n?.c||COLORS[0];form={note:+d.note};return render()}
 if(d.color){color=d.color;app.querySelectorAll('.dot').forEach(e=>e.classList.toggle('sel',e.dataset.color==color));return}
 if(a=='notes'){form={notes:1};sure='';return render()}
 if(a=='nsave'){const title=$('#nt').value.trim(),body=$('#nb').value.trim();if(!title&&!body)return say('La nota está vacía.');let n=S.memo.find(x=>x.id==form.note);if(!n){n={id:Date.now(),who:role};S.memo.unshift(n)}Object.assign(n,{title,body,t:title,c:color,f:$('#nf').value,h:$('#nh').value,u:Date.now()});form={notes:1};return save('Nota guardada')}
 if(a=='ndone'){const n=S.memo.find(x=>x.id==form.note);n.done=!n.done;form={notes:1};return save('Nota actualizada')}
 if(a=='ndel'){if(sure!='n'+form.note){sure='n'+form.note;const b2=$('[data-act=ndel]');b2.textContent='Confirmar borrado';return}S.memo=S.memo.filter(x=>x.id!=form.note);sure='';form={notes:1};return save('Nota borrada')}
 if(a=='madd'){const t=$('#mt').value.trim();if(!t)return say('Escribe la nota.');S.memo.unshift({id:Date.now(),t,f:$('#mf').value,who:role});return save('Nota guardada')}
 if(d.gdel){if(sure!='g'+d.gdel){sure='g'+d.gdel;return render()}S.gastos=S.gastos.filter(x=>x.id!=d.gdel);sure='';return save('Gasto borrado')}
 if(a=='gasto'){form={gasto:1};return render()}
 if(a=='own'){form={own:1};return render()}
 if(a=='gsave'){const desc=$('#gd').value.trim(),m=+$('#gm').value,f=$('#gf').value;if(!desc||!(m>0)||!f)return say('Completa el gasto.');S.gastos.unshift({id:Date.now(),d:f,desc,m});form=null;return save('Gasto guardado: '+desc)}
 if(a=='osave'){form.id=+$('#rp').value;const n=S.seq;adjust();if(S.seq!=n){form=null;render()}return}
 if(a=='reset'){if(S.fpass&&!fopen)return say('Entra primero en Finanzas.');if(sure!='reset'){sure='reset';return render()}
  delete S.code;delete S.base;delete S.ver;if(S.lanMode=='hub')NAT?.LanServer.stop();for(const k of['lanMode','lver','synced','snap','reset'])delete S[k];Object.assign(S,{ops:[],done:[],known:{},bills:[],memo:[],gastos:[],P:[],days:{},mov:[],log:[],sign:{},notes:{},closeAt:{},draft:{},rates:{},seq:0});sure='';form=null;return save('Datos borrados solo en este equipo. Activa un código para volver a cargarlos.')}
 if(a=='hide'){const x=S.P.find(p=>p.id==(form.id||form.in));x.hide=!x.hide;save((x.hide?'Oculto al compartir: ':'Se comparte: ')+x.n)}
 if(a=='low'){form={low:1};return render()}
 if(a=='tools'){form={tools:1};return render()}
 if(a=='min'){const x=S.P.find(p=>p.id==form.id),v=+$('#min').value;if(!(v>=0))return say('Cantidad no válida.');x.min=v;save('Aviso de existencias guardado: '+x.n)}
 if(a=='adjust')adjust();
 if(a=='iopen'){form={share:1};return render()}
 if(a=='icopy'||a=='ishare'){const t=$('#inv');if(a=='ishare'&&NAT){NAT.Share.share({text:t.value}).catch(()=>{});return}if(a=='ishare'&&navigator.share)navigator.share({text:t.value}).catch(()=>say('Copia el texto para compartirlo.'));else{t.select();try{navigator.clipboard.writeText(t.value).then(()=>say('Inventario copiado'),()=>say('Copia el texto del cuadro'))}catch(x){say('Copia el texto del cuadro')}}}
 if(a=='iimg')shareImg();
 if(a=='icard')cardImg();
 if(a=='cats'){S.nocat=!S.nocat;save(S.nocat?'Compartir sin categorías':'Compartir con categorías')}
 if(a=='activate'){const code=$('#code').value.trim();if(!code)return say('Escribe el código.');say('Comprobando…');rpc('activar',{p_codigo:code,p_dispositivo:S.devId}).then(()=>join(code)).catch(e=>{if(/otro equipo/.test(e.message)){form={rec:{code,move:true}};return render()}say(netMsg(e))})}
 if(a=='move')fetchCopy(form.rec.code).catch(e=>say(netMsg(e)));
 if(a=='cloud'){if(!S.code&&!S.lanMode)return say('Activa este equipo en Ajustes, apartado Nube.');if(!navigator.onLine&&!S.lanMode)return say('Sin internet. Se subirá al volver la conexión.');S.rev++;sync(true).then(()=>say(status()))}
 if(a=='now'){if(busy)return say('Sincronizando…');S.rev++;sync().then(()=>say(status()))}
 if(a=='install'){if(installEvt){installEvt.prompt();installEvt=null}else say('Usa la opción del navegador que se explica debajo.')}
 if(a=='nophoto'){delete S.photo;save('Foto quitada')}
 if(a=='update')updates();
 if(a=='funlock'){if($('#fp').value!==S.fpass)return say('Contraseña incorrecta.');fopen=true;render()}
 if(a=='fpass'){const v=$('#nf').value;if(v.length<4)return say('Usa al menos 4 caracteres.');S.fpass=v;fopen=true;save('Contraseña de finanzas guardada')}
 if(a=='rate'){const v=+$('#rate').value;if(!(v>0))return say('Escribe una tasa válida.');S.rate=v;S.rates[day()]=v;save('Tasa del dólar: '+v)}
 if(a=='buy'){const x=S.P.find(x=>x.id==form.id),n=+$('#bq').value,c=+$('#bc').value,v=+$('#bv').value;if(!(Number.isInteger(n)&&n>0&&c>=0&&v>=0&&$('#bc').value&&$('#bv').value))return say('Revisa la compra.');x.lots.push({q:n,c});x.a+=n;x.costo=c;x.venta=v;mov('Compra',x,n);form=null;save(`Compra: ${n} de ${x.n}`)}
 
 if(a=='unlock'){if($('#pw').value!==S.pass)return say('Contraseña incorrecta.');open=true;render()}
 if(a=='pass'){const v=$('#np').value;if(v.length<4)return say('Usa al menos 4 caracteres.');S.pass=v;open=true;save('Contraseña del almacén guardada')}
 if(a=='clear'){delete S.sign[sel];save('Firma borrada: '+fdate(sel))}
 if(a=='text'){const t=$('#txt');t.value=report(sel).join('\n');t.hidden=false;t.select();try{navigator.clipboard.writeText(t.value).then(()=>say('Texto copiado'),()=>say('Copia el texto del cuadro'))}catch(x){say('Copia el texto del cuadro')}}
 if(a=='img'){const k=sel,l=pieces(k);Promise.all(l.map(png)).then(b=>giveAll(b.map((x,n)=>[l.length>1?`cierre-${k}-parte${n+1}.png`:`cierre-${k}.png`,x])))}
 if(a=='pdf')toPdf(pieces(sel),`cierre-${sel}.pdf`);
 if(a=='ipdf')shareImg(true);
 if(a=='new'){form={};render()}
 if(a=='cancel'){form=null;render()}
 if(a=='prod'){const v={};for(const k of['n','cat','sub','costo','venta','a']){v[k]=$('#f_'+k).value.trim();if(!v[k]&&k!='sub'&&k!='cat')return say('Completa nombre, precios y cantidad.')}v.cat=v.cat||'General';
  for(const k of['costo','venta','a']){v[k]=+v[k];if(!(v[k]>=0))return say('Los precios y cantidades no pueden ser negativos.')}
  if(!v.n)return;const twin=S.P.find(p=>p.id!=form.id&&norm(p.n)==norm(v.n));if(twin&&sure!='dup'){sure='dup';return say('Ya existe un producto con ese nombre. Toca Guardar otra vez si quieres repetirlo.')}
  const why=$('#f_why')?.value.trim();if(form.id&&v.a!=S.P.find(p=>p.id==form.id).a&&!why)return say('Escribe el motivo del cambio de cantidad.');
  if(form.id){const x=S.P.find(x=>x.id==form.id),n=v.a-x.a;if(n>0)x.lots.push({q:n,c:v.costo});if(n<0)take(x,-n);Object.assign(x,v);if(n)mov('Ajuste',x,n,{note:why,where:'almacén'})}else S.P.push({id:Date.now(),t:0,e:0,lots:[{q:v.a,c:v.costo}],...v});if(!form.id&&v.a>0)mov('Compra',S.P.at(-1),v.a);form=null;save('Producto guardado')}
 if(a=='close'){const{list,bad,blank}=read();if(bad)return say('Hay cantidades incorrectas. Revísalas.');
  if(blank&&sure!='close'){sure='close';b.textContent='Confirmar cierre';return say(`${blank} sin contar: se tomarán como sin ventas. Pulsa otra vez para confirmar.`)}
  const old=S.days[cd()]||[];list.forEach(x=>{const p=S.P.find(y=>y.id==x.id),o=old.find(r=>r.id==x.id);p.a+=x.dev-(o?o.dev:0);if(o?.used)p.lots.unshift(...o.used.map(l=>({...l})));x.used=take(p,x.ini+x.ent-x.dev-x.fin);x.cg=x.used.reduce((s,l)=>s+l.q*l.c,0);p.t=x.fin;p.e=0});
  S.mov=S.mov.filter(m=>!(m.type=='Venta'&&m.day==cd()));list.forEach(x=>{const n=x.ini+x.ent-x.dev-x.fin;if(n>0)mov('Venta',x,n,{day:cd(),cost:x.cg/n,price:x.venta})});S.days[cd()]=[...list,...old.filter(o=>!list.some(x=>x.id==o.id))];sure='';S.draft={};delete S.sign[cd()];S.rates[cd()]=S.rate;S.closeAt[cd()]=Date.now();sel=cd();month=new Date;tab='Calendario';save('Cierre guardado');S.bkDay='';setTimeout(()=>backup(true),1500)}
 if(a=='dev'){S.dev=!S.dev;save('Devoluciones cambiadas')}
 if(a=='perm'){S.edit=!S.edit;save('Permiso cambiado')}
 if(a=='export'){const at=Date.now();give(`gestor-respaldo-${day()}.json`,new Blob([clean()],{type:'application/json'})).then(ok=>{if(ok){S.backupAt=at;save('Copia de seguridad guardada')}})}
 if(a=='import'){const file=$('#bkfile').files[0];if(!file)return say('Elige primero el archivo.');file.text().then(t=>{let v;try{v=JSON.parse(t);if(!Array.isArray(v.P)||!v.days||!themes[v.theme])throw 0}catch(x){return say('Pega una copia completa y válida.')}
  if(sure!='import'){sure='import';$('[data-act=import]').textContent='Confirmar restauración';return say('Se reemplazarán los datos actuales. Pulsa otra vez.')}v.notes=v.notes||{};v.closeAt=v.closeAt||{};v.gastos=v.gastos||[];v.memo=v.memo||[];delete v.base;delete v.ver;v.base=S.base;v.ver=S.ver;v.code=S.code;v.devId=S.devId;v.rev=S.rev;v.sent=S.sent;S=v;S.mov=S.mov||[];S.seq=S.seq||0;S.log=S.log||[];S.sign=S.sign||{};S.draft={};S.rates=S.rates||{};S.rate=S.rate||0;S.P.forEach(p=>p.lots=p.lots||[{q:Math.max(0,p.a+p.t+p.e),c:p.costo}]);sure='';save('Copia restaurada')})}
};
let low=false,shareOpen=false;
const hhmm=t=>new Date(t).toLocaleString('es',{hour12:false});
function mov(type,x,n,extra={}){S.mov.unshift({num:++S.seq,t:Date.now(),who:role=='d'?'Dueña':'Vendedora',type,id:x.id,n:x.n,q:n,cost:x.costo,price:x.venta,...extra})}
const isBill=m=>['Compra','Envío a tienda','Entrada en tienda','Entrada'].includes(m.type);
function movCard(m){
 const vb=role=='d'&&canVoid(m)&&!m.bill?`<br><button data-void="${m.num}|${m.t}">${sure=='v'+m.num?'Confirmar anulación':'Anular'}</button>`:m.void?'<br><b>ANULADA</b>':'';const boss=role=='d',u=m.type=='Compra'||m.type=='Entrada'?m.cost:m.price,money1=boss||!['Compra','Anulación de compra','Entrada','Ajuste','Pérdida','Salida','Retiro propio'].includes(m.type);
 return`<div class="k" data-f="${esc(norm(m.n))}" data-d="${day(new Date(m.t))}"><small>${isBill(m)?'Factura':'Registro'} N.º ${String(m.num).padStart(4,'0')} · ${hhmm(m.t)} · ${m.who}</small><br><b>${m.type}: ${esc(m.n)}</b><br>Cantidad ${m.q}${m.where?' en '+m.where:''}${money1?` × ${money(u)} = <b>${money(m.q*u)}</b>`:''}${m.note?'<br>Nota: '+esc(m.note):''}${vb}</div>`}
const seen=m=>role=='d'||(m.type!='Compra'&&m.where!='almacén');
const hideBtn=p=>`<p><button data-act="hide">${p.hide?'🚫 Oculto al compartir: tocar para mostrar':'👁 Se comparte: tocar para ocultar'}</button></p>`;
const isLow=p=>p.a<=(p.min??5);
function groups(){const g={};S.P.filter(p=>!p.hide&&(role=='d'?p.a:0)+p.t+p.e>0).forEach(p=>(g[p.cat||'General']||=[]).push(p));return g}
function invText(){const line=p=>`• ${p.n}: ${money(p.venta)}`,g=groups();
 return[S.shop||'Productos disponibles',...(S.desc?[S.desc]:[]),fdate(day()),...(S.nocat?['',...Object.values(g).flat().map(line)]:Object.entries(g).flatMap(([c,l])=>['',c.toUpperCase(),...l.map(line)]))].join('\n')}
const sharePanel=()=>'<p><button data-act="iopen">📤 Compartir inventario</button></p>';
function win(){
 if(!form)return'';let title,body;const x=S.P.find(p=>p.id==form.id);
 if(form.notes){title='📝 Notas';body=noteList()}
 else if('note' in form){title=form.note?'Editar nota':'Nota nueva';body=noteEdit()}
 else if(form.cart){title='🛒 Compra';body=cartBody()}
 else if(form.fix){title='Corregir '+fdate(form.fix);body=seek+S.days[form.fix].map(x=>`<div class="k" ${tagp(x.n)}><b>${esc(x.n)}</b><br><small>Inicio ${x.ini}, entró ${x.ent}</small><label>Quedaban<input type="number" data-fx="${x.id}" value="${x.fin}"></label></div>`).join('')+'<label>Motivo (obligatorio)<input type="text" id="why"></label><p><button class="pr" data-act="fixsave">Guardar corrección</button></p>'}
 else if(form.gasto){title='➕ Gasto del negocio';body=`<label>¿En qué se gastó?<input type="text" id="gd"></label><label>Importe<input type="number" id="gm"></label><label>Fecha<input type="date" id="gf" value="${day()}"></label><p><button class="pr" data-act="gsave">Guardar gasto</button></p>`}
 else if(form.own){title='🛍️ Retiro para mí';body=`${picker()}<label>¿De dónde lo tomó?<select id="aw"><option>tienda</option><option>almacén</option></select></label><label>Cantidad<input type="number" id="aq"></label><label>Motivo<input type="text" id="an"></label><input type="hidden" id="at" value="Retiro propio"><p><button class="pr" data-act="osave">Registrar retiro</button></p>`}
 else if(form.rec){title='☁️ Recuperar datos';body='<p>Este código está en otro equipo. Al traerlo aquí se cargarán sus datos de la nube y el otro dejará de subir.</p><p><button class="pr" data-act="move">Traer el código a este equipo</button></p>'}
 else if(form.share){title='📤 Compartir inventario';body=`<label>Título<input type="text" id="shop" value="${esc(S.shop||'')}" placeholder="Productos disponibles"></label><p><button data-act="cats">${S.nocat?'Sin categorías':'Con categorías'}: tocar para cambiar</button></p><textarea id="inv" aria-label="Inventario para compartir" style="height:40vh" readonly>${esc(invText())}</textarea><div class="r"><button data-act="icopy">Copiar</button><button data-act="iimg">Imagen</button><button data-act="ipdf">PDF</button>${S.photo?'<button data-act="icard">Tarjeta</button>':''}<button class="pr" data-act="ishare">Compartir</button></div>`}
 else if(form.tools){title='🧰 Herramientas';body=tools()}
 else if(form.low){title='⚠️ Se agotan';body=seek+S.P.filter(isLow).map(p=>`<div class="k" ${tagp(p.n)}><b>${esc(p.n)}</b><br>En almacén: <b>${p.a}</b><br><button data-det="${p.id}">Ver producto</button></div>`).join('')||'<p>No hay productos por agotarse.</p>'}
 else if(form.in){const p=S.P.find(p=>p.id==form.in);title=p.n;body=`<div class="k">En tienda: <div class="big">${p.t+p.e}</div>Precio ${money(p.venta)}${hideBtn(p)}${S.who!='d'?`<label>Cantidad que entra<input type="number" id="n${p.id}"></label><p><button class="pr" data-in="${p.id}">Dar entrada</button></p>`:''}</div>`}
 else if(form.buy){title='Compra de '+form.n;body=[['bq','Cantidad comprada',''],['bc','Costo de cada uno',form.costo],['bv','Precio de venta',form.venta]].map(([k,l,v])=>`<label>${l}<input type="number" id="${k}" value="${v}"></label>`).join('')+'<p><button class="pr" data-act="buy">Guardar compra</button></p>'}
 else if(form.det){title=x.n;body=detail()}
 else{const f=form;title=f.id?'Editar producto':'Producto nuevo';body=[['n','Nombre'],['costo','Cuánto costó cada uno'],['venta','A cuánto se vende'],['a','Cantidad en almacén']].map(([k,l])=>`<label>${l}<input id="f_${k}" type="${k=='n'?'text':'number'}" value="${esc(f[k]??'')}"></label>`).join('')+`<details><summary>Categoría (opcional)</summary>${[['cat','Categoría'],['sub','Subcategoría']].map(([k,l])=>`<label>${l}<input id="f_${k}" type="text" list="l_${k}" value="${esc(f[k]??'')}"></label><datalist id="l_${k}">${uniq(S.P.map(p=>p[k])).map(c=>`<option value="${esc(c)}">`).join('')}</datalist>`).join('')}</details>${f.id?'<label>Motivo (si cambias la cantidad)<input type="text" id="f_why"></label>':''}<p><button class="pr" data-act="prod">Guardar producto</button></p>`}
 return`<div class="ov ${form.notes||'note' in form||form.cart?'full':''}"><div class="box" role="dialog" aria-modal="true"><div class="top"><b>${esc(title)}</b><button data-act="cancel" aria-label="Cerrar">✕</button></div>${body}</div></div>`;
}
function detail(){const x=S.P.find(p=>p.id==form.id),l=S.mov.filter(m=>m.id==x.id);
 return`<div class="k">En almacén <b>${x.a}</b>, en tienda <b>${x.t+x.e}</b><br>Costo ${money(x.costo)}, venta ${money(x.venta)}${x.a<0?'<br>⚠️ Revisar existencias':''}${hideBtn(x)}${S.who!='v'?`<div class="r"><input type="number" id="s${x.id}" placeholder="Cantidad" aria-label="Cantidad a enviar"><button class="pr" data-send="${x.id}">Enviar a tienda</button></div>`:''}<div class="r"><button data-buy="${x.id}">Compra</button><button data-edit="${x.id}">Editar</button><button data-del="${x.id}">${sure=='del'+x.id?'Confirmar':'Borrar'}</button></div></div><details class="k"><summary>Entrada, salida o pérdida</summary><label>Movimiento<select id="at"><option>Entrada</option><option>Salida</option><option>Pérdida</option><option>Retiro propio</option></select></label><label>Lugar<select id="aw"><option>almacén</option><option>tienda</option></select></label><label>Cantidad<input type="number" id="aq"></label><label>Nota (opcional)<input type="text" id="an"></label><p><button class="pr" data-act="adjust">Registrar</button></p></details><details class="k"><summary>Aviso de poco producto</summary><label>Avisar cuando queden<input type="number" id="min" value="${x.min??5}"></label><p><button data-act="min">Guardar aviso</button></p></details><details class="k"><summary>Tránsito (${l.length})</summary>${l.slice(0,40).map(movCard).join('')||'<p>Sin movimientos todavía.</p>'}</details>`}
function adjust(){const x=S.P.find(p=>p.id==form.id),type=$('#at').value,where=$('#aw').value,n=+$('#aq').value,shop=where=='tienda';
 if(!Number.isInteger(n)||n<1)return say('Escribe una cantidad válida.');
 const extra={where,note:$('#an').value.trim()};
 if(type!='Retiro propio'&&!extra.note)return say('Escribe el motivo.');
 if(type=='Entrada'){x.lots.push({q:n,c:x.costo});shop?x.e+=n:x.a+=n}
 else{if(n>(shop?x.t+x.e:x.a))return say('No hay tantas unidades.');extra.loss=take(x,n).reduce((s,l)=>s+l.q*l.c,0);shop?x.e-=n:x.a-=n}
 mov(type,x,n,extra);save(`${type} de ${n}: ${x.n}`)}
const SB='https://msrvdeivvaxfhktrytce.supabase.co',KEY='sb_publishable_fzm8q1f_IKSoMT7hZBtMkg_T8Ib9dDN';
let busy=false,syncErr='',installEvt=null;
let saved={};
function store(){const t=db.transaction('k','readwrite'),o=t.objectStore('k'),{photo,sign,...core}=S;o.put(core,'s');
 const now={photo:photo||'',sign:JSON.stringify(sign||{})};for(const k in now)if(now[k]!==saved[k])o.put(k=='photo'?now[k]:sign||{},k);const done=()=>saved=now;t.addEventListener('complete',done);return t}
const put=()=>{try{store()}catch(e){}};
const clean=()=>JSON.stringify({...S,code:undefined,devId:undefined,snap:undefined,known:undefined,synced:undefined,notif:undefined,bg:undefined,lanMode:undefined,lanIp:undefined,lanKey:undefined,lbase:undefined,lver:undefined,base:undefined,ver:undefined});
async function rpc(fn,body){const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)});const j=await r.json();if(!r.ok)throw Error(j.message||'Error del servidor');return j}
const status=()=>S.lanMode=='hub'&&errs.c&&!syncErr?'✅ Wi-Fi funcionando. La nube se actualizará cuando haya internet.':!S.code&&!S.lanMode?'Sin código: los datos están solo en este equipo.':syncErr?'⚠️ '+syncErr:S.rev!=S.sent?'⏳ Cambios sin subir a la nube':'☁️ Sincronizado: '+new Date(S.lastSync).toLocaleString('es');
const paint=()=>{const e=$('#sb');if(!e)return;e.classList.toggle('syncing',busy&&S.rev!=S.sent);e.classList.toggle('err',!!syncErr);e.classList.toggle('pend',!!S.code&&S.rev!=S.sent&&!syncErr);e.title=status()};
const SHARED=['ops','done','reset','bills','closer','pick','quick','P','days','mov','log','sign','notes','closeAt','rates','rate','rateAt','gastos','memo','seq','who','dev','edit','pass','fpass','shop','desc','photo','nocat'];
const shared=()=>JSON.parse(JSON.stringify(Object.fromEntries(SHARED.map(k=>[k,S[k]]))));
const isObj=x=>x&&typeof x=='object';
const same=(a,b)=>a===b||isObj(a)&&isObj(b)&&Object.keys(a).length==Object.keys(b).length&&Object.keys(a).every(k=>same(a[k],b[k]));
const keyOf=x=>x.num&&x.type?x.t+'|'+x.num+'|'+x.type:x.m&&x.t?x.t+'|'+x.m:x.id;
const keyed=a=>Array.isArray(a)&&a.every(x=>isObj(x)&&keyOf(x)!==undefined);
// historial de cambios: cada guardado se anota como una operación con identificador único
const copy=o=>JSON.parse(JSON.stringify(o));
function diff(a,b,k){if(same(a,b))return;
 if(Array.isArray(b)&&b.length+(a?.length||0)&&keyed(b)&&keyed(a||[])){const A=new Map((a||[]).map(x=>[keyOf(x),x])),B=new Set(b.map(keyOf)),d={add:[],del:[...A.keys()].filter(i=>!B.has(i)),mod:[]};b.forEach(x=>{const i=keyOf(x);if(!A.has(i))d.add.push(x);else{const c=diff(A.get(i),x);if(c)d.mod.push([i,c])}});return d}
 if(isObj(b)&&!Array.isArray(b)&&(a===undefined||isObj(a)&&!Array.isArray(a))){const o={};new Set([...Object.keys(a||{}),...Object.keys(b)]).forEach(x=>{const c=b[x]===undefined?{x:1}:diff(a?.[x],b[x],x);if(c)o[x]=c});return{o}}
 return['a','t','e','seq'].includes(k)&&typeof b=='number'?{n:b-(a||0)}:{v:b}}
function patch(x,d){if('v'in d)return copy(d.v===undefined?null:d.v);if('n'in d)return(x||0)+d.n;
 if(d.add){const m=new Map(d.mod),gone=new Set(d.del),out=(x||[]).filter(i=>!gone.has(keyOf(i))).map(i=>m.has(keyOf(i))?patch(i,m.get(keyOf(i))):i),has=new Set(out.map(keyOf));return[...d.add.filter(i=>!has.has(keyOf(i))).map(copy),...out]}
 const o={...(x||{})};for(const k in d.o){if(d.o[k].x)delete o[k];else o[k]=patch(o[k],d.o[k])}return o}
let recRev;
function record(){if(S.snap&&S.rev===recRev)return;recRev=S.rev;const now=shared();delete now.ops;delete now.done;if(!S.snap){S.snap=now;return}
 const d=diff(S.snap,now);if(!d)return;const op={id:S.devId+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:Date.now(),d,was:{}};
 for(const k in d.o.closeAt?.o||{})op.was[k]=S.snap.closeAt?.[k]||0;
 S.ops=[...(S.ops||[]),op].slice(-300);S.done=[...(S.done||[]),op.id].slice(-5000);S.snap=now}
// lo de la nube o del principal + mis cambios que todavía no tiene
function receive(remote,ch){record();const mine=S.ops||[],known=new Set(S.known?.[ch]||[]);
 if((S.reset||0)>(remote.reset||0))return 1;if(remote.reset&&remote.reset!==S.reset)wiped(remote.reset);
 let st=copy(remote);const done=new Set(st.done||[]),ops=st.ops||[];
 const missing=mine.filter(o=>!done.has(o.id)&&!(!remote.done&&known.has(o.id))&&!(remote.reset&&o.ts<remote.reset)).sort((a,b)=>a.ts-b.ts);
 for(const op of missing){done.add(op.id);ops.push(op);
  if(Object.entries(op.was).some(([k,v])=>st.closeAt?.[k]&&st.closeAt[k]!==v))continue;
  st=patch(st,op.d)}
 st.done=[...done].slice(-5000);st.ops=ops.slice(-300);
 const before=JSON.stringify(S.P)+JSON.stringify(S.days)+JSON.stringify(S.memo);
 SHARED.forEach(k=>{if(st[k]!==undefined&&st[k]!==null)S[k]=st[k];else if(!['reset'].includes(k))delete S[k]});
 S.mov=(S.mov||[]).sort((a,b)=>b.t-a.t);S.log=(S.log||[]).sort((a,b)=>b.t-a.t);
 const d=seed();for(const k of['P','days','mov','log','gastos','memo','bills'])S[k]=S[k]||d[k]||(k=='days'?{}:[]);for(const k of['sign','notes','closeAt','rates'])S[k]=S[k]||{};S.seq=S.seq||0;
 fixLots();S.snap=shared();delete S.snap.ops;delete S.snap.done;S.synced=true;
 if(before!==JSON.stringify(S.P)+JSON.stringify(S.days)+JSON.stringify(S.memo))stale=true;return missing.length}
function fixLots(){S.P.forEach(p=>{p.lots=(p.lots||[]).map(x=>({...x}));let n=Math.max(0,p.a+p.t+p.e)-p.lots.reduce((s,x)=>s+x.q,0);if(n>0)p.lots.push({q:n,c:p.costo});else if(n<0)take(p,-n)})}
let stale=false;
function wiped(t){S.ops=(S.ops||[]).filter(o=>o.ts>t);S.done=S.ops.map(o=>o.id);S.draft={};S.known={};S.reset=t;stale=true}
function refresh(){const el=document.activeElement;if(stale&&(!form||form.det||form.in||form.low)&&!(el&&/INPUT|TEXTAREA|SELECT/.test(el.tagName))){stale=false;render()}}
let running={},errs={},failAt=0,cloudAt=0,bgOn=false;
function bgCheck(){const on=!!(NAT&&S.bg!==false&&(S.lanMode||S.code));if(on!==bgOn){bgOn=on;NAT?.LanServer.background?.({on}).catch(()=>{})}}
async function run(ch){if(running[ch])return;running[ch]=busy=true;paint();const vk=ch=='l'?'lver':'ver',r=S.rev;S.known=S.known||{};let changed=false;
 const call=(v,data)=>ch=='l'?lanCall(v,data):rpc('sincronizar',{p_codigo:S.code,p_dispositivo:S.devId,p_version:v,p_datos:data});
 try{for(let i=0;i<3;i++){record();let got=await call(S[vk]||0,null);const k=new Set(S.known[ch]||[]),pend=(S.done||[]).some(id=>!k.has(id));
    if(!got.datos&&got.version){if(!pend&&S.synced)break;got=await call(-1,null)}
    changed=true;let push=!got.version;if(got.datos){push=receive(got.datos,ch)>0||!got.datos.done;S[vk]=got.version;S.known[ch]=got.datos.done||[]}else S[vk]=0;
    if(!push){S.known[ch]=S.done||[];break}
    record();const mine=shared(),w=await call(S[vk],mine);if(w.ok){S[vk]=w.version;S.known[ch]=mine.done||[];S.synced=true;break}}
  errs[ch]='';if(ch=='l'||!S.lanMode){S.sent=r;S.lastSync=Date.now()}}
 catch(e){errs[ch]=ch=='l'?'No se pudo conectar con el equipo principal. '+(e.message||''):netMsg(e);if(ch=='c')failAt=Date.now()}
 running[ch]=false;busy=!!(running.l||running.c);syncErr=S.lanMode?errs.l||'':errs.c||'';if(changed)put();paint();refresh()}
async function sync(manual){if(!S)return;record();bgCheck();plan();const lan=S.lanMode&&NAT,cloud=S.code&&S.lanMode!='client'&&navigator.onLine,now=Date.now(),jobs=[];
 if(lan)jobs.push(run('l'));
 if(cloud&&(manual===true||(errs.c?now-failAt>30000:now-cloudAt>(document.hidden?15000:3000)||S.rev!=S.sent&&!S.lanMode))){cloudAt=now;jobs.push(run('c'))}
 if(!jobs.length)return paint();await Promise.all(jobs)}
async function findHub(){const key=$('#lkey').value.trim();if(key.length<4)return say('Escribe la clave del equipo.');S.lanKey=key;put();say('Buscando el equipo principal…');
 const own=((await NAT.LanServer.ips()).ips||'').split(' o ').filter(Boolean);
 for(const ip of own){const base=ip.slice(0,ip.lastIndexOf('.')+1),list=Array.from({length:254},(_,i)=>base+(i+1)).filter(x=>x!=ip);
  for(let i=0;i<list.length;i+=32){const found=(await Promise.all(list.slice(i,i+32).map(async x=>{try{const r=await NAT.CapacitorHttp.request({url:`http://${x}:8787/s?k=${key}&v=0`,method:'GET',connectTimeout:1500,readTimeout:3000,responseType:'text'});return{x,s:r.status}}catch(e){return null}}))).find(f=>f&&(f.s==200||f.s==403));
   if(found){if(found.s==403)return say('Encontré un principal, pero la clave no coincide.');return joinHub(found.x,key)}}}
 say('No encontré el principal. Conéctate a su zona Wi-Fi y apaga los datos móviles.')}
function joinHub(ip,key){S.lanMode='client';S.lanIp=ip;S.lanKey=key;S.lver=0;if(S.known)delete S.known.l;save('Conectando con el principal…');setTimeout(sync,300)}
setInterval(()=>{sync();refresh()},1000);addEventListener('focus',sync);addEventListener('online',sync);document.addEventListener('visibilitychange',()=>S&&sync());
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
const cloudBox=()=>notifBox()+lanBox()+(NAT?`<h3>Segundo plano</h3><button data-act="bg">Sincronizar en segundo plano: ${S.bg===false?'no':'sí'}</button>`:'')+`<h3>Respaldo</h3><p>${NAT?'Se guarda solo cada día en Documentos/GestorDeTienda.':'Guarda una copia de los datos.'}</p><button data-act="bk">Guardar copia ahora</button>`+`<h3>Nube</h3>${S.code?`<p><b>Equipo activado</b><br>Código terminado en ${esc(S.code.slice(-4))}<br>${esc(status())}</p><div class="opts"><button data-act="check">🔍 Verificar conexión</button><button class="pr" data-act="now">Sincronizar ahora</button><button data-act="unlink">${sure=='unlink'?'Tocar otra vez para quitarlo':'Cambiar o quitar código'}</button></div><p id="chk"></p>`:'<p>Escribe el código de este equipo.</p><div class="r"><input type="text" id="code" placeholder="GT-XXXX-XXXX-XXXX" aria-label="Código"><button class="pr" data-act="activate">Activar</button></div>'}<h3>Instalar la aplicación</h3><p><button data-act="install">📲 Instalar en este equipo</button></p><small>Computadora (Chrome o Edge): icono de instalar en la barra de direcciones. Android: menú ⋮, Instalar aplicación. iPhone: Compartir, Añadir a pantalla de inicio.</small><h3>Tarjeta de presentación</h3><label>Nombre de la tienda<input type="text" id="shop" value="${esc(S.shop||'')}"></label><label>Descripción corta<input type="text" id="desc" value="${esc(S.desc||'')}"></label><label>Foto<input type="file" id="photo" accept="image/*"></label>${S.photo?`<p><img src="${esc(S.photo)}" alt="Foto de la tienda" style="max-width:100%;max-height:160px;border-radius:14px"></p><button data-act="nophoto">Quitar foto</button>`:''}`;
const loadImg=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const png=c=>new Promise(ok=>c.toBlob(ok));
async function cardImg(){if(!S.photo)return;const img=await loadImg(S.photo),[p1,p2]=themes[S.theme],ih=Math.min(1080,Math.round(1080*img.height/img.width)),[c,g]=sheet(1080,ih+170),sh=img.width*ih/1080;
 g.drawImage(img,0,(img.height-sh)/2,img.width,sh,0,0,1080,ih);g.box(0,ih,1080,170,p1);g.box(0,ih,1080,6,p2);g.put(S.shop||'Nuestra tienda',540,ih+82,54,'#fff',1,'center',1000);g.put(S.desc||'',540,ih+132,30,'#dbe7ff',0,'center',1000);give('tarjeta.png',await png(c))}
async function shareImg(pdf){const pages=[],files=[];const[p1,p2]=themes[S.theme],tones=['#173a6a','#0f6e6a','#8a3b12','#5b2a86','#9c1b41'],g0=groups();
 const list=S.nocat?[['',Object.values(g0).flat().sort((a,b)=>a.n.localeCompare(b.n))]]:Object.entries(g0),parts=[[]],total=list.reduce((s,[c,l])=>s+l.length*78+(c?64:0),0),cap=Math.ceil(total/Math.max(1,Math.ceil(total/1700)))+142;let used=0;
 list.forEach(([cat,l],t)=>{let head=true;l.forEach(p=>{if(used+(head&&cat?142:78)>cap){parts.push([]);used=0;head=true}if(head&&cat){parts.at(-1).push({cat,col:tones[t%5]});used+=64}head=false;parts.at(-1).push({p,col:tones[t%5]});used+=78})});
 for(const[k,items]of parts.entries()){const H=190+items.reduce((s,x)=>s+(x.cat?64:78),0)+70,[c,g]=sheet(1080,H);
  g.box(0,0,1080,184,p1);g.box(0,184,1080,6,p2);g.put(S.shop||'Productos disponibles',48,74,52,'#fff',1,'left',980);g.put(S.desc||'',48,120,28,'#fff',0,'left',980);g.put('Listado actualizado · '+new Date().toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'}),48,160,25,'#dbe7ff');
  let y=190,n=0;items.forEach(x=>{if(x.cat){g.box(0,y,1080,60,x.col);g.put(x.cat.toUpperCase(),48,y+41,30,'#fff',1);y+=64;n=0}else{g.box(0,y,1080,78,x.col+(n++%2?'0d':'1f'));g.box(0,y,10,78,x.col);g.put(x.p.n,48,y+50,32,'#14182b',1,'left',750);g.put(money(x.p.venta),1032,y+50,34,x.col,1,'right');y+=78}});
  g.put('Precios en pesos cubanos',48,y+45,22,'#8a93a5');if(parts.length>1)g.put(`Parte ${k+1} de ${parts.length}`,1032,y+45,22,'#8a93a5',1,'right');
  if(pdf)pages.push(c);else files.push([parts.length>1?`inventario-${k+1}.png`:'inventario.png',await png(c)])}if(pdf)toPdf(pages,'inventario.pdf');else await giveAll(files)}
const netMsg=e=>e instanceof TypeError||e.name=='TimeoutError'?'No hay conexión con la nube. Inténtalo otra vez.':e.message;
async function fetchCopy(code){await rpc('recuperar',{p_codigo:code,p_dispositivo:S.devId});return join(code)}
function join(code){S.code=code;S.ver=0;delete S.base;form=null;save('Equipo activado. Sincronizando…');setTimeout(sync,200)}
async function oldCopy(code){const r=await rpc('recuperar',{p_codigo:code,p_dispositivo:S.devId});form=null;if(!r.datos){S.code=code;return save('Equipo activado')}adopt(r.datos,code)}
function adopt(datos,code){const old=S,norm2=s=>String(s).trim().toLowerCase();
 S=Object.assign(seed(),{memo:[],size:16,draft:{},log:[],mov:[],seq:0,sign:{},notes:{},closeAt:{},rates:{},rate:0,gastos:[],who:'both',view:'grid',sort:'cat'},datos,{code,devId:old.devId});S.P.forEach(p=>p.lots=p.lots||[]);
 const extra=old.P.filter(p=>p.id>1e12&&!S.P.some(x=>x.id==p.id||norm2(x.n)==norm2(p.n))),ids=extra.map(p=>p.id),days=Object.keys(old.closeAt||{}).filter(k=>old.days[k]&&!S.days[k]),gastos=(old.gastos||[]).filter(g=>!S.gastos.some(x=>x.id==g.id));
 S.P.push(...extra);S.mov.unshift(...(old.mov||[]).filter(m=>ids.includes(m.id)));days.forEach(k=>{S.days[k]=old.days[k];S.closeAt[k]=old.closeAt[k]});S.gastos.unshift(...gastos);S.memo=[...(S.memo||[]),...(old.memo||[]).filter(n=>!(S.memo||[]).some(x=>x.id==n.id))];
 const n=extra.length+days.length+gastos.length;S.rev=(S.rev||1)+(n?1:0);S.sent=n?S.rev-1:S.rev;S.lastSync=Date.now();sure='';saved={};role=S.role||role;put();render();say(n?`Datos de la nube cargados, más ${n} registros de este equipo.`:'Datos de la nube cargados.');setTimeout(sync,1000)}
async function rate(){if(!S||!navigator.onLine)return;try{const r=await fetch(SB+'/functions/v1/tasa',{headers:{apikey:KEY},signal:AbortSignal.timeout(25000)}),j=await r.json();if(!(j.usd>0))return;S.rateAt=j.fecha;if(S.rate!==j.usd||S.rates[j.fecha]!==j.usd){S.rate=j.usd;S.rates[j.fecha]=j.usd;S.rev++;put()}const e=$('#rate');if(e){e.value=j.usd;$('#src').textContent=rateInfo();calc()}}catch(e){}}
const rateInfo=()=>S.rateAt?`Fuente: elTOQUE, ${fdate(S.rateAt)}. Tasa de referencia del mercado informal.`:'Sin tasa automática todavía; puedes escribirla.';
setInterval(rate,3600e3);addEventListener('online',rate);
const due=()=>{const now=new Date,hm=now.toTimeString().slice(0,5);return(S.memo||[]).filter(n=>n.who==role&&!n.done&&n.f&&(n.f<day()||n.f==day()&&(!n.h||n.h<=hm)))};
const COLORS=['#fff3b0','#cdeac0','#c9e4ff','#ffd6e0','#e5dbff'];let color=COLORS[0];
const memoBox=()=>`<p><button class="pr" data-act="notes" style="width:100%">📝 Notas y recordatorios</button></p>`;
function noteList(){const late=due().map(n=>n.id),l=S.memo.filter(n=>n.who==role).sort((a,b)=>(a.done?1:0)-(b.done?1:0)||(b.u||b.id)-(a.u||a.id));
 return`<p><button class="pr" data-note="0">＋ Nueva nota</button></p>${l.length?`<div class="notes">${l.map(n=>`<button class="note" data-note="${n.id}" style="background:${esc(n.c||COLORS[0])}"><b>${n.done?'✅ ':''}${esc(n.title||n.t||'Sin título')}</b><span>${esc(n.body||'')}</span><i>${n.f?`${late.includes(n.id)?'🔔':'⏰'} ${fdate(n.f)} ${esc(n.h||'')}`:fdate(day(new Date(n.u||n.id)))}</i></button>`).join('')}</div>`:'<p>Todavía no hay notas.</p>'}`}
function noteEdit(){const n=S.memo.find(x=>x.id==form.note)||{};
 return`<p><button data-act="notes">‹ Todas las notas</button></p><label>Título<input type="text" id="nt" value="${esc(n.title||n.t||'')}"></label><label>Nota<textarea id="nb">${esc(n.body||'')}</textarea></label><div class="opts">${COLORS.map(c=>`<button class="dot ${c==color?'sel':''}" data-color="${c}" style="background:${c}" aria-label="Color"></button>`).join('')}</div><details class="k" ${n.f?'open':''}><summary>⏰ Recordatorio</summary><label>Día<input type="date" id="nf" value="${esc(n.f||'')}"></label><label>Hora (opcional)<input type="time" id="nh" value="${esc(n.h||'')}"></label><small>En la APK llega como notificación a la hora indicada (las 9:00 si no pones hora).</small></details><p><button class="pr" data-act="nsave">Guardar nota</button></p>${n.id?`<div class="r"><button data-act="ndone">${n.done?'Reabrir':'Marcar como hecha'}</button><button data-act="ndel">${sure=='n'+n.id?'Confirmar borrado':'Borrar'}</button></div>`:''}`}
let cdate='';const cd=()=>cdate||day();
function dateBox(){if(S.pick===false)return'';const y=new Date;y.setDate(y.getDate()-1);const last=Object.keys(S.days).sort().pop();
 return`<div class="k"><label>Fecha del cierre<input type="date" id="cdate" max="${day()}" value="${cd()}"></label>${last&&last<day(y)?`<small>⚠️ No hay cierre de ayer. El último es del ${fdate(last)}.</small>`:''}</div>`}
const later=d=>Object.keys(S.days).filter(k=>k>d).sort()[0];
// dos cierres del mismo día: vale el más reciente
function oneClose(base,l,r){Object.keys(l.closeAt||{}).forEach(d=>{const a=l.closeAt[d],b=r.closeAt?.[d];if(!b||a==b||a==base.closeAt?.[d]||b==base.closeAt?.[d])return;const w=a>b?l:r,lose=a>b?r:l;S.days[d]=w.days[d];S.closeAt[d]=w.closeAt[d];
 lose.days[d].forEach(x=>{const p=S.P.find(p=>p.id==x.id),q=(w.P||[]).find(p=>p.id==x.id);if(!p||!q||!w.days[d].some(y=>y.id==x.id))return;p.t=q.t;p.e=q.e;p.a-=x.dev||0});
 const bad=new Set((lose.mov||[]).filter(m=>m.type=='Venta'&&m.day==d&&!(base.mov||[]).some(o=>o.t==m.t&&o.num==m.num)).map(m=>m.t+'|'+m.num));S.mov=S.mov.filter(m=>!(m.type=='Venta'&&bad.has(m.t+'|'+m.num)))})}
// corregir un día pasado
function fixDay(){const d=form.fix,why=$('#why').value.trim();if(!why)return say('Escribe el motivo.');const nx=later(d),changes=[];
 for(const x of S.days[d]){const el=$(`[data-fx="${x.id}"]`),f=+el.value,dl=f-x.fin;if(!dl)continue;const p=S.P.find(p=>p.id==x.id),y=nx&&S.days[nx].find(r=>r.id==x.id);
  if(!Number.isInteger(f)||f<0||f>x.ini+x.ent-x.dev)return say(`Revisa ${x.n}.`);
  if(y&&y.ini+dl+y.ent-y.dev<y.fin)return say(`${x.n}: no cuadra con el cierre del ${fdate(nx)}.`);
  if(!y&&p&&p.t+p.e+dl<0)return say(`${x.n}: no hay esas unidades en la tienda.`);changes.push({x,y,p,f,dl})}
 if(!changes.length)return say('No cambiaste ninguna cantidad.');
 const setV=(k,r)=>{const n=r.ini+r.ent-r.dev-r.fin,m=S.mov.find(m=>m.type=='Venta'&&m.day==k&&m.id==r.id);if(m)m.q=n;else if(n>0)mov('Venta',{id:r.id,n:r.n,costo:r.costo,venta:r.venta},n,{day:k})};
 changes.forEach(({x,y,p,f,dl})=>{const u=x.ini+x.ent-x.dev-x.fin>0&&x.cg?x.cg/(x.ini+x.ent-x.dev-x.fin):x.costo;x.fin=f;x.cg=(x.ini+x.ent-x.dev-f)*u;delete x.used;setV(d,x);
  if(y){y.ini+=dl;y.cg=(y.ini+y.ent-y.dev-y.fin)*u;setV(nx,y)}else if(p){p.t+=dl;fixLots()}});
 S.notes[d]=((S.notes[d]||'')+`\nCorregido el ${fdate(day())}: ${why}`).trim();delete S.sign[d];form=null;save(`Corrección del cierre ${fdate(d)}: ${why} (${changes.map(c=>c.x.n+' queda '+c.f).join(', ')})`)}
// compra en carrito
const steps=()=>(S.quick||'1,5,10').split(',').map(Number).filter(n=>n>0);
function cartBody(){return`<input type="search" id="cq" placeholder="🔎 Buscar producto" aria-label="Buscar en la compra">${S.P.map(p=>`<div class="k" data-cart="${p.id}" data-name="${esc(norm(p.n))}"><b>${esc(p.n)}</b><div class="opts">${steps().map(n=>`<button data-step="-${n}">−${n}</button>`).join('')}${steps().map(n=>`<button data-step="${n}">+${n}</button>`).join('')}</div><div class="r"><label>Cantidad<input type="number" min="0" data-qty></label><label>Costo c/u<input type="number" min="0" data-cost value="${p.costo}"></label></div></div>`).join('')||'<p>Primero crea los productos.</p>'}<div class="k">Total<div class="big" id="ctot">0 $</div><small id="cusd"></small><p><button class="pr" data-act="csave">Guardar compra</button></p></div>`}
const cartItems=()=>[...app.querySelectorAll('[data-cart]')].map(e=>({id:+e.dataset.cart,q:+e.querySelector('[data-qty]').value,c:+e.querySelector('[data-cost]').value})).filter(i=>i.q);
function cartTotal(){const t=cartItems().reduce((s,i)=>s+i.q*i.c,0);$('#ctot').textContent=money(t);$('#cusd').textContent=S.rate?`≈ ${(t/S.rate).toFixed(2)} USD (tasa ${S.rate})`:''}
function cartSave(){const l=cartItems();if(!l.length||l.some(i=>!Number.isInteger(i.q)||i.q<1||!(i.c>=0)))return say('Revisa las cantidades.');const b={id:Date.now(),rate:S.rate,items:[]};
 l.forEach(i=>{const p=S.P.find(p=>p.id==i.id);p.lots.push({q:i.q,c:i.c});p.a+=i.q;p.costo=i.c;mov('Compra',p,i.q,{bill:b.id});b.items.push({...i,n:p.n})});S.bills.unshift(b);form=null;save(`Compra guardada: ${l.length} productos`)}
const billSum=b=>b.items.reduce((s,i)=>s+i.q*i.c,0);
const billList=()=>role!='d'?'':`<h3>Facturas de compra</h3><div class="g">${S.bills.map(b=>`<div class="k" data-d="${day(new Date(b.id))}" data-f="${esc(norm(b.items.map(i=>i.n).join(' ')))}"><b>${hhmm(b.id)}${b.void?' · ANULADA':''}</b>${b.items.map(i=>`<br>${esc(i.n)}: ${i.q} × ${money(i.c)} = ${money(i.q*i.c)}`).join('')}<br><b>Total ${money(billSum(b))}</b> ${b.rate?`<small>≈ ${(billSum(b)/b.rate).toFixed(2)} USD</small>`:''}<div class="r"><button data-bimg="${b.id}">Compartir imagen</button>${b.void?'':`<button data-bvoid="${b.id}">${sure=='b'+b.id?'Confirmar anulación':'Anular'}</button>`}</div></div>`).join('')||'<p>Aún no hay compras.</p>'}</div>`;
async function billImg(b){const files=[],m=Math.ceil(b.items.length/22);
 for(let n=0;n<m;n++){const l=b.items.slice(n*22,n*22+22),end=n==m-1,[c,g]=sheet(1080,150+l.length*70+(end?150:30));g.box(0,0,1080,130,'#173a6a');g.put('FACTURA DE COMPRA'+(b.void?' (ANULADA)':''),40,60,38,'#fff',1);g.put(hhmm(b.id)+(m>1?` · Hoja ${n+1} de ${m}`:''),40,104,26,'#cfe0f7');
  l.forEach((i,k)=>{const y=140+k*70;g.box(0,y,1080,68,k%2?'#e8f0fb':'#f7faff');g.put(i.n,40,y+43,28,'#10203a',1,'left',560);g.put(`${i.q} × ${money(i.c)}`,800,y+43,24,'#10203a',0,'right');g.put(money(i.q*i.c),1040,y+43,28,'#10203a',1,'right')});
  if(end){const y=150+l.length*70;g.box(0,y,1080,120,'#173a6a');g.put('TOTAL',40,y+70,32,'#fff',1);g.put(money(billSum(b)),1040,y+58,40,'#fff',1,'right');if(b.rate)g.put(`≈ ${(billSum(b)/b.rate).toFixed(2)} USD · tasa ${b.rate}`,1040,y+98,24,'#cfe0f7',0,'right')}
  files.push([`compra-${day(new Date(b.id))}${m>1?'-'+(n+1):''}.png`,await png(c)])}await giveAll(files)}
// anular compras y envíos
const canVoid=m=>!m.void&&['Compra','Envío a tienda'].includes(m.type);
function voidCheck(m){const p=S.P.find(p=>p.id==m.id);return p&&(m.type=='Compra'?p.a:p.t+p.e)>=m.q}
function voidMov(m){const p=S.P.find(p=>p.id==m.id);if(m.type=='Compra'){let n=m.q;for(let i=p.lots.length-1;i>=0&&n;i--)if(p.lots[i].c==m.cost){const q=Math.min(n,p.lots[i].q);p.lots[i].q-=q;n-=q}p.lots=p.lots.filter(l=>l.q>0);p.a-=m.q;fixLots()}else{p.e-=m.q;p.a+=m.q}m.void=true;mov('Anulación de '+(m.type=='Compra'?'compra':'envío'),p,m.q)}
const seek='<input type="search" id="ps" class="ps" placeholder="🔎 Buscar producto" aria-label="Buscar producto">';
const tagp=n=>`data-pick data-name="${esc(norm(n))}"`;
const picker=()=>`${seek}<input type="hidden" id="rp"><div class="plist">${S.P.map(p=>`<button class="pi" data-choose="${p.id}" ${tagp(p.n)}><b>${esc(p.n)}</b><small>Tienda ${p.t+p.e} · Almacén ${p.a}</small></button>`).join('')||'<p>Primero crea los productos.</p>'}</div><p id="chosen">Toca un producto para elegirlo.</p>`;
const oldPw=(id,has)=>has?`<label>Contraseña actual<input type="password" id="${id}"></label>`:'';
async function backup(auto){if(!NAT){if(!auto)give(`gestor-respaldo-${day()}.json`,new Blob([clean()],{type:'application/json'}));return}
 if(auto&&S.bkDay==day())return;try{await NAT.Filesystem.requestPermissions?.()}catch(e){}const n=(S.bkNum||0)+1,path=`GestorDeTienda/respaldos/${day()}/respaldo-${String(n).padStart(3,'0')}-${day()}-${role=='d'?'almacen':'tienda'}.json`,o={path,data:clean(),encoding:'utf8',recursive:true};
 try{try{await NAT.Filesystem.writeFile({...o,directory:'DOCUMENTS'})}catch(e){await NAT.Filesystem.writeFile({...o,directory:'EXTERNAL'})}S.bkNum=n;S.bkDay=day();S.backupAt=Date.now();put();$('#rem')?.remove();if(!auto)say('Copia guardada: '+path)}catch(e){if(!auto)say('No se pudo guardar la copia.')}}
// red Wi-Fi sin internet
async function lanCall(S_v,data){const r=await NAT.CapacitorHttp.request({url:`http://${S.lanMode=='hub'?'127.0.0.1':S.lanIp}:8787/s?k=${S.lanKey}&v=${S_v}`,method:data?'POST':'GET',data:data?JSON.stringify(data):undefined,headers:{'Content-Type':'text/plain'},connectTimeout:6000,readTimeout:20000,responseType:'text'});
 if(r.status!=200)throw Error(r.status==403?'La clave de la red no es correcta.':'El equipo principal no respondió.');const l=String(r.data).split('\n'),rest=l.slice(2).join('\n').trim();return{ok:l[0].trim()=='ok',version:+l[1],datos:rest?JSON.parse(rest):null}}
function lanBox(){if(!NAT)return'';if(S.lanMode=='hub')setTimeout(()=>NAT.LanServer.ips().then(r=>{const e=$('#ips');if(e)e.textContent=r.ips||'activa la zona Wi-Fi'}),50);
 return`<h3>Wi-Fi sin internet</h3>${S.lanMode=='hub'?`<p><b>Este es el equipo principal.</b><br>Dirección: <b id="ips">…</b><br>Clave: <b>${esc(S.lanKey)}</b></p><p>Deja la app abierta.</p><button data-act="lanoff">Dejar de ser principal</button>`:S.lanMode=='client'?`<p>Conectado al principal ${esc(S.lanIp)}.<br>${esc(status())}</p><button data-act="lanoff">Salir de la red</button>`:`<label>Clave del equipo (la misma en todos)<input type="number" id="hkey" value="${esc(S.lanKey||'')}"></label><button class="pr" data-act="hub">Ser el principal</button><p>O conéctate a otro. Apaga los datos móviles.</p><label>Clave del equipo<input type="number" id="lkey" value="${esc(S.lanKey||'')}"></label><button class="pr" data-act="find">🔎 Buscar principal</button><details><summary>Escribir la dirección a mano</summary><label>Dirección<input type="text" id="lip" value="${esc(S.lanIp||'')}"></label><button data-act="join">Unirme</button></details>`}`}
const NT=()=>S.notif||(S.notif={freq:'day',hour:'09:00',stock:true,notes:true});
function report(){const q=p=>role=='v'?p.t+p.e:p.a,l=S.P.filter(p=>q(p)<=(p.min??5)),out=l.filter(p=>q(p)<=0),few=l.filter(p=>q(p)>0),names=(x,f)=>x.slice(0,5).map(f).join(', ')+(x.length>5?` y ${x.length-5} más`:'');
 if(!l.length)return'';return[out.length?`Agotado: ${names(out,p=>p.n)}.`:'',few.length?`Quedan pocos: ${names(few,p=>`${p.n} (${q(p)})`)}.`:'',role=='v'?'Conviene pedir reposición.':'Conviene preparar la compra.'].filter(Boolean).join(' ')}
function times(c){const out=[],now=Date.now(),[H,M]=c.hour.split(':').map(Number),step={'2h':2,'4h':4}[c.freq];
 for(let d=0;d<40&&out.length<(c.freq=='week'?4:12);d++){const base=new Date;base.setDate(base.getDate()+d);
  if(step){for(let x=8;x<=20;x+=step){base.setHours(x,0,0,0);if(base>now&&out.length<12)out.push(new Date(base))}}
  else if(d%({day:1,'2d':2,week:7}[c.freq])==0){base.setHours(H,M,0,0);if(base>now)out.push(new Date(base))}}return out}
let sig='';
async function plan(force){const LN=NAT?.LocalNotifications;if(!LN||!role)return;const c=NT(),body=c.stock&&c.freq!='off'?report():'',notes=c.notes?S.memo.filter(n=>n.who==role&&!n.done&&n.f&&new Date(`${n.f}T${n.h||'09:00'}`)>Date.now()).slice(0,30):[];
 const s=JSON.stringify([role,c,body,notes.map(n=>[n.id,n.f,n.h,n.title]),day()]);if(s==sig&&!force)return;sig=s;
 try{if((await LN.requestPermissions()).display!='granted')return;await LN.createChannel({id:'avisos',name:'Avisos y recordatorios',importance:5,vibration:true});
  const old=(await LN.getPending()).notifications;if(old.length)await LN.cancel({notifications:old.map(n=>({id:n.id}))});
  const mk=(id,title,body,at)=>({id,title,body,largeBody:body,channelId:'avisos',schedule:{at,allowWhileIdle:true}});
  const list=[...(body?times(c).map((at,i)=>mk(1000+i,'Gestor de tienda: existencias',body,at)):[]),...notes.map((n,i)=>mk(2000+i,'⏰ '+(n.title||'Recordatorio'),n.body||'Tienes un recordatorio.',new Date(`${n.f}T${n.h||'09:00'}`)))];
  if(list.length)await LN.schedule({notifications:list})}catch(e){sig=''}}
async function testNote(){const LN=NAT.LocalNotifications;if((await LN.requestPermissions()).display!='granted')return say('Activa las notificaciones en los ajustes del teléfono.');await LN.createChannel({id:'avisos',name:'Avisos y recordatorios',importance:5});await LN.schedule({notifications:[{id:9,title:'Gestor de tienda',body:report()||'Todo en orden: no hay productos agotándose.',channelId:'avisos',schedule:{at:new Date(Date.now()+3000),allowWhileIdle:true}}]});say('Llegará en unos segundos.')}
const notifBox=()=>{if(!NAT)return'';const c=NT();return`<h3>Notificaciones</h3><label>Cada cuánto avisar<select id="nfreq">${[['off','Nunca'],['2h','Cada 2 horas'],['4h','Cada 4 horas'],['day','Una vez al día'],['2d','Cada 2 días'],['week','Cada semana']].map(([v,l])=>`<option value="${v}" ${c.freq==v?'selected':''}>${l}</option>`).join('')}</select></label><label>Hora (para avisos diarios o más espaciados)<input type="time" id="nhour" value="${c.hour}"></label><div class="opts"><button data-act="nstock">Productos que se acaban: ${c.stock?'sí':'no'}</button><button data-act="nnotes">Recordatorios de notas: ${c.notes?'sí':'no'}</button></div><div class="opts"><button class="pr" data-act="nsv">Guardar</button><button data-act="ntest">Probar ahora</button></div>`};
const alarmBox=()=>`<details class="k"><summary>⏰ Poner alarma</summary>${NAT?`<label>Hora<input type="time" id="al"></label><label>¿Para qué?<input type="text" id="alm" placeholder="Apagar la nevera"></label><div class="opts"><button class="pr" data-act="alset">Poner alarma</button><button data-act="allist">Ver mis alarmas</button></div><small>${window.Capacitor.platform=='win'?'Suena en esta computadora en las próximas 24 horas. Deja el programa abierto o junto al reloj.':'Suena en este teléfono, en las próximas 24 horas. Se quita desde el Reloj.'}</small>`:'<p>Las alarmas funcionan en la APK del teléfono.</p>'}</details>`;
const folder=n=>n.startsWith('cierre')?'cierres':n.startsWith('inventario')?'inventarios':n.startsWith('compra')?'compras':'otros';
async function keep(name,data){try{await NAT.Filesystem.requestPermissions?.();await NAT.Filesystem.writeFile({path:`GestorDeTienda/${folder(name)}/${day()}/${name}`,data,directory:'DOCUMENTS',recursive:true})}catch(e){}}
let kb;addEventListener('focusin',e=>{if(e.target.matches('input:not([type=date]),textarea')){clearTimeout(kb);document.body.classList.add('typing');setTimeout(()=>document.activeElement==e.target&&e.target.scrollIntoView({block:'center',behavior:'smooth'}),300)}});
addEventListener('focusout',()=>kb=setTimeout(()=>document.body.classList.remove('typing'),350));
load();
if(!window.Capacitor)navigator.serviceWorker?.register('sw.js').then(r=>reg=r).catch(()=>{});
