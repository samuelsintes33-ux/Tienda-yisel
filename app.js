app.oninput=e=>{const t=e.target,row=t.closest('[data-row]');
 if(t.id=='q')q=t.value;if(t.id=='note'){S.notes[sel]=t.value;S.rev++;put()}if(t.id=='shop'||t.id=='desc'){S[t.id]=t.value;S.rev++;put();if($('#inv'))$('#inv').value=invText()}if(t.id=='photo'&&t.files[0]){const u=URL.createObjectURL(t.files[0]);loadImg(u).then(i=>{const k=Math.min(1,800/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);S.photo=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(u);save('Foto guardada')}).catch(()=>say('No se pudo leer esa imagen.'))}if(t.id=='hd')hd=t.value;
 if(row){if(S.draft.day!=day())S.draft={day:day()};const d=S.draft[row.dataset.row]||={};d['dev' in t.dataset?'dev':'fin']=t.value;put();}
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
  delete S.code;delete S.base;delete S.ver;Object.assign(S,{memo:[],gastos:[],P:[],days:{},mov:[],log:[],sign:{},notes:{},closeAt:{},draft:{},rates:{},seq:0});sure='';form=null;return save('Datos borrados en este equipo. La nube no se tocó.')}
 if(a=='hide'){const x=S.P.find(p=>p.id==(form.id||form.in));x.hide=!x.hide;save((x.hide?'Oculto al compartir: ':'Se comparte: ')+x.n)}
 if(a=='low'){form={low:1};return render()}
 if(a=='tools'){form={tools:1};return render()}
 if(a=='min'){const x=S.P.find(p=>p.id==form.id),v=+$('#min').value;if(!(v>=0))return say('Cantidad no válida.');x.min=v;save('Aviso de existencias guardado: '+x.n)}
 if(a=='adjust')adjust();
 if(a=='iopen'){form={share:1};return render()}
 if(a=='icopy'||a=='ishare'){const t=$('#inv');if(a=='ishare'&&navigator.share)navigator.share({text:t.value}).catch(()=>say('Copia el texto para compartirlo.'));else{t.select();try{navigator.clipboard.writeText(t.value).then(()=>say('Inventario copiado'),()=>say('Copia el texto del cuadro'))}catch(x){say('Copia el texto del cuadro')}}}
 if(a=='iimg')shareImg();
 if(a=='icard')cardImg();
 if(a=='cats'){S.nocat=!S.nocat;save(S.nocat?'Compartir sin categorías':'Compartir con categorías')}
 if(a=='activate'){const code=$('#code').value.trim();if(!code)return say('Escribe el código.');say('Comprobando…');rpc('activar',{p_codigo:code,p_dispositivo:S.devId}).then(()=>join(code)).catch(e=>{if(/otro equipo/.test(e.message)){form={rec:{code,move:true}};return render()}say(netMsg(e))})}
 if(a=='move')fetchCopy(form.rec.code).catch(e=>say(netMsg(e)));
 if(a=='cloud'){if(!S.code)return say('Activa este equipo en Ajustes, apartado Nube.');if(!navigator.onLine)return say('Sin internet. Se subirá al volver la conexión.');if(busy)return say('Sincronizando…');S.rev++;sync().then(()=>say(status()))}
 if(a=='now'){if(busy)return say('Sincronizando…');S.rev++;sync().then(()=>say(status()))}
 if(a=='install'){if(installEvt){installEvt.prompt();installEvt=null}else say('Usa la opción del navegador que se explica debajo.')}
 if(a=='nophoto'){delete S.photo;save('Foto quitada')}
 if(a=='update')updates();
 if(a=='funlock'){if($('#fp').value!==S.fpass)return say('Contraseña incorrecta.');fopen=true;render()}
 if(a=='fpass'){const v=$('#nf').value;if(v.length<4)return say('Usa al menos 4 caracteres.');S.fpass=v;fopen=true;save('Contraseña de finanzas guardada')}
 if(a=='rate'){const v=+$('#rate').value;if(!(v>0))return say('Escribe una tasa válida.');S.rate=v;S.rates[day()]=v;save('Tasa del dólar: '+v)}
 if(a=='buy'){const x=S.P.find(x=>x.id==form.id),n=+$('#bq').value,c=+$('#bc').value,v=+$('#bv').value;if(!(Number.isInteger(n)&&n>0&&c>=0&&v>=0&&$('#bc').value&&$('#bv').value))return say('Revisa la compra.');x.lots.push({q:n,c});x.a+=n;x.costo=c;x.venta=v;mov('Compra',x,n);form=null;save(`Compra: ${n} de ${x.n}`)}
 if(a=='export'&&S.fpass&&!fopen)return say('Entra primero en Finanzas.');
 if(a=='unlock'){if($('#pw').value!==S.pass)return say('Contraseña incorrecta.');open=true;render()}
 if(a=='pass'){const v=$('#np').value;if(v.length<4)return say('Usa al menos 4 caracteres.');S.pass=v;open=true;save('Contraseña del almacén guardada')}
 if(a=='clear'){delete S.sign[sel];save('Firma borrada: '+fdate(sel))}
 if(a=='text'){const t=$('#txt');t.value=report(sel).join('\n');t.hidden=false;t.select();try{navigator.clipboard.writeText(t.value).then(()=>say('Texto copiado'),()=>say('Copia el texto del cuadro'))}catch(x){say('Copia el texto del cuadro')}}
 if(a=='img'){const k=sel,l=pieces(k);(async()=>{for(const[n,c]of l.entries())await give(l.length>1?`cierre-${k}-parte${n+1}.png`:`cierre-${k}.png`,await png(c))})()}
 if(a=='pdf')toPdf(pieces(sel),`cierre-${sel}.pdf`);
 if(a=='ipdf')shareImg(true);
 if(a=='new'){form={};render()}
 if(a=='cancel'){form=null;render()}
 if(a=='prod'){const v={};for(const k of['n','cat','sub','costo','venta','a']){v[k]=$('#f_'+k).value.trim();if(!v[k]&&k!='sub'&&k!='cat')return say('Completa nombre, precios y cantidad.')}v.cat=v.cat||'General';
  for(const k of['costo','venta','a']){v[k]=+v[k];if(!(v[k]>=0))return say('Los precios y cantidades no pueden ser negativos.')}
  if(form.id){const x=S.P.find(x=>x.id==form.id),n=v.a-x.a;if(n>0)x.lots.push({q:n,c:v.costo});if(n<0)take(x,-n);Object.assign(x,v)}else S.P.push({id:Date.now(),t:0,e:0,lots:[{q:v.a,c:v.costo}],...v});if(!form.id&&v.a>0)mov('Compra',S.P.at(-1),v.a);form=null;save('Producto guardado')}
 if(a=='close'){const{list,bad,blank}=read();if(bad)return say('Hay cantidades incorrectas. Revísalas.');
  if(blank&&sure!='close'){sure='close';b.textContent='Confirmar cierre';return say(`${blank} sin contar: se tomarán como sin ventas. Pulsa otra vez para confirmar.`)}
  const old=S.days[day()]||[];list.forEach(x=>{const p=S.P.find(y=>y.id==x.id),o=old.find(r=>r.id==x.id);p.a+=x.dev-(o?o.dev:0);if(o?.used)p.lots.unshift(...o.used.map(l=>({...l})));x.used=take(p,x.ini+x.ent-x.dev-x.fin);x.cg=x.used.reduce((s,l)=>s+l.q*l.c,0);p.t=x.fin;p.e=0});
  S.mov=S.mov.filter(m=>!(m.type=='Venta'&&m.day==day()));list.forEach(x=>{const n=x.ini+x.ent-x.dev-x.fin;if(n>0)mov('Venta',x,n,{day:day(),cost:x.cg/n,price:x.venta})});S.days[day()]=[...list,...old.filter(o=>!list.some(x=>x.id==o.id))];sure='';S.draft={};delete S.sign[day()];S.rates[day()]=S.rate;S.closeAt[day()]=Date.now();sel=day();month=new Date;tab='Calendario';save('Cierre guardado')}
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
function movCard(m){const boss=role=='d',u=m.type=='Compra'||m.type=='Entrada'?m.cost:m.price,money1=boss||!['Compra','Entrada','Pérdida','Salida','Retiro propio'].includes(m.type);
 return`<div class="k" data-f="${esc(norm(m.n))}" data-d="${day(new Date(m.t))}"><small>${isBill(m)?'Factura':'Registro'} N.º ${String(m.num).padStart(4,'0')} · ${hhmm(m.t)} · ${m.who}</small><br><b>${m.type}: ${esc(m.n)}</b><br>Cantidad ${m.q}${m.where?' en '+m.where:''}${money1?` × ${money(u)} = <b>${money(m.q*u)}</b>`:''}${m.note?'<br>Nota: '+esc(m.note):''}</div>`}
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
 else if(form.gasto){title='➕ Gasto del negocio';body=`<label>¿En qué se gastó?<input type="text" id="gd"></label><label>Importe<input type="number" id="gm"></label><label>Fecha<input type="date" id="gf" value="${day()}"></label><p><button class="pr" data-act="gsave">Guardar gasto</button></p>`}
 else if(form.own){title='🛍️ Retiro para mí';body=`<label>Producto<select id="rp">${S.P.map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select></label><label>¿De dónde lo tomó?<select id="aw"><option>tienda</option><option>almacén</option></select></label><label>Cantidad<input type="number" id="aq"></label><label>Nota (opcional)<input type="text" id="an"></label><input type="hidden" id="at" value="Retiro propio"><p><button class="pr" data-act="osave">Registrar retiro</button></p>`}
 else if(form.rec){title='☁️ Recuperar datos';body='<p>Este código está en otro equipo. Al traerlo aquí se cargarán sus datos de la nube y el otro dejará de subir.</p><p><button class="pr" data-act="move">Traer el código a este equipo</button></p>'}
 else if(form.share){title='📤 Compartir inventario';body=`<label>Título<input type="text" id="shop" value="${esc(S.shop||'')}" placeholder="Productos disponibles"></label><p><button data-act="cats">${S.nocat?'Sin categorías':'Con categorías'}: tocar para cambiar</button></p><textarea id="inv" aria-label="Inventario para compartir" style="height:40vh" readonly>${esc(invText())}</textarea><div class="r"><button data-act="icopy">Copiar</button><button data-act="iimg">Imagen</button><button data-act="ipdf">PDF</button>${S.photo?'<button data-act="icard">Tarjeta</button>':''}<button class="pr" data-act="ishare">Compartir</button></div>`}
 else if(form.tools){title='🧰 Herramientas';body=tools()}
 else if(form.low){title='⚠️ Se agotan';body=S.P.filter(isLow).map(p=>`<div class="k"><b>${esc(p.n)}</b><br>En almacén: <b>${p.a}</b><br><button data-det="${p.id}">Ver producto</button></div>`).join('')||'<p>No hay productos por agotarse.</p>'}
 else if(form.in){const p=S.P.find(p=>p.id==form.in);title=p.n;body=`<div class="k">En tienda: <div class="big">${p.t+p.e}</div>Precio ${money(p.venta)}${hideBtn(p)}${S.who!='d'?`<label>Cantidad que entra<input type="number" id="n${p.id}"></label><p><button class="pr" data-in="${p.id}">Dar entrada</button></p>`:''}</div>`}
 else if(form.buy){title='Compra de '+form.n;body=[['bq','Cantidad comprada',''],['bc','Costo de cada uno',form.costo],['bv','Precio de venta',form.venta]].map(([k,l,v])=>`<label>${l}<input type="number" id="${k}" value="${v}"></label>`).join('')+'<p><button class="pr" data-act="buy">Guardar compra</button></p>'}
 else if(form.det){title=x.n;body=detail()}
 else{const f=form;title=f.id?'Editar producto':'Producto nuevo';body=[['n','Nombre'],['costo','Cuánto costó cada uno'],['venta','A cuánto se vende'],['a','Cantidad en almacén']].map(([k,l])=>`<label>${l}<input id="f_${k}" type="${k=='n'?'text':'number'}" value="${esc(f[k]??'')}"></label>`).join('')+`<details><summary>Categoría (opcional)</summary>${[['cat','Categoría'],['sub','Subcategoría']].map(([k,l])=>`<label>${l}<input id="f_${k}" type="text" list="l_${k}" value="${esc(f[k]??'')}"></label><datalist id="l_${k}">${uniq(S.P.map(p=>p[k])).map(c=>`<option value="${esc(c)}">`).join('')}</datalist>`).join('')}</details><p><button class="pr" data-act="prod">Guardar producto</button></p>`}
 return`<div class="ov ${form.notes||'note' in form?'full':''}"><div class="box" role="dialog" aria-modal="true"><div class="top"><b>${esc(title)}</b><button data-act="cancel" aria-label="Cerrar">✕</button></div>${body}</div></div>`;
}
function detail(){const x=S.P.find(p=>p.id==form.id),l=S.mov.filter(m=>m.id==x.id);
 return`<div class="k">En almacén <b>${x.a}</b>, en tienda <b>${x.t+x.e}</b><br>Costo ${money(x.costo)}, venta ${money(x.venta)}${x.a<0?'<br>⚠️ Revisar existencias':''}${hideBtn(x)}${S.who!='v'?`<div class="r"><input type="number" id="s${x.id}" placeholder="Cantidad" aria-label="Cantidad a enviar"><button class="pr" data-send="${x.id}">Enviar a tienda</button></div>`:''}<div class="r"><button data-buy="${x.id}">Compra</button><button data-edit="${x.id}">Editar</button><button data-del="${x.id}">${sure=='del'+x.id?'Confirmar':'Borrar'}</button></div></div><details class="k"><summary>Entrada, salida o pérdida</summary><label>Movimiento<select id="at"><option>Entrada</option><option>Salida</option><option>Pérdida</option><option>Retiro propio</option></select></label><label>Lugar<select id="aw"><option>almacén</option><option>tienda</option></select></label><label>Cantidad<input type="number" id="aq"></label><label>Nota (opcional)<input type="text" id="an"></label><p><button class="pr" data-act="adjust">Registrar</button></p></details><details class="k"><summary>Aviso de poco producto</summary><label>Avisar cuando queden<input type="number" id="min" value="${x.min??5}"></label><p><button data-act="min">Guardar aviso</button></p></details><details class="k"><summary>Tránsito (${l.length})</summary>${l.slice(0,40).map(movCard).join('')||'<p>Sin movimientos todavía.</p>'}</details>`}
function adjust(){const x=S.P.find(p=>p.id==form.id),type=$('#at').value,where=$('#aw').value,n=+$('#aq').value,shop=where=='tienda';
 if(!Number.isInteger(n)||n<1)return say('Escribe una cantidad válida.');
 const extra={where,note:$('#an').value.trim()};
 if(type=='Entrada'){x.lots.push({q:n,c:x.costo});shop?x.e+=n:x.a+=n}
 else{if(n>(shop?x.t+x.e:x.a))return say('No hay tantas unidades.');extra.loss=take(x,n).reduce((s,l)=>s+l.q*l.c,0);shop?x.e-=n:x.a-=n}
 mov(type,x,n,extra);save(`${type} de ${n}: ${x.n}`)}
const SB='https://msrvdeivvaxfhktrytce.supabase.co',KEY='sb_publishable_fzm8q1f_IKSoMT7hZBtMkg_T8Ib9dDN';
let busy=false,syncErr='',installEvt=null;
let saved={};
function store(){const t=db.transaction('k','readwrite'),o=t.objectStore('k'),{photo,sign,...core}=S;o.put(core,'s');
 const now={photo:photo||'',sign:JSON.stringify(sign||{})};for(const k in now)if(now[k]!==saved[k])o.put(k=='photo'?now[k]:sign||{},k);const done=()=>saved=now;t.addEventListener('complete',done);return t}
const put=()=>{try{store()}catch(e){}};
const clean=()=>JSON.stringify({...S,code:undefined,devId:undefined,base:undefined,ver:undefined});
async function rpc(fn,body){const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(25000)});const j=await r.json();if(!r.ok)throw Error(j.message||'Error del servidor');return j}
const status=()=>!S.code?'Sin código: los datos están solo en este equipo.':syncErr?'⚠️ '+syncErr:S.rev!=S.sent?'⏳ Cambios sin subir a la nube':'☁️ Sincronizado: '+new Date(S.lastSync).toLocaleString('es');
const paint=()=>{const e=$('#sb');if(!e)return;e.classList.toggle('syncing',busy);e.classList.toggle('err',!!syncErr);e.classList.toggle('pend',!!S.code&&S.rev!=S.sent&&!syncErr);e.title=status()};
const SHARED=['reset','P','days','mov','log','sign','notes','closeAt','rates','rate','rateAt','gastos','memo','seq','who','dev','edit','pass','fpass','shop','desc','photo','nocat'];
const shared=()=>JSON.parse(JSON.stringify(Object.fromEntries(SHARED.map(k=>[k,S[k]]))));
const isObj=x=>x&&typeof x=='object';
const same=(a,b)=>a===b||isObj(a)&&isObj(b)&&Object.keys(a).length==Object.keys(b).length&&Object.keys(a).every(k=>same(a[k],b[k]));
const keyOf=x=>x.num&&x.type?x.t+'|'+x.num+'|'+x.type:x.m&&x.t?x.t+'|'+x.m:x.id;
const keyed=a=>Array.isArray(a)&&a.every(x=>isObj(x)&&keyOf(x)!==undefined);
// mezcla de tres vías: base común, este equipo, nube
function merge(b,l,r,k){
 if(same(l,b))return r;if(same(r,b))return l;
 if(keyed(l)&&keyed(r)){const map=a=>new Map((keyed(a)?a:[]).map(x=>[keyOf(x),x])),B=map(b),L=map(l),R=map(r),out=[...new Set([...L.keys(),...R.keys()])].map(i=>merge(B.get(i),L.get(i),R.get(i))).filter(x=>x!==undefined);if(k=='mov'||k=='log')out.sort((x,y)=>y.t-x.t);return out}
 if(isObj(l)&&isObj(r)&&!Array.isArray(l)&&!Array.isArray(r)){const o={};new Set([...Object.keys(l),...Object.keys(r)]).forEach(x=>{const v=merge(b?.[x],l[x],r[x],x);if(v!==undefined)o[x]=v});return o}
 if(['a','t','e','seq'].includes(k)&&typeof l=='number'&&typeof r=='number')return r+l-(b||0);
 return l===undefined?r:l}
function fixLots(){S.P.forEach(p=>{p.lots=(p.lots||[]).map(x=>({...x}));let n=Math.max(0,p.a+p.t+p.e)-p.lots.reduce((s,x)=>s+x.q,0);if(n>0)p.lots.push({q:n,c:p.costo});else if(n<0)take(p,-n)})}
let stale=false;
function wiped(t){S.P=S.P.filter(p=>p.id>t);S.closeAt=Object.fromEntries(Object.entries(S.closeAt).filter(([,v])=>v>t));S.days=Object.fromEntries(Object.entries(S.days).filter(([k])=>S.closeAt[k]));S.gastos=S.gastos.filter(x=>x.id>t);S.memo=S.memo.filter(x=>x.id>t);S.mov=[];S.log=[];S.sign={};S.notes={};S.rates={};S.seq=0;S.draft={};['pass','fpass','shop','desc','photo'].forEach(k=>delete S[k]);delete S.base;S.reset=t;stale=true}
function apply(remote){if(remote.reset&&remote.reset!==S.reset)wiped(remote.reset);const before=shared();let base=S.base,local=before;
 if(!base){base={};local={P:S.P.filter(p=>p.id>1e12),days:Object.fromEntries(Object.entries(S.days).filter(([d])=>S.closeAt[d])),closeAt:S.closeAt,gastos:S.gastos,memo:S.memo};local=JSON.parse(JSON.stringify(local));for(const x in local)if(!Object.keys(local[x]).length)delete local[x]}
 const m=merge(base,local,remote);SHARED.forEach(k=>{if(m[k]!==undefined)S[k]=m[k]});fixLots();S.base=JSON.parse(JSON.stringify(remote));if(!same(before,shared()))stale=true}
function refresh(){const el=document.activeElement;if(stale&&!form&&!(el&&/INPUT|TEXTAREA|SELECT/.test(el.tagName))){stale=false;render()}}
async function sync(){if(!S||!S.code||busy||!navigator.onLine)return paint();busy=true;const changed=S.rev!=S.sent;if(changed)paint();const r=S.rev;
 const call=data=>rpc('sincronizar',{p_codigo:S.code,p_dispositivo:S.devId,p_version:S.ver||0,p_datos:data});
 try{for(let i=0;i<3;i++){const got=await call(null);if(got.datos){apply(got.datos);S.ver=got.version}else if(!got.version){S.ver=0;delete S.base}
   const mine=shared();if(S.base&&same(mine,S.base))break;const w=await call(mine);if(w.ok){S.ver=w.version;S.base=mine;break}}
  S.sent=r;S.lastSync=Date.now();syncErr='';put()}catch(e){syncErr=netMsg(e)}
 busy=false;paint();refresh()}
setInterval(()=>{if(!document.hidden){sync();refresh()}},12000);addEventListener('focus',sync);addEventListener('online',sync);document.addEventListener('visibilitychange',()=>S&&sync());
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e});
const cloudBox=()=>`<h3>Nube</h3>${S.code?`<p><b>Equipo activado</b><br>Código terminado en ${esc(S.code.slice(-4))}<br>${esc(status())}</p><div class="opts"><button data-act="check">🔍 Verificar conexión</button><button class="pr" data-act="now">Sincronizar ahora</button><button data-act="unlink">${sure=='unlink'?'Tocar otra vez para quitarlo':'Cambiar o quitar código'}</button></div><p id="chk"></p>`:'<p>Escribe el código de este equipo.</p><div class="r"><input type="text" id="code" placeholder="GT-XXXX-XXXX-XXXX" aria-label="Código"><button class="pr" data-act="activate">Activar</button></div>'}<h3>Instalar la aplicación</h3><p><button data-act="install">📲 Instalar en este equipo</button></p><small>Computadora (Chrome o Edge): icono de instalar en la barra de direcciones. Android: menú ⋮, Instalar aplicación. iPhone: Compartir, Añadir a pantalla de inicio.</small><h3>Tarjeta de presentación</h3><label>Nombre de la tienda<input type="text" id="shop" value="${esc(S.shop||'')}"></label><label>Descripción corta<input type="text" id="desc" value="${esc(S.desc||'')}"></label><label>Foto<input type="file" id="photo" accept="image/*"></label>${S.photo?`<p><img src="${esc(S.photo)}" alt="Foto de la tienda" style="max-width:100%;max-height:160px;border-radius:14px"></p><button data-act="nophoto">Quitar foto</button>`:''}`;
const loadImg=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const png=c=>new Promise(ok=>c.toBlob(ok));
async function cardImg(){if(!S.photo)return;const img=await loadImg(S.photo),[p1,p2]=themes[S.theme],ih=Math.min(1080,Math.round(1080*img.height/img.width)),[c,g]=sheet(1080,ih+170),sh=img.width*ih/1080;
 g.drawImage(img,0,(img.height-sh)/2,img.width,sh,0,0,1080,ih);g.box(0,ih,1080,170,p1);g.box(0,ih,1080,6,p2);g.put(S.shop||'Nuestra tienda',540,ih+82,54,'#fff',1,'center',1000);g.put(S.desc||'',540,ih+132,30,'#dbe7ff',0,'center',1000);give('tarjeta.png',await png(c))}
async function shareImg(pdf){const pages=[];const[p1,p2]=themes[S.theme],tones=['#173a6a','#0f6e6a','#8a3b12','#5b2a86','#9c1b41'],g0=groups();
 const list=S.nocat?[['',Object.values(g0).flat().sort((a,b)=>a.n.localeCompare(b.n))]]:Object.entries(g0),parts=[[]],total=list.reduce((s,[c,l])=>s+l.length*78+(c?64:0),0),cap=Math.ceil(total/Math.max(1,Math.ceil(total/1700)))+142;let used=0;
 list.forEach(([cat,l],t)=>{let head=true;l.forEach(p=>{if(used+(head&&cat?142:78)>cap){parts.push([]);used=0;head=true}if(head&&cat){parts.at(-1).push({cat,col:tones[t%5]});used+=64}head=false;parts.at(-1).push({p,col:tones[t%5]});used+=78})});
 for(const[k,items]of parts.entries()){const H=190+items.reduce((s,x)=>s+(x.cat?64:78),0)+70,[c,g]=sheet(1080,H);
  g.box(0,0,1080,184,p1);g.box(0,184,1080,6,p2);g.put(S.shop||'Productos disponibles',48,74,52,'#fff',1,'left',980);g.put(S.desc||'',48,120,28,'#fff',0,'left',980);g.put('Listado actualizado · '+new Date().toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'}),48,160,25,'#dbe7ff');
  let y=190,n=0;items.forEach(x=>{if(x.cat){g.box(0,y,1080,60,x.col);g.put(x.cat.toUpperCase(),48,y+41,30,'#fff',1);y+=64;n=0}else{g.box(0,y,1080,78,x.col+(n++%2?'0d':'1f'));g.box(0,y,10,78,x.col);g.put(x.p.n,48,y+50,32,'#14182b',1,'left',750);g.put(money(x.p.venta),1032,y+50,34,x.col,1,'right');y+=78}});
  g.put('Precios en pesos cubanos',48,y+45,22,'#8a93a5');if(parts.length>1)g.put(`Parte ${k+1} de ${parts.length}`,1032,y+45,22,'#8a93a5',1,'right');
  if(pdf)pages.push(c);else await give(parts.length>1?`inventario-${k+1}.png`:'inventario.png',await png(c))}if(pdf)toPdf(pages,'inventario.pdf')}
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
 return`<p><button data-act="notes">‹ Todas las notas</button></p><label>Título<input type="text" id="nt" value="${esc(n.title||n.t||'')}"></label><label>Nota<textarea id="nb">${esc(n.body||'')}</textarea></label><div class="opts">${COLORS.map(c=>`<button class="dot ${c==color?'sel':''}" data-color="${c}" style="background:${c}" aria-label="Color"></button>`).join('')}</div><details class="k" ${n.f?'open':''}><summary>⏰ Recordatorio</summary><label>Día<input type="date" id="nf" value="${esc(n.f||'')}"></label><label>Hora (opcional)<input type="time" id="nh" value="${esc(n.h||'')}"></label><small>Por ahora avisa al abrir la app. La notificación del teléfono llegará con la APK.</small></details><p><button class="pr" data-act="nsave">Guardar nota</button></p>${n.id?`<div class="r"><button data-act="ndone">${n.done?'Reabrir':'Marcar como hecha'}</button><button data-act="ndel">${sure=='n'+n.id?'Confirmar borrado':'Borrar'}</button></div>`:''}`}
let kb;addEventListener('focusin',e=>{if(e.target.matches('input:not([type=date]),textarea')){clearTimeout(kb);document.body.classList.add('typing');setTimeout(()=>document.activeElement==e.target&&e.target.scrollIntoView({block:'center',behavior:'smooth'}),300)}});
addEventListener('focusout',()=>kb=setTimeout(()=>document.body.classList.remove('typing'),350));
load();
navigator.serviceWorker?.register('sw.js').then(r=>reg=r).catch(()=>{});
