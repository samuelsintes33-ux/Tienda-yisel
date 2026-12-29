const logo=()=>`<svg width="48" height="48" viewBox="0 0 48 48" aria-label="Caja registradora"><rect width="48" height="48" rx="12" fill="var(--p)"/><path fill="var(--s)" d="M13 9h15v8h-4v4h11l4 14H9l4-14h7v-4h-7zM8 37h32v4H8z"/></svg>`;
const sums=rows=>rows.reduce((s,r)=>{const v=r.ini+r.ent-r.dev-r.fin;s.v+=v*r.venta;s.c+=r.cg??v*r.costo;return s},{v:0,c:0});
const stats=(s,rt)=>{const box=(t,v)=>`<div class="k">${t}<div class="big">${money(v)}</div>${usd(v,rt)}</div>`;return`<div class="g">${box('Ventas',s.v)}${role=='d'&&(!S.fpass||fopen)?box('Costo',s.c)+box('Ganancia',s.v-s.c):''}</div>`};
function rows(){
 const old=S.days[day()]||[];
 return S.P.map(p=>{const o=old.find(r=>r.id==p.id);return{id:p.id,n:p.n,costo:p.costo,venta:o?o.venta:p.venta,ini:o?o.ini:p.t,ent:(o?o.ent:0)+p.e,dev:o?o.dev:0,fin:o?o.fin+p.e:null}}).filter(x=>x.ini+x.ent>0||old.some(r=>r.id==x.id));
}
let lastView='';
