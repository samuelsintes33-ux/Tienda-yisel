const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>n.toLocaleString('es')+' $';
const day=(d=new Date)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const themes={'Negro y azul':['#10151f','#1d6ff2'],'Rojo y amarillo':['#b3161b','#f2b705'],'Verde':['#0f2e24','#12865a'],'Morado':['#24143d','#7a46d6']};
function seed(){
 return{P:[],days:{},theme:'Negro y azul',mode:'',edit:true};
}
let S,db,role='',tab='',q='',cat='',sel=day(),month=new Date,form=null,sure='';
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=no});
