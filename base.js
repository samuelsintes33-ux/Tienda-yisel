const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>n.toLocaleString('es')+' $';
const day=(d=new Date)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const themes={'Negro y azul':['#10151f','#1d6ff2'],'Rojo y amarillo':['#b3161b','#f2b705'],'Verde':['#0f2e24','#12865a'],'Morado':['#24143d','#7a46d6']};
function seed(){
 const P=[['Galletas de soda','Galletas',280,350,10,13],['Sorbetos','Galletas',140,180,30,24],['Caramelos de leche','Dulces',35,50,200,50],['Chocolate','Dulces',600,750,20,6],['Condimento mixto','Condimentos',260,350,40,6],['Refrescos en polvo','Bebidas',220,300,300,176]].map((a,i)=>({id:i+1,n:a[0],cat:a[1],costo:a[2],venta:a[3],a:a[4],t:a[5],e:0}));
 const days={};[1,2].forEach(k=>{const d=new Date;d.setDate(d.getDate()-k);days[day(d)]=P.slice(0,4).map(p=>({id:p.id,n:p.n,costo:p.costo,venta:p.venta,ini:p.t+k*3,ent:0,dev:0,fin:p.t+(k-1)*3}))});
 return{P,days,theme:'Negro y azul',mode:'',edit:true};
}
let S,db,role='',tab='',q='',cat='',sel=day(),month=new Date,form=null,sure='';
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=no});
