import{S as e,Ut as t,gn as n,n as r,t as i,y as a}from"./gl-lYaPn1fB.js";import{_ as o,w as s}from"./vendor-BC4nIBJN.js";import{A as c,C as l,D as u,E as d,F as f,M as p,N as m,P as h,S as g,T as _,_ as v,b as y,c as b,d as x,f as S,g as C,h as ee,i as te,j as ne,k as re,l as ie,m as ae,n as oe,o as se,p as ce,r as le,s as ue,t as de,u as fe,v as w,w as pe,x as me,y as he}from"./ScenarioDocument-B-F1iUGp.js";import{$d as ge,$s as _e,Af as T,Cu as ve,Df as ye,Fl as be,Hu as xe,Il as Se,Ks as E,Qs as D,Ul as Ce,Wn as we,Xs as O,Xu as Te,Ys as k,Zl as A,Zs as j,ac as M,cc as Ee,ec as De,ff as Oe,ha as ke,is as Ae,ju as je,lf as Me,nc as N}from"./index-TpVpnCcU.js";import{a as Ne,c as Pe,d as Fe,f as Ie,g as Le,l as Re,m as ze,n as Be,p as Ve,r as He,s as P,t as Ue,u as We,v as Ge,y as Ke}from"./EditorIcons-CY6zUPor.js";import{n as F,t as I}from"./StyledSelect-DDls6SxI.js";import"./OfIcon-CeIot3qe.js";import{t as qe}from"./RenderSettings-CRqMZUr4.js";import{C as L,S as R,T as Je,b as Ye,f as Xe,g as Ze,m as Qe,r as $e,u as et,y as tt}from"./ScenariosApi-BfdB-1Za.js";import{n as nt,r as rt}from"./ScenarioStart-Jr9WTiWs.js";import{G as it,M as at,P as ot,Z as st,d as ct,j as lt,q as z}from"./PlayerPalette-3sKt2Xq4.js";import{n as ut,t as dt}from"./ReplayCamera-BgaLcIca.js";import{t as ft}from"./GameView-MiyqVe3V.js";import{t as pt}from"./WebGLFrameBuilder-7zm2wJxl.js";import{n as mt}from"./WorkerClient-D2s2S4Pg.js";import{t as ht}from"./FlagUrl-Vhc8UJHy.js";import{t as gt}from"./repeat-BiIwvyYF.js";import{t as _t}from"./countries-BwkZSJ0T.js";function vt(e,t,n,r,i,a){return B({x:Math.min(e,n),y:Math.min(t,r),width:Math.abs(n-e)+1,height:Math.abs(r-t)+1},i,a)}function yt(e,t,n){return{x:e-n,y:t-n,width:2*n+1,height:2*n+1}}function B(e,t,n){let r=Math.max(0,e.x),i=Math.max(0,e.y),a=Math.min(t,e.x+e.width),o=Math.min(n,e.y+e.height);return a<=r||o<=i?null:{x:r,y:i,width:a-r,height:o-i}}function bt(e,t,n){return t>=e.x&&n>=e.y&&t<e.x+e.width&&n<e.y+e.height}function V(e,t,n,r){if(!bt(e,n,r))return!1;if(t===`rectangle`)return!0;let i=(2*(n-e.x)+1)/e.width-1,a=(2*(r-e.y)+1)/e.height-1;return i*i+a*a<=1}function xt(e,t,n,r,{shape:i=`rectangle`,move:a=!1}={}){let o=e.doc,{width:s,height:c}=o,l=B(t,s,c);if(l===null||n===0&&r===0)return!1;let u=[],d=[],f=(e,t,n)=>{n!==o.terrain[t*s+e]&&(u.push(t*s+e),d.push(n))},p=B({...l,x:l.x+n,y:l.y+r},s,c);if(p!==null)for(let e=p.y;e<p.y+p.height;e++)for(let a=p.x;a<p.x+p.width;a++)V(t,i,a-n,e-r)&&f(a,e,o.terrain[(e-r)*s+(a-n)]);if(a)for(let e=l.y;e<l.y+l.height;e++)for(let a=l.x;a<l.x+l.width;a++){let o=bt(l,a-n,e-r)&&V(t,i,a-n,e-r);V(t,i,a,e)&&!o&&f(a,e,0)}return u.length!==0&&(e.apply({type:`set_terrain`,tiles:u,terrain:d}),e.commit(),!0)}function St(e,t){let{width:n,height:r,terrain:i}=e.doc,a=B(t,n,r)??{x:0,y:0,width:0,height:0},o=new Uint8Array(a.width*a.height);for(let e=0;e<a.height;e++){let t=(a.y+e)*n+a.x;o.set(i.subarray(t,t+a.width),e*a.width)}return{...a,terrain:o}}function Ct(e,t,n,r){let i=e.doc,a=i.width,o=B(t,a,i.height);if(o===null)return!1;let s=(t.width-1)/2,c=t.x+s,l=t.y+s,u=r*Math.PI/180,d=Math.cos(u),f=Math.sin(u),p=[],m=[];for(let e=o.y;e<o.y+o.height;e++)for(let r=o.x;r<o.x+o.width;r++){if(!V(t,`circle`,r,e))continue;let o=r-c,s=e-l,u=o*d+s*f,h=s*d-o*f,g=c+Math.round(u),_=l+Math.round(h);if(!V(t,`circle`,g,_)){let e=1/0;for(let n of[Math.floor(u),Math.ceil(u)])for(let r of[Math.floor(h),Math.ceil(h)]){let i=(n-u)*(n-u)+(r-h)*(r-h);i<e&&V(t,`circle`,c+n,l+r)&&(e=i,g=c+n,_=l+r)}}let v=bt(n,g,_)?n.terrain[(_-n.y)*n.width+(g-n.x)]:0;v!==i.terrain[e*a+r]&&(p.push(e*a+r),m.push(v))}return p.length!==0&&(e.apply({type:`set_terrain`,tiles:p,terrain:m}),!0)}var wt=5;function Tt(e){let t=(Math.round(e)%360+360)%360,n=Math.round(t/90)*90;return Math.abs(t-n)<=wt?n%360:t}function Et(e,t,n,r,i,a,o){let s=[],c=new Set,l=Math.abs(n-e),u=-Math.abs(r-t),d=e<n?1:-1,f=t<r?1:-1,p=l+u,m=e,h=t;for(;Dt(s,c,m,h,i,a,o),m!==n||h!==r;){let e=2*p;e>=u&&(p+=u,m+=d),e<=l&&(p+=l,h+=f)}return s}function Dt(e,t,n,r,i,a,o){let s=i*i+i,c=Math.max(0,n-i),l=Math.min(a-1,n+i),u=Math.max(0,r-i),d=Math.min(o-1,r+i);for(let i=u;i<=d;i++){let o=i-r;for(let r=c;r<=l;r++){let c=r-n;if(c*c+o*o>s)continue;let l=i*a+r;if(t!==null){if(t.has(l))continue;t.add(l)}e.push(l)}}}var Ot=class{constructor(e,t,n,r){this.editor=e,this.radius=t,this.changes=n,this.edit=r,this.last=null,this.pending=new Set,this.changed=!1}moveTo(e,t){let{width:n,height:r}=this.editor.doc,i=this.last??{x:e,y:t},a=Et(i.x,i.y,e,t,this.radius,n,r);for(let e of a)this.changes(e)&&this.pending.add(e);this.last={x:e,y:t}}flush(){if(this.pending.size===0)return;let e=[...this.pending];this.pending.clear(),this.editor.apply(this.edit(e)),this.changed=!0}end(){return this.flush(),this.editor.commit(),this.changed}},kt=class extends Ot{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>r.terrain[e]!==t,e=>({type:`set_terrain`,tiles:e,terrain:e.map(()=>t)}))}},At=class extends Ot{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>{let n=r.owners[e];return t===null?n!==0:w(r.terrain[e])&&(n===0||r.nations[n-1].id!==t)},e=>({type:`set_owner`,tiles:e,owner:t}))}};function jt(e,t,n,r){if(!r(e))return[];let i=new Uint8Array(t*n),a=[e];i[e]=1;let o=e=>{i[e]===0&&r(e)&&(i[e]=1,a.push(e))};for(let e=0;e<a.length;e++){let r=a[e],i=r%t;i>0&&o(r-1),i<t-1&&o(r+1),r>=t&&o(r-t),r<t*(n-1)&&o(r+t)}return a}function Mt(e,t,n,r=h){let i=ne(e.terrain[t]),a=jt(t,e.width,e.height,t=>ne(e.terrain[t])===i).filter(t=>e.terrain[t]!==n),o=[];for(let e=0;e<a.length;e+=r){let t=a.slice(e,e+r);o.push({type:`set_terrain`,tiles:t,terrain:t.map(()=>n)})}return o}function Nt(e,t,n){let r=n===null?0:e.nations.findIndex(e=>e.id===n)+1,i=e.owners[t];return!w(e.terrain[t])||i===r?null:{type:`set_owner`,tiles:jt(t,e.width,e.height,t=>e.owners[t]===i&&w(e.terrain[t])),owner:n}}function Pt(e,t,n,r,i,a){let o=Ft(e,t,a);if(o!==null)return o;if(e.config.disabledUnits?.includes(n))return`disabled`;if(n===T.Warship)return i===null?`no_nation`:e.terrain[t]===0?e.warships.length>=1e3?`too_many`:{type:`place_warship`,warship:{nation:i,tile:t}}:`land`;let s=e.owners[t];return s===0?`unowned`:n===T.Port&&!y(e,t)?`no_shore`:{type:`place_structure`,structure:{type:n,tile:t,nation:e.nations[s-1].id,level:n===T.DefensePost?1:r}}}function Ft(e,t,n){let r=t%e.width,i=Math.floor(t/e.width),a=null,o=1/0,s=(t,n)=>{let a=t%e.width-r,s=Math.floor(t/e.width)-i,c=a*a+s*s;return c>n*n||c>o?!1:(o=c,!0)};for(let t of e.structures)s(t.tile,n(t.type))&&(a={type:`remove_structure`,tile:t.tile});for(let t of e.warships)s(t.tile,n(T.Warship))&&(a={type:`remove_warship`,tile:t.tile});return a}var H={terrain:[`terrain`,`select`,`spawn`],scenario:[`territory`,`units`]};function It(e,t){return H[t].includes(e)?e:e===`spawn`?`territory`:e===`territory`?`spawn`:H[t][0]}var Lt={terrain:`scenario_editor.tool_paint`,select:`scenario_editor.tool_select`,territory:`scenario_editor.tool_nations`,units:`scenario_editor.tool_units`,spawn:`scenario_editor.tool_nations`},Rt={terrain:`b`,select:`m`,territory:`n`,units:`u`,spawn:`n`},U=`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius`,W=`min-h-8 rounded-lg bg-white/10 px-3 py-1 transition-colors hover:bg-white/15 disabled:opacity-50 aria-pressed:bg-malibu-blue ${U}`,zt=`self-start rounded-sm text-red-400 hover:text-red-300 hover:underline ${U}`,Bt=`inline-flex h-9 shrink-0 items-center rounded-lg bg-white/10 px-3 transition-colors hover:bg-white/15 disabled:opacity-50 lg:px-4 ${U}`,Vt=`inline-flex h-9 shrink-0 items-center rounded-lg bg-malibu-blue px-3 font-semibold transition-colors hover:bg-aquarius disabled:opacity-50 lg:px-4 ${U}`,G=`h-8 min-w-0 rounded-lg border border-white/10 bg-black/40 px-2 text-white focus:border-aquarius focus:outline-none disabled:opacity-50`,Ht=`hud-modal absolute top-16 right-2 z-10 flex max-h-[calc(100dvh-5rem)] flex-col gap-3 overflow-y-auto p-4 text-sm md:right-[20.75rem]`,K=(e,t)=>M`
  <label class="grid grid-cols-[6rem_1fr] items-center gap-2">
    <span class="text-white/80">${e}</span>
    ${t}
  </label>
`,q=(t,n,r,i)=>M`
  <label
    class="relative flex min-h-6 cursor-pointer items-center justify-between gap-2 rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-aquarius"
    title=${i??N}
  >
    <span class="min-w-0 truncate text-white/80" title=${t}>${t}</span>
    <input
      type="checkbox"
      class="sr-only"
      .checked=${F(n)}
      @change=${e=>r(e.target.checked)}
    />
    <span class="flex shrink-0">${e(n)}</span>
  </label>
`,Ut={info:`text-white/60`,warning:`rounded-lg bg-amber-400/10 px-3 py-2 text-amber-200`,problem:`rounded-lg bg-red-500/15 px-3 py-2 text-red-300`},J=(e,t=`info`)=>M`<p
    class="text-[13px] leading-4.5 ${Ut[t]}"
    role=${t===`info`?N:`status`}
  >
    ${e}
  </p>`,Wt={[T.City]:`unit_type.city`,[T.DefensePost]:`unit_type.defense_post`,[T.SAMLauncher]:`unit_type.sam_launcher`,[T.MissileSilo]:`unit_type.missile_silo`,[T.Port]:`unit_type.port`,[T.Factory]:`unit_type.factory`,[T.Warship]:`unit_type.warship`},Gt={[T.City]:`city`,[T.DefensePost]:`shield`,[T.SAMLauncher]:`sam-launcher`,[T.MissileSilo]:`missile-silo`,[T.Port]:`port`,[T.Factory]:`factory`,[T.Warship]:`warship`},Kt={disabled:`scenario_editor.unit_disabled`,unowned:`scenario_editor.structure_unowned`,no_shore:`scenario_editor.structure_no_shore`,no_nation:`scenario_editor.warship_no_nation`,land:`scenario_editor.warship_land`,too_many:`scenario_editor.warship_too_many`};function qt(e,t){let n=t.config.disabledUnits??[];return[...ye.types,T.Warship].filter(e=>!n.includes(e))}function Jt(e,t){let n=qt(e,t);return n.includes(e.unitType)?e.unitType:n[0]??e.unitType}function Yt(e){let t=e.doc,n=qt(e,t),r=Jt(e,t),i=r===T.Warship,a=!i&&r!==T.DefensePost,o=A(`scenario_editor.unit_type`),s=A(`scenario_editor.warship_nation`);return M`
    <div class="grid grid-cols-3 gap-2" role="group" aria-label=${o}>
      ${n.map(t=>{let n=A(Wt[t]);return M`<button
          class="flex h-16 min-w-0 flex-col items-center justify-center gap-1.5 rounded-lg bg-white/5 px-1 text-xs leading-4 text-white/80 ring-malibu-blue transition-colors ring-inset hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-aquarius aria-pressed:bg-malibu-blue/25 aria-pressed:text-white aria-pressed:ring-2"
          aria-pressed=${t===r}
          title=${n}
          @click=${()=>{e.unitType=t,e.unitProblem=null}}
        >
          <of-icon name=${Gt[t]} size="20"></of-icon>
          <span class="max-w-full truncate">${n}</span>
        </button>`})}
    </div>
    ${i?K(s,I({ariaLabel:s,value:e.selectedNation()?.id??``,options:[{value:``,label:A(`scenario_editor.no_nation`)},...t.nations.map(e=>({value:e.id,label:e.name}))],onChange:t=>{e.nationId=t||null,e.unitProblem=null}})):K(A(`scenario_editor.structure_level`),M`<input
              type="number"
              min="1"
              max=${100}
              step="1"
              class=${G}
              ?disabled=${!a}
              .value=${F(String(a?e.structureLevel:1))}
              @change=${t=>{let n=t.target.valueAsNumber;Number.isInteger(n)&&(e.structureLevel=Math.max(1,Math.min(100,n))),e.requestUpdate()}}
            />`)}
    ${e.unitProblem===null?N:J(A(Kt[e.unitProblem],{max:oe}),`problem`)}
  `}var Xt=1.0015;function Zt(e,t,n,r){let i=t*n,a=i<=r.dotsZoomThreshold?r.dotScale:i>=r.iconGrowZoom?i/r.iconGrowZoom:Math.min(1,i/r.iconScaleFactorZoomedOut),o=r.shapes[e]?.scale??1;return Math.max(10,r.iconSize*a*o/2/n)}function Qt(e,t){let n=t.currentTarget;n.setPointerCapture(t.pointerId);let r=n.getBoundingClientRect(),i=t.clientX-r.left,a=t.clientY-r.top,o=e.stroke;if(o!==null)o.confirmed?X(e):e.stroke=null,e.gestures?.down(o.pointerId,o.x,o.y);else if(e.select.selectDrag!==null){let t=e.select.selectDrag;e.select.selectDrag=null,e.gestures?.down(t.pointerId,t.x,t.y)}else if(e.select.turnDrag!==null){let t=e.select.turnDrag;e.select.endTurn(),e.gestures?.down(t.pointerId,t.x,t.y)}else if(e.tool===`select`){if(t.button===0&&e.gestures?.active===!1&&(e.select.startTurn(t.pointerId,i,a,r)||e.select.startSelectDrag(t.pointerId,i,a,r)))return}else if(e.tool===`territory`&&t.button===0&&e.gestures?.active===!1&&(t.altKey||t.shiftKey&&e.erase)){t.altKey?tn(e,i,a,r):nn(e,i,a,r);return}else if(e.tool===`units`||e.tool===`spawn`||Y(e))e.pendingClick=t.button===0&&e.gestures?.active===!1?{pointerId:t.pointerId,x:i,y:a}:null;else if(t.button===0&&e.gestures?.active===!1&&$t(e,t.pointerId,t.pointerType!==`touch`,i,a,r))return;e.gestures?.down(t.pointerId,i,a)}function $t(e,t,n,r,i,a){let o=e.editor;if(o===null||e.status!==`ready`||e.starting)return!1;let s=e.erase?null:e.selectedNation()?.id??null;return e.tool===`territory`&&s===null&&!e.erase?!1:(e.beginEdit(),e.stroke={pointerId:t,brush:e.tool===`terrain`?new kt(o,en(e),e.brushRadius):new At(o,s,e.brushRadius),x:r,y:i,startX:r,startY:i,confirmed:n},an(e,r,i,a),!0)}function en(e){return e.terrainKind===`water`?0:e.terrainKind===`land`?me(e.elevation):159}function Y(e){return e.fill&&(e.tool===`terrain`||e.tool===`territory`&&!e.erase)}function tn(e,t,n,r){let i=e.doc,a=un(e,t,n,r);i!==null&&a!==null&&i.owners[a]!==0&&(e.pickNation(i.nations[i.owners[a]-1].id),e.showPickedNation())}function nn(e,t,n,r){let i=e.doc,a=un(e,t,n,r);if(i===null||a===null)return;let o=Nt(i,a,null);o!==null&&e.applyEdit(o)&&e.noteTerrainRemoved()}function rn(e,t,n,r){let i=e.doc,a=Z(e,t,n,r);if(i===null||a===null||a.x<0||a.y<0||a.x>=i.width||a.y>=i.height)return;let o=a.y*i.width+a.x;if(e.tool===`terrain`){let t=Mt(i,o,en(e));t.length>0&&e.applyEdit(t)&&e.noteTerrainRemoved();return}let s=e.selectedNation();if(s===null)return;let c=Nt(i,o,s.id);c!==null&&e.applyEdit(c)&&e.noteTerrainRemoved()}function an(e,t,n,r){let i=e.stroke,a=e.camera;if(i===null||a===null)return;i.x=t,i.y=n;let o=a.worldAt(t,n,r.width,r.height);i.brush.moveTo(Math.floor(o.x),Math.floor(o.y))}function X(e){let t=e.stroke;t!==null&&(e.stroke=null,t.brush.end()&&e.saveDraft(),e.noteTerrainRemoved(),e.requestUpdate())}function on(e,n){let r=n.currentTarget.getBoundingClientRect();e.hover={x:n.clientX-r.left,y:n.clientY-r.top};let i=e.pendingClick;i?.pointerId===n.pointerId&&Math.hypot(e.hover.x-i.x,e.hover.y-i.y)>8&&(e.pendingClick=null);let a=e.stroke;if(a?.pointerId===n.pointerId){if(n.buttons&1){let{x:t,y:n}=e.hover;Math.hypot(t-a.startX,n-a.startY)>8&&(a.confirmed=!0),an(e,t,n,r);return}X(e),e.gestures?.down(n.pointerId,e.hover.x,e.hover.y)}if(e.select.selectDrag?.pointerId===n.pointerId){if(n.buttons&1){e.select.dragSelection(e.hover.x,e.hover.y,r);return}e.select.selectDrag=null,e.gestures?.down(n.pointerId,e.hover.x,e.hover.y)}if(e.select.turnDrag?.pointerId===n.pointerId){if(n.buttons&1){e.select.dragTurn(e.hover.x,e.hover.y,r);return}e.select.endTurn(),e.gestures?.down(n.pointerId,e.hover.x,e.hover.y)}let o=Z(e,e.hover.x,e.hover.y,r);n.currentTarget.style.cursor=e.select.onHandle(e.hover.x,e.hover.y,r)?`grab`:e.tool===`select`&&e.select.selection!==null&&o!==null&&V(e.select.selection,e.select.selectShape,o.x,o.y)?`move`:``;let s=e.gestures;e.status===`ready`&&s?.active===!1&&e.hudBus.emit(new t(n.clientX,n.clientY)),s?.move(n.pointerId,n.clientX-r.left,n.clientY-r.top,r.width,r.height)}function sn(e,t){e.pendingClick=null,e.select.selectDrag?.pointerId===t.pointerId&&(e.select.selectDrag=null),e.stroke?.pointerId===t.pointerId&&!e.stroke.confirmed&&(e.stroke=null),cn(e,t)}function cn(e,t){if(e.stroke?.pointerId===t.pointerId&&X(e),e.select.selectDrag?.pointerId===t.pointerId&&e.select.endSelectDrag(),e.select.turnDrag?.pointerId===t.pointerId&&e.select.endTurn(),e.pendingClick?.pointerId===t.pointerId){e.pendingClick=null;let n=t.currentTarget.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;if(e.tool===`units`)ln(e,r,i,n,t.shiftKey);else if(Y(e))rn(e,r,i,n);else if(e.placingNation()!==null)fn(e,r,i,n);else{let t=dn(e,r,i,n);t!==null&&(e.pickMapNation(t),e.showPickedNation())}}e.gestures?.up(t.pointerId),t.pointerType!==`mouse`&&(e.hover=null)}function Z(e,t,n,r){let i=e.camera;if(i===null)return null;let a=i.worldAt(t,n,r.width,r.height);return{x:Math.floor(a.x),y:Math.floor(a.y)}}function ln(e,t,n,r,i=!1){let a=e.doc,o=e.camera;if(a===null||o===null)return;let s=o.worldAt(t,n,r.width,r.height),c=Math.floor(s.x),l=Math.floor(s.y);if(c<0||l<0||c>=a.width||l>=a.height)return;let u=e.session?.structure??null,d=e=>e===T.Warship||u===null?10:Zt(e,o.zoom,lt(),u),f=Pt(a,l*a.width+c,Jt(e,a),e.structureLevel,e.selectedNation()?.id??null,e=>i?0:d(e)/o.zoom);typeof f==`string`?e.unitProblem=f:(e.unitProblem=null,e.applyEdit(f))}function un(e,t,n,r){let i=e.doc,a=e.camera;if(i===null||a===null)return null;let o=a.worldAt(t,n,r.width,r.height),s=Math.floor(o.x),c=Math.floor(o.y);return s<0||c<0||s>=i.width||c>=i.height?null:c*i.width+s}function dn(e,t,n,r){let i=e.doc,a=e.camera;if(i===null||a===null)return null;let o=Math.max(10,Math.max(12,a.zoom)/2),s=null,c=o;for(let o of i.mapNations){if(o.spawn===null)continue;let l=(o.spawn%i.width+.5-a.x)*a.zoom+r.width/2,u=(Math.floor(o.spawn/i.width)+.5-a.y)*a.zoom+r.height/2,d=Math.hypot(t-l,n-u);(d<c||d===c&&(s===null||s!==e.mapNationId))&&(c=d,s=o.id)}return s}function fn(e,t,n,r){let i=e.doc,a=e.placingNation(),o=un(e,t,n,r);i!==null&&a!==null&&o!==null&&(e.spawnProblem=!w(i.terrain[o]),e.spawnProblem||(e.placingSpawn=!1,a.spawn!==o&&e.applyEdit({type:`set_map_nation`,id:a.id,spawn:o})))}function pn(e,t){t.preventDefault();let n=t.currentTarget.getBoundingClientRect();e.camera?.zoomAt(t.clientX-n.left,t.clientY-n.top,Xt**+-t.deltaY,n.width,n.height)}function mn(e,t,n=hn(e)){let r=[];if(We(e,t)&&r.push({type:`no_playable`,blocks:!0}),t.includes(`map`)){Re(e.meta.name)||r.push({type:`map_name`,blocks:!0}),e.terrain.some(w)||r.push({type:`map_no_land`,blocks:!0});let n=e.mapNations.filter(e=>e.spawn===null);n.length>0&&r.push({type:`no_spawn`,blocks:!0,nations:n.map(e=>e.id)}),t.includes(`scenario`)&&!Fe(e)&&r.push({type:`nations_differ`,blocks:!0})}return t.includes(`scenario`)&&n.length>0&&r.push({type:`no_land`,blocks:!1,nations:n}),e.meta.description.trim()===``&&r.push({type:`no_description`,blocks:!1}),r}function hn(e){let t=new Uint8Array(e.nations.length+1),{owners:n}=e;for(let e=0;e<n.length;e++)t[n[e]]=1;return e.nations.filter((e,n)=>t[n+1]===0).map(e=>e.id)}var gn=1e6,_n=128;async function vn(e,t,n=bn){return e.publish({scenarioId:t.id,title:yn(t.name),description:t.description.trim()===``?A(`scenario_editor.workshop_description`):t.description,previewPng:await n(t.thumbnail,gn),changeNote:A(`scenario_editor.version`,{version:t.version})})}function yn(e){let t=new TextEncoder,n=e.trim()||A(`scenario_editor.untitled`);for(;t.encode(n).length>_n;)n=Array.from(n).slice(0,-1).join(``);return n}async function bn(e,t){let n=await createImageBitmap(new Blob([e],{type:`image/webp`}));try{let{width:e,height:r}=n;for(;;){let i=new OffscreenCanvas(e,r);i.getContext(`2d`).drawImage(n,0,0,e,r);let a=await i.convertToBlob({type:`image/png`}),o=new Uint8Array(await a.arrayBuffer());if(o.length<=t||e===1&&r===1)return o;let s=Math.sqrt(t/o.length)*.9;e=Math.max(1,Math.floor(e*s)),r=Math.max(1,Math.floor(r*s))}}finally{n.close()}}function xn(e,t){Cn(e,[`scenario`],(e,n,r)=>rt(e,t,r))}function Sn(e){let t=e.doc;t===null||e.status!==`ready`||e.starting||(Re(t.meta.name)?(X(e),e.select.endTurn(),t.terrain.some(w)?Cn(e,[`map`],nt):E(A(`scenario_editor.play_map_no_land`))):E(A(`scenario_editor.play_map_name_invalid`)))}async function Cn(e,t,n){let r=e.editor,i=e.session?.worker??null,a=e.draftId,o=e.saver;if(r!==null&&i!==null&&a!==null&&o!==null&&!(e.status!==`ready`||e.starting)){X(e),e.select.endTurn(),e.playMenu=!1,e.starting=!0;try{let s=await o.flush();if(s!==null){E(L(s));return}let c=await Pe(r.doc,e=>i.editorCommand(e),{scenario:{id:a,version:0},gitCommit:Te.gitCommit(),kinds:t}),l=document.querySelector(`username-input`),u=l?.resolvedName()??Ee(),d=new ve().anonymizeToggle()?null:l?.getClanTag()??null,f=await n(c,a,{username:u.name,clanTag:d});if(e.abort.signal.aborted)return;Ce(we(a)),e.dispatchEvent(new CustomEvent(`join-lobby`,{detail:f,bubbles:!0,composed:!0,cancelable:!0}))}catch(e){console.error(`scenario editor: test play failed:`,e),E(A(`scenario_editor.play_failed`))}finally{e.starting=!1}}}function wn(e){return[...e.publishScenario?[`scenario`]:[],...e.publishMap?[`map`]:[]]}async function Tn(e){let t=e.editor,n=e.session?.worker??null,r=e.draftId,i=e.saver;if(t===null||n===null||r===null||i===null||e.status!==`ready`||e.starting)return;X(e),e.select.endTurn(),e.keepDescription();let a=wn(e);if(a.length===0||mn(t.doc,a,e.landless()).some(e=>e.blocks)){e.requestUpdate();return}e.publishDialog=!1,e.playMenu=!1,e.starting=!0,e.publishing=!0;let o=e.alsoWorkshop?je():null;try{let s=await i.flush();if(s!==null){E(L(s));return}let c=await et();if(typeof c==`string`){E(L(c));return}let l=c.find(e=>e.id===r);if(l===void 0){E(L(`not_found`));return}let u=(l.latestVersion??0)+1,{meta:d}=t.doc,f=new Uint8Array,p=structuredClone(t.doc),m=await Pe(p,e=>n.editorCommand(e),{scenario:{id:r,version:u},gitCommit:Te.gitCommit(),kinds:a,renderThumbnail:async e=>f=await Ie(e)}),h=await Qe(r,m);if(e.abort.signal.aborted)return;if(typeof h==`string`){E(L(h,Ze()));return}e.publishedVersion=h.version,e.keepName(p.meta.name),e.publishedToWorkshop=!1;let g=await Ye(r,h.version,p);typeof g==`string`&&console.warn(`scenario editor: storing the document failed:`,g),o!==null&&await En(e,o,{id:r,name:d.name,description:d.description,version:h.version,thumbnail:f})}catch(e){console.error(`scenario editor: publishing failed:`,e),E(A(`scenario_editor.publish_failed`))}finally{e.starting=!1,e.publishing=!1}}async function En(e,t,n){try{let r=await vn(t,n);if(e.abort.signal.aborted)return;if(!r.ok)throw Error(r.error);e.publishedToWorkshop=!0,r.legalAgreementRequired&&(t.open(r.itemId).catch(()=>{}),E(A(`scenario_editor.workshop_agreement`)))}catch(t){if(console.error(`scenario editor: Workshop publishing failed:`,t),e.abort.signal.aborted)return;E(A(`scenario_editor.workshop_failed`))}}var Dn=s().min(1).max(64),On=1e3,kn=s().max(On),An=le.partial().extend({type:o(`set_map_nation`),id:s()}),jn=[`add_nation`,`remove_nation`,`set_owner`,`set_terrain`],Mn=class{constructor(e,t,n=h){this.doc=e,this.send=t,this.terrainBatch=n,this.undoStack=[],this.redoStack=[],this.open=[],this.openTerrain=!1,this.revision=0,this.landRevision=0}apply(e){this.run(e),this.redoStack=[]}commit(){this.open.length>0?this.undoStack.push(this.closeStep()):this.openTerrain&&this.closeStep()}revertOpen(){let e=this.open.reverse().flat();this.open=[];for(let t of e)this.applyEdit(t),this.revision++}canUndo(){return this.open.length>0||this.undoStack.length>0}canRedo(){return this.redoStack.length>0}undo(){this.commit();let e=this.undoStack.pop();e!==void 0&&this.redoStack.push(this.applyStep(e))}redo(){let e=this.redoStack.pop();e!==void 0&&this.undoStack.push(this.applyStep(e))}keepName(e){this.doc.meta.name=Dn.parse(e);let t=e=>e.filter(e=>e.type!==`set_name`);this.open=this.open.map(t),this.undoStack=this.undoStack.map(t).filter(e=>e.length>0),this.redoStack=this.redoStack.map(t).filter(e=>e.length>0)}applyStep(e){for(let t of e)this.run(t);return this.closeStep()}run(e){this.open.push(this.applyEdit(e)),this.revision++,e.type===`set_terrain`&&(this.openTerrain=!0)}closeStep(){this.openTerrain&&this.send({type:`end_terrain_edit`});let e=this.open.reverse().flat();return this.open=[],this.openTerrain=!1,e}applyEdit(e){let t=this.doc;switch(jn.includes(e.type)&&this.landRevision++,e.type){case`set_name`:{let n=Dn.parse(e.name),r=t.meta.name;return t.meta.name=n,[{type:`set_name`,name:r}]}case`set_description`:{let n=kn.parse(e.description),r=t.meta.description;return t.meta.description=n,[{type:`set_description`,description:r}]}case`add_nation`:{let n=se.parse(e.nation);ee(t.config,n.team);let r=e.index??t.nations.length;if(t.nations.some(e=>e.id===n.id))throw Error(`nation ${n.id} already exists`);if(t.nations.length>=400)throw Error(`a scenario has at most 400 nations`);if(r<0||r>t.nations.length)throw Error(`no place ${r} in the nation list`);t.nations.splice(r,0,n);let i=t.owners;for(let e=0;e<i.length;e++)i[e]>r&&i[e]++;return this.send({type:`add_nation`,id:n.id,name:n.name,flag:n.flag}),this.send({type:`set_nation`,id:n.id,troops:n.troops,gold:n.gold,playable:n.playable,team:n.team}),[{type:`remove_nation`,id:n.id}]}case`remove_nation`:{let n=g(t,e.id),r=n+1,i=[],a=t.owners;for(let e=0;e<a.length;e++)a[e]===r?(i.push(e),a[e]=0):a[e]>r&&a[e]--;let o=t.structures.filter(t=>t.nation===e.id);t.structures=t.structures.filter(t=>t.nation!==e.id);let s=this.removeWarships(t=>t.nation===e.id),c=t.alliances.filter(t=>t.includes(e.id));t.alliances=t.alliances.filter(t=>!t.includes(e.id));let[l]=t.nations.splice(n,1);return this.send({type:`remove_nation`,id:e.id}),[{type:`add_nation`,nation:l,index:n},...i.length>0?[{type:`set_owner`,tiles:i,owner:e.id}]:[],...o.map(e=>({type:`place_structure`,structure:e})),...s,...c.map(e=>({type:`add_alliance`,nations:e}))]}case`set_nation`:{let{type:n,id:r,...i}=f.parse(e),a=t.nations[g(t,r)];i.team!==void 0&&ee(t.config,i.team);let o=Object.keys(i).filter(e=>i[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,i[e]])),c=Object.fromEntries(o.map(e=>[e,a[e]]));Object.assign(a,s);let l=this.removeTeammateAlliances();return this.send({type:n,id:r,...s}),[{type:n,id:r,...c},...l]}case`add_map_nation`:{let n=le.parse(e.nation),r=e.index??t.mapNations.length;if(t.mapNations.some(e=>e.id===n.id))throw Error(`map nation ${n.id} already exists`);if(t.mapNations.length>=400)throw Error(`a map has at most 400 nations`);if(r<0||r>t.mapNations.length)throw Error(`no place ${r} in the map's nation list`);return n.spawn!==null&&ae(t.terrain,n.spawn),t.mapNations.splice(r,0,n),[{type:`remove_map_nation`,id:n.id}]}case`remove_map_nation`:{let n=Nn(t,e.id),[r]=t.mapNations.splice(n,1);return[{type:`add_map_nation`,nation:r,index:n}]}case`set_map_nation`:{let n=t.mapNations[Nn(t,e.id)],{type:r,id:i,...a}=An.parse(e);a.spawn!==void 0&&a.spawn!==null&&ae(t.terrain,a.spawn);let o=Object.keys(a).filter(e=>a[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,n[e]]));return Object.assign(n,Object.fromEntries(o.map(e=>[e,a[e]]))),[{type:r,id:i,...s}]}case`set_owner`:{let n=e.owner===null?0:g(t,e.owner)+1;for(let r of e.tiles)if(C(t,r),n!==0&&!w(t.terrain[r]))throw Error(`tile ${r} can't be owned`);let r=new Map;for(let i of e.tiles){let e=t.owners[i];e!==n&&(r.has(e)||r.set(e,[]),r.get(e).push(i),t.owners[i]=n)}let i=this.removeStructures(e=>t.owners[e.tile]!==g(t,e.nation)+1);return this.send({type:`set_owner`,tiles:e.tiles,owner:e.owner}),[...this.ownerEdits(r),...i]}case`place_structure`:{let n=ue.parse(e.structure);fe(t,n);let{type:r,...i}=n;return this.send({type:`place_structure`,unit:r,...i}),[{type:`remove_structure`,tile:n.tile}]}case`add_alliance`:{let n=ie(t,...e.nations);return this.send({type:`add_alliance`,nations:n}),[{type:`remove_alliance`,nations:n}]}case`remove_alliance`:{let n=S(t,...e.nations);if(n===-1)throw Error(`${e.nations.join(` and `)} are not allies`);let[r]=t.alliances.splice(n,1);return this.send({type:`remove_alliance`,nations:r}),[{type:`add_alliance`,nations:r}]}case`set_config`:{let n=te.parse(e.config),r=e.teams??{};for(let[e,i]of Object.entries(r))g(t,e),ee(n,i);let i=t.config;t.config=n;let a=n.disabledUnits??[],o=t.structures.filter(e=>a.includes(e.type));t.structures=t.structures.filter(e=>!a.includes(e.type));let s=m(n)?[]:t.warships;s.length>0&&(t.warships=[]);let c=ce(n)?[]:t.alliances;c.length>0&&(t.alliances=[]);for(let e of o)this.send({type:`remove_structure`,tile:e.tile});for(let e of s)this.send({type:`remove_warship`,tile:e.tile});for(let e of c)this.send({type:`remove_alliance`,nations:e});let l=this.setTeams(r),u=this.removeTeammateAlliances();for(let e of Object.keys(l))this.send({type:`set_nation`,id:e,team:null});for(let e of Object.keys(l)){let n=t.nations[g(t,e)].team;n!==null&&this.send({type:`set_nation`,id:e,team:n})}return[{type:`set_config`,config:i,teams:l},...u,...o.map(e=>({type:`place_structure`,structure:e})),...s.map(e=>({type:`place_warship`,warship:e})),...c.map(e=>({type:`add_alliance`,nations:e}))]}case`remove_structure`:{C(t,e.tile);let n=c(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no structure`);return t.structures=t.structures.filter(e=>e!==n),this.send({type:`remove_structure`,tile:e.tile}),[{type:`place_structure`,structure:n}]}case`place_warship`:{let n=b.parse(e.warship);return x(t,n),this.send({type:`place_warship`,...n}),[{type:`remove_warship`,tile:n.tile}]}case`remove_warship`:{C(t,e.tile);let n=p(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no warship`);return t.warships=t.warships.filter(e=>e!==n),this.send({type:`remove_warship`,tile:e.tile}),[{type:`place_warship`,warship:n}]}case`set_terrain`:{if(e.tiles.length!==e.terrain.length)throw Error(`${e.tiles.length} tiles but ${e.terrain.length} terrain values`);let n=new Map;e.tiles.forEach((r,i)=>{if(C(t,r),!v(e.terrain[i]))throw Error(`${e.terrain[i]} is not an authored terrain`);n.set(r,e.terrain[i])});let r=[...n.keys()],i=r.map(e=>t.terrain[e]),a=new Map,o=new Set;for(let[e,r]of n){if(ne(t.terrain[e])===ne(r))continue;o.add(e);let n=t.owners[e];n!==0&&(a.has(n)||a.set(n,[]),a.get(n).push(e),t.owners[e]=0)}let s=[...this.removeStructures(e=>o.has(e.tile)),...this.removeWarships(e=>o.has(e.tile)),...this.clearSpawns(e=>o.has(e))],c=[];for(let e=0;e<r.length;e+=this.terrainBatch){let a=r.slice(e,e+this.terrainBatch);for(let e of a)t.terrain[e]=n.get(e);let o=this.removeStructures(e=>e.type===T.Port&&!y(t,e.tile));for(let e of o)s.push(e);c.unshift({type:`set_terrain`,tiles:a,terrain:i.slice(e,e+this.terrainBatch)})}return Le(r,[...n.values()],this.send,this.terrainBatch),[...c,...this.ownerEdits(a),...s]}}}setTeams(e){let t=this.doc,n=u(t.config),r=t=>Object.prototype.hasOwnProperty.call(e,t),i=t.nations.filter(t=>r(t.id)?t.team!==e[t.id]:t.team===null?n.length>0:!n.includes(t.team)),a=Object.fromEntries(i.map(e=>[e.id,e.team]));for(let e of i)e.team=null;for(let n of i)n.team=r(n.id)?e[n.id]:re(t);return a}removeTeammateAlliances(){let e=this.doc,t=new Map(e.nations.map(e=>[e.id,e.team])),n=e.alliances.filter(([e,n])=>t.get(e)!==null&&t.get(e)===t.get(n));if(n.length===0)return[];let r=new Set(n);e.alliances=e.alliances.filter(e=>!r.has(e));for(let e of n)this.send({type:`remove_alliance`,nations:e});return n.map(e=>({type:`add_alliance`,nations:e}))}removeStructures(e){let t=this.doc.structures.filter(e);return this.doc.structures=this.doc.structures.filter(t=>!e(t)),t.map(e=>({type:`place_structure`,structure:e}))}removeWarships(e){let t=this.doc.warships.filter(e);return this.doc.warships=this.doc.warships.filter(t=>!e(t)),t.map(e=>({type:`place_warship`,warship:e}))}clearSpawns(e){return this.doc.mapNations.flatMap(t=>{if(t.spawn===null||!e(t.spawn))return[];let n=t.spawn;return t.spawn=null,[{type:`set_map_nation`,id:t.id,spawn:n}]})}ownerEdits(e){return[...e].map(([e,t])=>({type:`set_owner`,tiles:t,owner:e===0?null:this.doc.nations[e-1].id}))}};function Nn(e,t){let n=e.mapNations.findIndex(e=>e.id===t);if(n===-1)throw Error(`no map nation ${t}`);return n}var Pn=e=>{let t=ht(e);return t===null?M`<span class="h-3 w-4.5 shrink-0" aria-hidden="true"></span>`:M`<img
        class="h-3 w-4.5 shrink-0 rounded-xs object-cover"
        src=${t}
        alt=""
        loading="lazy"
      />`};function Fn(e){let{picked:t}=e;return M`<li
    class="rounded-lg ${t?`bg-malibu-blue/20 ring-1 ring-aquarius/60 ring-inset`:``}"
    ?data-picked-nation=${t}
  >
    <div class="flex items-center">
      <button
        class="flex h-8.5 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 text-left transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-aquarius"
        aria-pressed=${t}
        title=${e.name}
        @click=${e.onPick}
      >
        ${e.color===void 0?N:M`<span
                class="size-3 shrink-0 rounded-xs bg-white/20"
                style=${e.color===null?N:`background: ${e.color}`}
                aria-hidden="true"
              ></span>`}
        ${Pn(e.flag)}
        <span class="min-w-0 truncate">${e.name}</span>
      </button>
      <span class="shrink-0 px-2 text-xs text-white/60 tabular-nums"
        >${e.aside}</span
      >
    </div>
    ${t?M`<div class="flex flex-col gap-2 px-3 pt-1 pb-3">
            ${e.fields()}
          </div>`:N}
  </li>`}var In=e=>M`<span class="text-amber-300">${e}</span>`;function Ln(e){return e.mapNations.map(({id:e,name:t,spawn:n,flag:r})=>({id:e,name:t,tile:n,flag:r}))}function Rn(e,t){let n=e.spawnList;if(n?.editor===t&&n.revision===t.revision)return n.markers;let r=Ln(t.doc);return e.spawnList={editor:t,revision:t.revision,markers:r},r}function zn(e,t){let n=e.brushPreview,r=e.camera,i=e.hover;if(n===null)return;if(i===null||r===null){n.style.display=`none`;return}let a=t.clientWidth,o=t.clientHeight,s=r.worldAt(i.x,i.y,a,o),c=(Math.floor(s.x)+.5-r.x)*r.zoom+a/2,l=(Math.floor(s.y)+.5-r.y)*r.zoom+o/2,u=(2*(e.stroke?.brush.radius??(e.tool===`units`||e.tool===`spawn`||e.tool===`select`||Y(e)?0:e.brushRadius))+1)*r.zoom;n.style.display=`block`,n.style.left=`${c-u/2}px`,n.style.top=`${l-u/2}px`,n.style.width=`${u}px`,n.style.height=`${u}px`}function Bn(e,t){let n=e.selectionBox,r=e.camera,i=e.doc;if(n===null)return;let a=e.select.selectDrag?.confirmed?e.select.selectDrag:null,o=e.select.selection;if(a!==null&&i!==null){let{from:t,to:n}=a;o=a.move?o&&{...o,x:o.x+n.x-t.x,y:o.y+n.y-t.y}:e.select.drawnBox(t,n,i)}let s=t.clientWidth,c=t.clientHeight,l=e.turnHandleEl,u=a===null?e.select.turnHandle(s,c):null;if(l!==null&&(l.style.display=u===null?`none`:`block`,u!==null)){l.style.left=`${u.x}px`,l.style.top=`${u.y}px`;let t=`${e.select.turnAngle()}°`;l.textContent!==t&&(l.textContent=t)}o===null||r===null||e.tool!==`select`?n.style.display=`none`:(n.style.display=`block`,n.style.left=`${(o.x-r.x)*r.zoom+s/2}px`,n.style.top=`${(o.y-r.y)*r.zoom+c/2}px`,n.style.width=`${o.width*r.zoom}px`,n.style.height=`${o.height*r.zoom}px`,n.dataset.size=A(`scenario_editor.stock_size`,{width:o.width,height:o.height}),n.style.borderRadius=e.select.selectShape===`rectangle`?``:`50%`)}function Vn(e,t){let n=e.spawnLayer,r=e.camera,i=e.doc;if(n===null||r===null||i===null)return;let a=t.clientWidth,o=t.clientHeight,s=e.editor?.revision,c=e.placingNation(),l=c!==null&&e.hover!==null?{id:c.id,...e.hover}:null,u=l===null?``:`${l.id} ${l.x} ${l.y}`,d=`${s} ${r.x} ${r.y} ${r.zoom} ${a} ${o} ${u}`;if(d===e.spawnsPlacedAt)return;e.spawnsPlacedAt=d;let f=new Map(i.mapNations.map(e=>[e.id,e.spawn]));n.style.setProperty(`--spawn-size`,`${Math.max(12,r.zoom)}px`);for(let e of n.children){let t=e.dataset.spawnMarker;if(l?.id===t){e.hidden=!f.has(t),e.style.transform=`translate(${l.x}px, ${l.y}px)`;continue}let n=e.dataset.tile===``?null:Number(e.dataset.tile);if(e.hidden=n===null||f.get(t)!==n,n===null)continue;let s=n%i.width+.5,c=Math.floor(n/i.width)+.5;e.style.transform=`translate(${(s-r.x)*r.zoom+a/2}px, ${(c-r.y)*r.zoom+o/2}px)`}}function Hn(e){let t=e.selectedMapNation()?.id;return M`
    <div
      id="scenario-editor-spawns"
      class="pointer-events-none absolute inset-0 isolate overflow-hidden"
    >
      ${Rn(e,e.editor).map(e=>{let n=e.id===t,r=n?`border-yellow-300`:`border-white`,i=n?`bg-yellow-300/50`:`bg-white/40`;return M`<div
          class="absolute top-0 left-0 ${n?`z-10`:``}"
          data-spawn-marker=${e.id}
          data-tile=${e.tile??``}
        >
          <div
            class="absolute size-[var(--spawn-size)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-[0_0_0_1px_rgba(0,0,0,0.6)] ${r} ${i}"
          ></div>
          <span
            class="absolute top-[calc(var(--spawn-size)/2_+_2px)] flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-xs [text-shadow:0_0_3px_black] ${n?`font-semibold text-yellow-300`:`text-white`}"
            >${e.flag===null?N:Pn(e.flag)}${e.name}</span
          >
        </div>`})}
    </div>
  `}var Un=12;function Wn(e){let t=e.nationLand(),n=e.selectedNation()?.id;return M`
    <div
      id="scenario-editor-names"
      class="pointer-events-none absolute inset-0 isolate overflow-hidden ${e.tool===`units`?`opacity-50`:``}"
    >
      ${e.doc.nations.map((e,r)=>{let i=t[r].centre;if(i===null)return N;let a=e.id===n;return M`<div
          class="absolute top-0 left-0 ${a?`z-10`:``}"
          data-nation-name=${e.id}
          data-x=${i.x}
          data-y=${i.y}
          data-reach=${i.reach}
          ?data-picked=${a}
          hidden
        >
          <span
            class="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 text-[13px] leading-4 font-semibold whitespace-nowrap text-white [text-shadow:0_0_3px_black,0_1px_2px_black] ${a?`text-[15px]`:``}"
            >${e.flag===null?N:Pn(e.flag)}${e.name}</span
          >
        </div>`})}
    </div>
  `}function Gn(e,t){let n=e.nameLayer,r=e.camera;if(n===null||r===null)return;let i=t.clientWidth,a=t.clientHeight,o=`${r.x} ${r.y} ${r.zoom} ${i} ${a}`;if(o!==e.namesPlacedAt){e.namesPlacedAt=o;for(let e of n.children){if(e.hidden=2*Number(e.dataset.reach)*r.zoom<Un&&e.dataset.picked===void 0,e.hidden)continue;let t=(Number(e.dataset.x)+.5-r.x)*r.zoom+i/2,n=(Number(e.dataset.y)+.5-r.y)*r.zoom+a/2;e.style.transform=`translate(${t}px, ${n}px)`}}}function Kn(){let e=qe();ct(e,new ve().graphicsOverrides());let t=e.terrain,n={backgroundColor:z(t.backgroundColor)??void 0,oceanColor:z(t.oceanColor)??void 0,sandColor:z(t.sandColor)??void 0,plainsColor:z(t.plainsColor)??void 0,highlandColor:z(t.highlandColor)??void 0,mountainColor:z(t.mountainColor)??void 0},r=e=>{let t=new Uint8Array(4);return it(e,t,0,n),`rgb(${t[0]} ${t[1]} ${t[2]})`};return{water:r(0),impassable:r(159),land:Array.from({length:31},(e,t)=>r(me(t)))}}function qn(e){let t=e.land.length;return`linear-gradient(90deg, ${e.land.map((e,n)=>`${e} ${n/t*100}% ${(n+1)/t*100}%`).join(`, `)})`}var Jn=[`territory`,`borderStamp`,`name`,`structure`,`unit`,`bar`],Yn=.04;function Xn(e){return{...e,mapBin:e.mapBin?.slice(),map4xBin:e.map4xBin?.slice()}}function Zn(e){let t=e.session?.passes;if(t!=null)for(let n of Jn)t.live[n]=e.tab===`scenario`&&t.shown[n]}async function Qn(e,t,i){tr(e),e.status=`loading`,e.sessionDoc=t,e.doc=null,e.editor=null,e.width=t.width,e.height=t.height;let a={abort:new AbortController,worker:null,view:null,canvas:null,rafId:null,passes:null,game:null,structure:null};e.session=a;let{signal:o}=a.abort;if(await Promise.all([r(),e.updateComplete]),o.aborted)return;let s=new ve,c=Ve(),l=new n(c.config,!1),u=null,d=null,f=e.querySelector(`player-info-overlay`),p=await ze(t,async t=>{let n=await ke(Xn(t));if(o.aborted)throw new DOMException(`closed`,`AbortError`);let r=new mt(c,void 0,void 0,t);if(a.worker=r,await r.initialize(),o.aborted)throw r.cleanup(),new DOMException(`closed`,`AbortError`);let i=new ft(r,l,n,void 0,``,null,c.gameID,[]);return u=i,a.game=i,d=$n(e,a,n.gameMap,i,l,s),r.start(t=>{`errMsg`in t?console.error(`scenario editor: engine error:`,t.errMsg):(i.update(t),d?.update(i),f?.tick(),e.status===`ready`&&e.stroke===null&&e.select.turnDrag===null&&e.requestUpdate())}),e=>{r.editorCommand(e).catch(t=>{console.error(`scenario editor: command failed:`,e.type,t)})}},i).catch(e=>{if(o.aborted)return null;throw e});p===null||o.aborted||(e.editor=new Mn(t,p),e.settingsRemoved=null,e.terrainRemoved=null,e.doc=t,e.status=`ready`,f!==null&&u!==null&&(f.game=u,f.eventBus=e.hudBus,f.transform=er(e,a.canvas),f.init()))}function $n(e,t,n,r,a,o){let s=n.width(),c=n.height(),l=document.createElement(`canvas`);l.className=`absolute inset-0 w-full h-full`,e.querySelector(`#scenario-editor-canvas`).replaceChildren(l),t.canvas=l;let u=qe();ct(u,o.graphicsOverrides());let d=null,f;try{f=new i(l,{mapWidth:s,mapHeight:c,unitTypes:[...st],players:[],maxPlayers:1024},()=>{let e=new Uint8Array(s*c);for(let t=0;t<e.length;t++)e[t]=n.terrainByte(t);return e},new Float32Array(32768),a,u,e=>(d=e,0),()=>{d=null})}catch(e){throw e instanceof at&&ot(e.glStatus),e}t.view=f,t.structure=u.structure,t.passes={live:u.passEnabled,shown:{...u.passEnabled}},Zn(e);let p=new pt(f);f.onContextRestored=()=>p.restoreContext(r);let m=new ut(s,c,Yn);nr(m,l.clientWidth,l.clientHeight),e.terrainColors=Kn(),e.camera=m,e.gestures=new dt(m);let h=null,g=n=>{m.step(h===null?0:n-h),h=n,f.setCameraState(m.x,m.y,m.zoom*lt());let r=d;d=null,r?.(n),t.rafId=requestAnimationFrame(g),e.stroke?.confirmed&&e.stroke.brush.flush(),e.select.turnDrag!==null&&e.select.applyTurn(),zn(e,l),Bn(e,l),Vn(e,l),Gn(e,l)};return t.rafId=requestAnimationFrame(g),p}function er(e,t){return{screenToWorldCoordinates:(n,r)=>{let i=t.getBoundingClientRect(),a=e.camera.worldAt(n-i.left,r-i.top,i.width,i.height);return new Me(Math.floor(a.x),Math.floor(a.y))}}}function tr(e){let t=e.session;t!==null&&(e.session=null,t.abort.abort(),t.rafId!==null&&cancelAnimationFrame(t.rafId),t.view?.dispose(),t.canvas?.remove(),t.worker?.cleanup(),e.stroke=null,e.pendingClick=null,e.select.clearSelection(),e.camera=null,e.gestures=null,e.hudBus=new Ae)}function nr(e,t,n){let r=t>=640?320:0;e.fit(t-r,n),e.panBy(-r/2,0)}var rr=25e4;function ir(e,t=rr){let{width:n,height:r,terrain:i,owners:a}=e,o=e.nations.length,s=new Uint32Array(o+1),c=new Uint32Array(o+1);for(let e=0;e<a.length;e++){let t=a[e];s[t]++===0&&(c[t]=e)}let l=0;for(let e=0;e<i.length;e++){let t=i[e];t!==0&&t!==159&&l++}let u=Math.max(1,Math.ceil(Math.sqrt(n*r/t))),d=Math.max(1,Math.floor(n/u)),f=Math.max(1,Math.floor(r/u)),p=u>>1,m=(e,t)=>(t*u+p)*n+e*u+p,h=new Uint16Array(d*f),g=new Uint32Array(o+1),_=new Float64Array(o+1),v=new Float64Array(o+1);for(let e=0,t=0;e<f;e++)for(let n=0;n<d;n++,t++){let r=a[m(n,e)];h[t]=r,g[r]++,_[r]+=n,v[r]+=e}let y=new Uint16Array(d*f),b=(e,t)=>h[t]===h[e]?y[t]:0;for(let e=0,t=0;e<f;e++)for(let n=0;n<d;n++,t++){if(h[t]===0)continue;let r=e===0||n===0||n===d-1;y[t]=r?1:1+Math.min(b(t,t-1),b(t,t-d-1),b(t,t-d),b(t,t-d+1))}let x=new Int32Array(o+1).fill(-1),S=new Float64Array(o+1);for(let e=f-1,t=d*f-1;e>=0;e--)for(let n=d-1;n>=0;n--,t--){let r=h[t];if(r===0)continue;let i=e===f-1||n===0||n===d-1?1:1+Math.min(b(t,t+1),b(t,t+d+1),b(t,t+d),b(t,t+d-1));i<y[t]&&(y[t]=i);let a=n-_[r]/g[r],o=e-v[r]/g[r],s=a*a+o*o,c=y[t],l=x[r]===-1?0:y[x[r]];(c>l||c===l&&s<S[r])&&(x[r]=t,S[r]=s)}return e.nations.map((e,t)=>{let r=t+1,i=l===0?0:s[r]/l;if(s[r]===0)return{tiles:0,share:i,centre:null};let a=x[r],o=a===-1?c[r]:m(a%d,Math.floor(a/d));return{tiles:s[r],share:i,centre:{x:o%n,y:Math.floor(o/n),reach:a===-1?.5:y[a]*u}}})}function ar(e){return M`
    <p
      id="scenario-editor-hint"
      class="pointer-events-none absolute bottom-3 left-2 w-fit max-w-[calc(100%-1rem)] rounded-lg bg-hud-modal/90 px-4 py-2 text-[13px] leading-4.5 text-white/80 shadow-hud-panel md:left-[calc(50%-10rem)] md:max-w-[calc(100%-22rem)] md:-translate-x-1/2"
    >
      ${or(e)}
    </p>
  `}function or(e){switch(e.tool){case`terrain`:return A(e.fill?`scenario_editor.hint_fill_terrain`:`scenario_editor.hint_brush_terrain`);case`select`:return sr(e);case`spawn`:return A(e.placingNation()===null?`scenario_editor.hint_spawns`:`scenario_editor.spawn_set_hint`);case`territory`:{if(e.erase)return A(`scenario_editor.hint_erase`);let t=e.selectedNation();return t===null?A(e.doc.nations.length===0?`scenario_editor.hint_add_nation`:`scenario_editor.hint_pick_nation`):A(e.fill?`scenario_editor.hint_fill_nation`:`scenario_editor.hint_paint_nation`,{name:t.name})}case`units`:return qt(e,e.doc).length===0?A(`scenario_editor.units_all_disabled`):A(Jt(e,e.doc)===T.Warship?`scenario_editor.hint_warship`:`scenario_editor.hint_structure`)}}function sr(e){let{selection:t,selectShape:n,selectMove:r}=e.select;return A(t===null?n===`circle`?`scenario_editor.hint_select_circle`:`scenario_editor.hint_select`:r?`scenario_editor.hint_select_move`:`scenario_editor.hint_select_copy`)}function cr(e){let t=(e,t,n,r)=>M`
    <label class="flex items-start gap-3">
      <input
        type="checkbox"
        class="mt-1 accent-malibu-blue"
        .checked=${F(e)}
        @change=${e=>t(e.target.checked)}
      />
      <span>
        <span class="font-semibold">${A(n)}</span>
        <span class="block text-white/60">${A(r)}</span>
      </span>
    </label>
  `,n=e.doc,r=wn(e),i=e.typedDescription??n.meta.description,a=r.length===0?[]:mn({...n,meta:{...n.meta,description:i}},r,e.landless()),o=r.length===0||a.some(e=>e.blocks),s=A(`scenario_editor.description`);return M`
    <div
      class="absolute inset-0 z-10 flex items-center justify-center bg-black/60"
      @pointerdown=${t=>{e.pressedBeside=t.target===t.currentTarget}}
      @click=${t=>{t.target===t.currentTarget&&e.pressedBeside&&e.closePublishDialog()}}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="scenario-editor-publish-title"
        class="flex max-h-[calc(100%-2rem)] w-[26rem] max-w-[calc(100%-2rem)] flex-col gap-4 overflow-y-auto hud-modal p-6 text-sm"
      >
        <h2
          id="scenario-editor-publish-title"
          class="text-lg leading-6 font-semibold break-words"
        >
          ${A(`scenario_editor.publish_title`,{name:n.meta.name})}
        </h2>
        ${t(e.publishScenario,t=>e.publishScenario=t,`scenario_editor.publish_scenario`,`scenario_editor.publish_scenario_hint`)}
        ${t(e.publishMap,t=>e.publishMap=t,`scenario_editor.publish_map`,`scenario_editor.publish_map_hint`)}
        ${je()===null?N:M`<label class="flex items-center gap-3">
                <input
                  type="checkbox"
                  class="accent-malibu-blue"
                  .checked=${F(e.alsoWorkshop)}
                  @change=${t=>e.alsoWorkshop=t.target.checked}
                />
                ${A(`scenario_editor.publish_workshop`)}
              </label>`}
        <label class="flex flex-col gap-1.5">
          <span class="font-semibold">${s}</span>
          <textarea
            class="max-h-60 min-h-18 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white placeholder-white/50 focus:border-aquarius focus:outline-none"
            maxlength=${On}
            placeholder=${A(`scenario_editor.description_hint`)}
            ?disabled=${e.starting}
            data-description
            .value=${F(i)}
            @input=${t=>e.typedDescription=t.target.value}
            @change=${()=>e.keepDescription()}
          ></textarea>
        </label>
        ${a.length===0?N:M`<ul class="flex flex-col gap-2" data-publish-checks>
                ${a.map(t=>dr(e,t))}
              </ul>`}
        ${e.published?N:M`<p class="text-[13px] leading-4.5 text-white/60">
                ${A(`scenario_editor.publish_final`)}
              </p>`}
        <div class="flex justify-end gap-2">
          <button class=${Bt} @click=${()=>e.closePublishDialog()}>
            ${A(`common.cancel`)}
          </button>
          <button
            class=${Vt}
            ?disabled=${e.starting||o}
            @click=${()=>void Tn(e)}
          >
            ${A(`scenario_editor.publish`)}
          </button>
        </div>
      </div>
    </div>
  `}var lr={no_playable:`scenario_editor.check_no_playable`,map_name:`scenario_editor.map_name_invalid`,map_no_land:`scenario_editor.check_map_no_land`,no_spawn:`scenario_editor.check_no_spawn`,nations_differ:`scenario_editor.map_nations_mismatch`,no_land:`scenario_editor.check_no_land`,no_description:`scenario_editor.check_no_description`},ur=3;function dr(e,t){let n=`nations`in t?t.nations:[],r=t.type===`no_spawn`?e.doc.mapNations:e.doc.nations,i=n.slice(0,ur).map(e=>r.find(t=>t.id===e)?.name??``).join(`, `),a=fr(e,t);return M`<li
    class="flex items-center gap-3 rounded-lg px-3 py-2 ${t.blocks?`bg-red-500/15 text-red-200`:`bg-amber-400/10 text-amber-200`}"
    data-check=${t.type}
  >
    <of-icon class="shrink-0" name="warning" size="16"></of-icon>
    <span class="min-w-0 flex-1 text-[13px] leading-4.5">
      ${A(lr[t.type],{count:n.length,names:n.length>ur?`${i}…`:i})}
    </span>
    ${a===null?N:M`<button
            class="shrink-0 rounded-sm text-aquarius hover:underline focus-visible:outline-2 focus-visible:outline-aquarius"
            data-fix
            @click=${a}
          >
            ${A(`scenario_editor.check_fix`)}
          </button>`}
  </li>`}function fr(e,t){switch(t.type){case`no_description`:return null;case`map_name`:return e.published?null:()=>{e.closePublishDialog(),e.startRename()};case`no_playable`:case`no_land`:return()=>{e.closePublishDialog(),e.showTool(`scenario`,`territory`);let n=t.type===`no_land`?t.nations[0]:e.doc.nations[0]?.id;n!==void 0&&e.pickNation(n),e.showPickedNation()};case`no_spawn`:return()=>{e.closePublishDialog(),e.showTool(`terrain`,`spawn`),e.pickMapNation(t.nations[0]),e.placingSpawn=!0,e.showPickedNation()};case`nations_differ`:return()=>{e.closePublishDialog(),e.showTool(`terrain`,`spawn`)};case`map_no_land`:return()=>{e.closePublishDialog(),e.showTool(`terrain`,`terrain`)}}}var pr=({label:e,value:t,min:n,max:r,onInput:i,title:a,track:o})=>{let s=(t-n)/(r-n)*100;return M`
    <label class="block" title=${a??N}>
      <span class="flex justify-between gap-2">
        <span class="text-white/80">${e}</span>
        <span class="tabular-nums" aria-hidden="true">${t}</span>
      </span>
      <span class="relative mt-1 block h-5">
        ${o===void 0?M`<span
                class="absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/15"
                ><span
                  class="block h-full rounded-full bg-aquarius"
                  style="width: ${s}%"
                ></span
              ></span>`:M`<span
                class="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 rounded-sm"
                style="background: ${o}"
              ></span>`}
        <input
          type="range"
          min=${n}
          max=${r}
          class="hud-range absolute inset-0 h-full w-full cursor-pointer rounded-sm"
          .value=${F(String(t))}
          @input=${e=>i(Number(e.target.value))}
        />
      </span>
    </label>
  `};function mr(e){return e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().trim()}function hr(e,t){let n=mr(t);if(n===``)return[null,...e];let r=[],i=[];for(let t of e){let e=mr(t.name);e.startsWith(n)?r.push(t):(e.includes(n)||mr(t.code).includes(n))&&i.push(t)}return[...r,...i]}var Q=class extends De{constructor(...e){super(...e),this.value=null,this.flags=[],this.onPick=()=>{},this.label=``,this.open=!1,this.query=``,this.active=0,this.listId=`flag-list-${Math.random().toString(36).slice(2)}`,this.onOutside=e=>{e.composedPath().includes(this)||this.close()},this.stopOutside=null}createRenderRoot(){return this}disconnectedCallback(){super.disconnectedCallback(),this.stopOutside?.(),this.stopOutside=null}results(){return hr(this.flags,this.query)}async show(){this.open=!0,this.query=``;let e=this.results();this.active=Math.max(0,e.findIndex(e=>(e?.code??null)===this.value)),this.stopOutside?.(),document.addEventListener(`pointerdown`,this.onOutside,!0),this.stopOutside=()=>document.removeEventListener(`pointerdown`,this.onOutside,!0),await this.updateComplete,this.querySelector(`input`)?.focus(),this.scrollActive(`center`)}close(e=!1){this.open&&(this.open=!1,this.stopOutside?.(),this.stopOutside=null,e&&this.updateComplete.then(()=>this.querySelector(`button`)?.focus()))}pick(e){this.onPick(e?.code??null),this.close(!0)}scrollActive(e=`nearest`){this.querySelector(`#${this.listId}-${this.active}`)?.scrollIntoView?.({block:e})}onKeyDown(e){if(e.isComposing){e.key===`Escape`&&e.stopPropagation();return}let t=this.results(),n=n=>{e.preventDefault(),this.active=Math.min(Math.max(n,0),t.length-1),this.updateComplete.then(()=>this.scrollActive())};switch(e.key){case`ArrowDown`:return n(this.active+1);case`ArrowUp`:return n(this.active-1);case`PageDown`:return n(this.active+8);case`PageUp`:return n(this.active-8);case`Enter`:e.preventDefault(),t.length>0&&this.pick(t[this.active]);return;case`Escape`:e.preventDefault(),e.stopPropagation(),this.close(!0);return;case`Tab`:this.close()}}nameOf(e){return e===null?A(`scenario_editor.no_flag`):this.flags.find(t=>t.code===e)?.name??e}render(){return M`
      <button
        type="button"
        class="${G} flex w-full items-center gap-2 text-left hover:border-white/25"
        aria-label=${this.label}
        aria-haspopup="listbox"
        aria-expanded=${this.open}
        @click=${()=>this.open?this.close():this.show()}
      >
        ${Pn(this.value)}
        <span class="min-w-0 flex-1 truncate text-xs"
          >${this.nameOf(this.value)}</span
        >
        <svg
          class="h-4 w-4 shrink-0 text-white/60 transition-transform ${this.open?`rotate-180`:``}"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
      ${this.open?this.renderPanel():N}
    `}renderPanel(){let e=this.results();return M`<div
      class="mt-1 flex flex-col gap-1 rounded-lg border border-white/15 bg-black/60 p-1.5"
    >
      <input
        type="text"
        class="${G} w-full text-xs"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="true"
        aria-controls=${this.listId}
        aria-activedescendant=${e.length>0?`${this.listId}-${this.active}`:N}
        placeholder=${A(`scenario_editor.search_flags`)}
        autocomplete="off"
        spellcheck="false"
        .value=${this.query}
        @input=${e=>{this.query=e.target.value,this.active=0,this.updateComplete.then(()=>this.scrollActive())}}
        @keydown=${e=>this.onKeyDown(e)}
      />
      ${e.length===0?M`<p class="px-2 py-3 text-center text-xs text-white/60">
              ${A(`scenario_editor.no_flags_found`)}
            </p>`:M`<ul
              id=${this.listId}
              class="flex max-h-64 flex-col overflow-y-auto"
              role="listbox"
              aria-label=${this.label}
            >
              ${e.map((e,t)=>this.renderOption(e,t))}
            </ul>`}
    </div>`}renderOption(e,t){let n=(e?.code??null)===this.value,r=t===this.active;return M`<li
      id="${this.listId}-${t}"
      role="option"
      aria-selected=${n}
      class="flex h-8 shrink-0 cursor-pointer items-center gap-2.5 rounded-md px-2 text-xs ${r?`bg-white/15`:``} ${n?`text-aquarius`:`text-white`}"
      title=${e?.name??N}
      @pointerenter=${()=>this.active=t}
      @click=${()=>this.pick(e)}
    >
      ${e===null?M`<span
              class="h-3 w-4.5 shrink-0 rounded-xs border border-dashed border-white/30"
              aria-hidden="true"
            ></span>`:M`<img
              class="h-4 w-6 shrink-0 rounded-xs object-cover"
              src=${ht(e.code)??``}
              alt=""
              loading="lazy"
            />`}
      <span class="min-w-0 flex-1 truncate"
        >${e?.name??A(`scenario_editor.no_flag`)}</span
      >
      ${n?M`<span aria-hidden="true">✓</span>`:N}
    </li>`}};k([D({attribute:!1})],Q.prototype,`value`,void 0),k([D({attribute:!1})],Q.prototype,`flags`,void 0),k([D({attribute:!1})],Q.prototype,`onPick`,void 0),k([D()],Q.prototype,`label`,void 0),k([j()],Q.prototype,`open`,void 0),k([j()],Q.prototype,`query`,void 0),k([j()],Q.prototype,`active`,void 0),Q=k([_e(`flag-picker`)],Q);var gr=_t.filter(e=>e.code!==`xx`&&e.restricted!==!0);function _r(e,t){let n=e.flag===null||gr.some(t=>t.code===e.flag)?gr:[{code:e.flag,name:e.flag},...gr],r=A(`scenario_editor.flag`);return M`
    ${K(A(`scenario_editor.name`),M`<input
        class=${G}
        maxlength="64"
        .value=${F(e.name)}
        @change=${e=>t({name:e.target.value.trim()})}
      />`)}
    <div class="grid grid-cols-[6rem_1fr] items-start gap-2">
      <span class="flex h-8 items-center text-white/80">${r}</span>
      <flag-picker
        class="block min-w-0"
        .label=${r}
        .value=${e.flag}
        .flags=${n}
        .onPick=${e=>t({flag:e})}
      ></flag-picker>
    </div>
  `}function vr(e){let t=e.doc,n=e.selectedMapNation(),r=t.mapNations.filter(e=>e.spawn===null).length;return M`
    <div class="flex items-center justify-between gap-2">
      <h2 class="font-semibold">
        ${A(`scenario_editor.nations`,{count:t.mapNations.length,max:400})}
      </h2>
      <button
        class=${W}
        ?disabled=${t.mapNations.length>=400}
        @click=${()=>e.addMapNation()}
      >
        ${A(`scenario_editor.add_nation`)}
      </button>
    </div>
    ${r===0?N:J(A(`scenario_editor.spawns_missing`,{count:r}),`warning`)}
    ${e.spawnProblem?J(A(`scenario_editor.spawn_land`),`problem`):N}
    ${t.mapNations.length===0?J(A(`scenario_editor.map_nations_empty`)):M`<ul class="flex flex-col gap-0.5">
            ${gt(t.mapNations,e=>e.id,t=>Fn({name:t.name,flag:t.flag,picked:t===n,aside:t.spawn===null?In(A(`scenario_editor.no_spawn`)):N,onPick:()=>e.pickMapNation(t.id),fields:()=>yr(e,t)}))}
          </ul>`}
  `}function yr(e,t){let n=e.doc;return M`
    ${_r(t,n=>e.setMapNation(t,n))}
    <div class="flex items-center justify-between gap-2">
      <span class="text-white/80">
        ${t.spawn===null?A(`scenario_editor.spawn_none`):A(`scenario_editor.spawn_at`,{x:t.spawn%n.width,y:Math.floor(t.spawn/n.width)})}
      </span>
      <button
        class="${W} shrink-0"
        aria-pressed=${e.placingSpawn}
        @click=${()=>{e.placingSpawn=!e.placingSpawn,e.spawnProblem=!1}}
      >
        ${A(`scenario_editor.spawn_set`)}
      </button>
    </div>
    <button
      class=${zt}
      @click=${()=>e.applyEdit({type:`remove_map_nation`,id:t.id})}
    >
      ${A(`scenario_editor.remove_nation`)}
    </button>
  `}function br(e){let t=e.doc;return M`
    <div
      class="-mx-4 -mb-4 flex shrink-0 flex-col gap-2 border-t border-white/10 px-4 py-3"
    >
      <div class="flex items-center justify-between gap-2">
        <div>
          ${A(`scenario_editor.map_size`)}
          <span class="block text-xs text-white/60">
            ${A(`scenario_editor.stock_size`,{width:t.width,height:t.height})}
          </span>
        </div>
        <button
          class=${W}
          aria-expanded=${e.settingsOpen}
          data-change-size
          @click=${()=>e.toggleSettings()}
        >
          ${A(e.settingsOpen?`common.cancel`:`scenario_editor.change_size`)}
        </button>
      </div>
      ${e.settingsOpen?xr(e,t):N}
    </div>
  `}function xr(e,t){let n=he(e.width,e.height),r=(e,t)=>M`<input
      type="number"
      step="4"
      class=${G}
      .value=${String(e)}
      @input=${e=>t(Number(e.target.value))}
    />`;return M`
    ${K(A(`scenario_editor.width`),r(e.width,t=>e.width=t))}
    ${K(A(`scenario_editor.height`),r(e.height,t=>e.height=t))}
    ${n?N:J(A(`scenario_editor.size_rule`,{max:de.toLocaleString()}),`problem`)}
    <button
      class=${W}
      ?disabled=${!n||e.width===t.width&&e.height===t.height}
      @click=${()=>void e.resize()}
    >
      ${A(`scenario_editor.resize`)}
    </button>
  `}function Sr(e){let t=e.doc,n=e.selectedNation(),r=e.nationLand();return M`
    <div
      class="flex items-center justify-between gap-2 border-t border-white/10 pt-3"
    >
      <h2 class="font-semibold">
        ${A(`scenario_editor.nations`,{count:t.nations.length,max:400})}
      </h2>
      <button
        class=${W}
        ?disabled=${t.nations.length>=400}
        @click=${()=>e.addNation()}
      >
        ${A(`scenario_editor.add_nation`)}
      </button>
    </div>
    ${t.nations.length===0?J(A(`scenario_editor.map_nations_empty`)):M`<ul class="flex flex-col gap-0.5">
            ${gt(t.nations,e=>e.id,(t,i)=>Fn({name:t.name,flag:t.flag,color:Cr(e,t.id),picked:t===n,aside:r[i].tiles===0?In(A(`scenario_editor.no_land`)):M`${wr(r[i].share)}`,onPick:()=>e.pickNation(t.id),fields:()=>Tr(e,t)}))}
          </ul>`}
  `}function Cr(e,t){return(e.session?.game?.players().find(e=>e.id()===t))?.territoryColor().toRgbString()??null}function wr(e){let t=e=>e.toLocaleString(Ne(),{style:`percent`,minimumFractionDigits:1,maximumFractionDigits:1});return e<.001?`<${t(.001)}`:t(e)}function Tr(e,t){return M`
    ${_r(t,n=>e.setNation(t,n))}
    ${Er(e,t)} ${Dr(e,t)}
    <button
      class=${zt}
      @click=${()=>e.applyEdit({type:`remove_nation`,id:t.id})}
    >
      ${A(`scenario_editor.remove_nation`)}
    </button>
  `}function Er(e,t){let n=u(e.doc.config),r=A(`scenario_editor.team`),i=(e,t)=>M`<input
      type="number"
      min="0"
      step="1"
      class=${G}
      .value=${F(String(e))}
      @change=${e=>t(e.target.valueAsNumber)}
    />`;return M`
    ${n.length===0?N:K(r,I({ariaLabel:r,value:t.team??``,options:n.map(e=>({value:e,label:be(e)})),onChange:n=>e.setNation(t,{team:n})}))}
    ${K(A(`scenario_editor.troops`),i(t.troops,n=>e.setNation(t,{troops:n})))}
    ${K(A(`scenario_editor.gold`),i(t.gold,n=>e.setNation(t,{gold:n})))}
    ${q(A(`scenario_editor.playable`),t.playable,n=>e.setNation(t,{playable:n}),A(`scenario_editor.playable_hint`))}
  `}function Dr(e,t){let n=e.doc,r=n.nations.filter(e=>e.id!==t.id&&(t.team===null||e.team!==t.team));return r.length===0||!ce(n.config)?N:M`
    <div
      class="flex flex-col gap-1"
      title=${A(`scenario_editor.allies_hint`)}
    >
      ${A(`scenario_editor.allies`)}
      <ul class="flex max-h-40 flex-col gap-1 overflow-y-auto">
        ${r.map(r=>{let i=S(n,t.id,r.id)!==-1;return M`<li>
            ${q(r.name,i,()=>e.applyEdit({type:i?`remove_alliance`:`add_alliance`,nations:[t.id,r.id]}))}
          </li>`})}
      </ul>
    </div>
  `}function Or(e){return M`
    <!-- Inert while a test play starts, whose export reads the document:
         applyEdit ignores edits then, and an input mustn't show one. -->
    <div
      id="scenario-editor-panel"
      class="absolute top-14 right-0 flex max-h-[calc(100dvh-3.5rem)] w-80 max-w-full max-sm:max-h-[50dvh] flex-col gap-3 overflow-y-auto rounded-bl-xl bg-hud-modal p-4 pt-3 text-sm shadow-hud-panel ${e.starting?`opacity-50`:``}"
      ?inert=${e.starting}
    >
      <div class="flex gap-2">${H[e.tab].map(t=>{let n=A(Lt[t]),r=Rt[t].toUpperCase();return M`<button
      class="relative flex h-14 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg bg-white/5 px-1 text-[13px] leading-4 text-white/80 transition-colors after:absolute after:end-1.5 after:top-1 after:text-[10px] after:leading-3 after:opacity-60 after:content-[attr(data-key)_/_''] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius aria-pressed:bg-malibu-blue aria-pressed:text-white"
      aria-pressed=${t===e.tool}
      data-key=${r}
      title=${A(`scenario_editor.tool_key`,{tool:n,key:r})}
      @click=${()=>e.pickTool(t)}
    >
      ${Be[t]}<span class="max-w-full truncate">${n}</span>
    </button>`})}</div>
      ${kr(e)}
      ${e.toolOptionsOpen?M`${Ar(e)}
            ${e.tab===`terrain`?br(e):N}`:N}
    </div>
  `}function kr(e){let t=e.terrainRemoved;if(t===null)return N;let n=[`structures`,`warships`,`spawns`].filter(e=>t[e]>0).map(e=>A(`scenario_editor.removed_${e}`,{count:t[e]}));return J(A(`scenario_editor.terrain_removed`,{removed:new Intl.ListFormat(Ne()).format(n)}),`warning`)}function Ar(e){switch(e.tool){case`terrain`:return M`${jr(e)} ${Pr(e)}
      ${e.terrainKind===`land`?Fr(e):N}
      ${e.fill?N:Nr(e)}`;case`select`:return Ir(e);case`spawn`:return vr(e);case`territory`:return M`${Mr(e)}
      ${Y(e)?N:Nr(e)} ${Sr(e)}`;case`units`:return Yt(e)}}function jr(e){return M`${P({ariaLabel:A(`scenario_editor.paint_mode`),value:e.fill,onChange:t=>e.fill=t,options:[{value:!1,label:A(`scenario_editor.paint_brush`)},{value:!0,label:A(`scenario_editor.paint_fill`)}]})}
  ${e.fill?J(A(`scenario_editor.fill_hint_terrain`)):N}`}function Mr(e){return M`${P({ariaLabel:A(`scenario_editor.paint_mode`),value:e.erase?`erase`:e.fill?`fill`:`brush`,onChange:t=>{e.erase=t===`erase`,e.erase||(e.fill=t===`fill`)},options:[{value:`brush`,label:A(`scenario_editor.paint_brush`)},{value:`fill`,label:A(`scenario_editor.paint_fill`)},{value:`erase`,label:A(`scenario_editor.paint_erase`)}]})}
  ${Y(e)?J(A(`scenario_editor.fill_hint_nation`)):N}`}function Nr(e){return pr({label:A(`scenario_editor.brush_size_label`),title:A(`scenario_editor.brush_size_keys`),value:e.brushRadius,min:0,max:50,onInput:t=>e.setBrushRadius(t)})}function Pr(e){let t=e.terrainColors,[n,r,i]=[0,10,20].map(e=>t.land[e]),a=(t,n,r)=>M`<button
      class="min-w-0 flex-1 rounded-lg bg-white/5 p-1 pb-2 text-[13px] leading-4 text-white/80 ring-malibu-blue transition-colors ring-inset hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-aquarius aria-pressed:bg-malibu-blue/25 aria-pressed:text-white aria-pressed:ring-2"
      aria-pressed=${t===e.terrainKind}
      @click=${()=>e.terrainKind=t}
    >
      <span
        class="mb-1.5 block h-8 rounded-sm"
        style="background: ${r}"
        aria-hidden="true"
      ></span>
      ${A(n)}
    </button>`;return M`<div class="flex gap-2">
    ${a(`water`,`scenario_editor.water`,t.water)}
    ${a(`land`,`scenario_editor.land`,`linear-gradient(100deg, ${n} 38%, ${r} 38% 70%, ${i} 70%)`)}
    ${a(`impassable`,`scenario_editor.impassable`,t.impassable)}
  </div>`}function Fr(e){let t=(t,n,r)=>M`<span
      class="min-w-0 truncate ${e.elevation>=t&&e.elevation<n?`text-white`:``}"
      >${A(r)}</span
    >`;return M`<div>
    ${pr({label:A(`scenario_editor.elevation_label`),value:e.elevation,min:0,max:30,track:qn(e.terrainColors),onInput:t=>e.elevation=t})}
    <div class="mt-1 grid grid-cols-3 text-xs text-white/60">
      ${t(0,10,`scenario_editor.plains`)}
      ${t(10,20,`scenario_editor.highland`)}
      ${t(20,31,`scenario_editor.mountain`)}
    </div>
  </div>`}function Ir(e){let{select:t}=e,n=A(`scenario_editor.select_shape`),r=A(`scenario_editor.select_drag`);return M`
    <div class="flex flex-col gap-1.5">
      <span class="text-white/80">${n}</span>
      ${P({ariaLabel:n,value:t.selectShape,onChange:e=>e===`circle`?t.pickCircle():t.selectShape=e,options:[{value:`rectangle`,label:A(`scenario_editor.select_rectangle`)},{value:`oval`,label:A(`scenario_editor.select_oval`)},{value:`circle`,label:A(`scenario_editor.select_circle`)}]})}
    </div>
    <div class="flex flex-col gap-1.5">
      <span class="text-white/80">${r}</span>
      ${P({ariaLabel:r,value:t.selectMove,onChange:e=>t.selectMove=e,options:[{value:!0,label:A(`scenario_editor.select_move`)},{value:!1,label:A(`scenario_editor.select_copy`)}]})}
    </div>
    ${J(A(t.selectMove?`scenario_editor.select_note_move`:`scenario_editor.select_note_copy`))}
    ${t.selectShape===`circle`?J(A(`scenario_editor.select_note_turn`)):N}
  `}function Lr(e){let t=e.doc.nations.filter(e=>e.playable),n=new Set(e.landless());return M`
    <div class="${Ht} w-64">
      ${t.length===0?M`<p>${A(`scenario_editor.play_no_playable`)}</p>`:M`
              <h2 class="font-semibold">
                ${A(`scenario_editor.play_as`)}
              </h2>
              <ul class="flex flex-col gap-1">
                ${t.map(t=>M`<li class="flex flex-col gap-1">
                      <button
                        class="${W} w-full truncate text-left"
                        @click=${()=>xn(e,t.id)}
                      >
                        ${t.name}
                      </button>
                      ${n.has(t.id)?J(A(`scenario_editor.play_no_land`,{name:t.name}),`warning`):N}
                    </li>`)}
              </ul>
            `}
      <button class=${W} @click=${()=>e.playMenu=!1}>
        ${A(`common.cancel`)}
      </button>
    </div>
  `}var Rr=[[T.City,`unit_type.city`],[T.DefensePost,`unit_type.defense_post`],[T.Port,`unit_type.port`],[T.Warship,`unit_type.warship`],[T.TransportShip,`unit_type.boat`],[T.MissileSilo,`unit_type.missile_silo`],[T.SAMLauncher,`unit_type.sam_launcher`],[T.AtomBomb,`unit_type.atom_bomb`],[T.HydrogenBomb,`unit_type.hydrogen_bomb`],[T.MIRV,`unit_type.mirv`],[T.Factory,`unit_type.factory`]],zr=5;function Br(e){let t=e.doc.config,n=(n,r)=>q(A(r),t[n],t=>e.setSetting(n,t)),r=t.overtime?.enabled===!0,i=A(`difficulty.difficulty`),o=A(`scenario_editor.teams`),s=A(`common.close`);return M`
    <!-- Inert while a test play starts, as the tools panel is. -->
    <div
      class="${Ht} w-80 max-w-[calc(100%-1rem)] ${e.starting?`opacity-50`:``}"
      ?inert=${e.starting}
    >
      <div class="flex items-center justify-between">
        <h2 class="font-semibold">
          ${A(`scenario_editor.settings`)}
        </h2>
        <button
          class=${a}
          aria-label=${s}
          title=${s}
          @click=${()=>e.toggleSettings()}
        >
          <of-icon name="close" size="16"></of-icon>
        </button>
      </div>
      ${e.settingsRemoved===null?N:J(A(`scenario_editor.settings_removed`,e.settingsRemoved),`warning`)}
      ${K(i,I({ariaLabel:i,value:t.difficulty,options:Object.values(Oe).map(e=>({value:e,label:A(`difficulty.${e.toLowerCase()}`)})),onChange:t=>e.setSetting(`difficulty`,t)}))}
      <div title=${A(`scenario_editor.teams_hint`)}>
        ${K(o,I({ariaLabel:o,value:String(t.playerTeams??0),options:[{value:`0`,label:A(`game_mode.ffa`)},...ge.slice(1).map((e,t)=>({value:String(t+2),label:A(`mode_selector.teams_count`,{teamCount:t+2})}))],onChange:t=>e.setSetting(`playerTeams`,t===`0`?void 0:Number(t))}))}
      </div>
      ${n(`instantBuild`,`game_settings.instant_build`)}
      ${n(`infiniteGold`,`game_settings.infinite_gold`)}
      ${n(`infiniteTroops`,`game_settings.infinite_troops`)}
      ${n(`donateGold`,`host_modal.donate_gold`)}
      ${n(`donateTroops`,`host_modal.donate_troops`)}
      ${q(A(`game_settings.water_nukes`),t.waterNukes===!0,t=>e.setSetting(`waterNukes`,t||void 0))}
      ${Vr(e,t)}
      ${Ur(`game_settings.max_timer`,t.maxTimerValue??void 0,{min:1,max:120,step:`1`,start:30},t=>e.setSetting(`maxTimerValue`,t))}
      ${Ur(`game_settings.gold_multiplier`,t.goldMultiplier??void 0,{min:.1,max:1e3,step:`any`,start:2},t=>e.setSetting(`goldMultiplier`,t))}
      ${Ur(`game_settings.custom_alliances`,t.customAllianceDuration??void 0,{min:0,max:15,step:`1`,start:zr},t=>e.setSetting(`customAllianceDuration`,t))}
      ${t.customAllianceDuration===0?J(A(`public_game_modifier.disable_alliances`)):N}
      ${Ur(`game_settings.overtime`,r?t.overtime?.startMinutes:void 0,{min:1,max:120,step:`1`,start:30},t=>e.setSetting(`overtime`,t===void 0?void 0:{enabled:!0,startMinutes:t}),r)}
      ${Hr(e,t)}
    </div>
  `}function Vr(e,t){let n=t.doomsdayClock?.enabled===!0,r=A(`game_settings.doomsday_clock`);return M`
    ${q(r,n,t=>e.setSetting(`doomsdayClock`,t?{enabled:!0,speed:`normal`}:void 0))}
    ${n?I({ariaLabel:r,value:t.doomsdayClock?.speed??`normal`,options:xe.map(e=>({value:e,label:A(`doomsday_clock_speed.${e}`)})),onChange:t=>e.setSetting(`doomsdayClock`,{enabled:!0,speed:t})}):N}
  `}function Hr(e,t){let n=t.disabledUnits??[];return M`
    <div class="flex flex-col gap-2 border-t border-white/10 pt-3">
      <h3 class="font-semibold">
        ${A(`game_settings.disable_units`)}
      </h3>
      ${Rr.map(([t,r])=>q(A(r),n.includes(t),r=>{let i=n.filter(e=>e!==t);r&&i.push(t),e.setSetting(`disabledUnits`,i.length>0?i:void 0)}))}
    </div>
  `}function Ur(e,t,n,r,i=t!==void 0){let a=A(e);return M`
    ${q(a,i,e=>r(e?n.start:void 0))}
    ${i?M`<input
            type="number"
            min=${n.min}
            max=${n.max}
            step=${n.step}
            class="${G} w-24 shrink-0 self-end"
            aria-label=${a}
            .value=${F(String(t??n.start))}
            @change=${e=>r(e.target.valueAsNumber)}
          />`:N}
  `}function Wr(e,t){let n=e.renaming;if(n===null)return M`<span class="flex items-center gap-1">
      <span class="max-w-60 truncate font-semibold">${t}</span>
      ${e.published?N:M`<button
              class="rounded p-1 text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-50"
              title=${A(`scenario_editor.rename`)}
              aria-label=${A(`scenario_editor.rename`)}
              data-rename
              ?disabled=${e.status!==`ready`||e.starting}
              @click=${()=>void e.startRename()}
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M13.6 2.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L7.3 16.5l-4.3 1 1-4.3L13.6 2.6Z"
                />
              </svg>
            </button>`}
    </span>`;let r=Re(n.trim());return M`<span class="flex flex-col">
    <input
      type="text"
      class="h-8 rounded-lg border bg-black/40 px-2 font-semibold text-white ${r?`border-white/20`:`border-red-500`}"
      maxlength="29"
      aria-label=${A(`scenario_editor.name`)}
      aria-invalid=${!r}
      aria-describedby=${r?N:`scenario-editor-name-invalid`}
      data-rename-input
      .value=${n}
      @input=${t=>e.renaming=t.target.value}
      @keydown=${t=>{t.key===`Enter`?e.finishRename(`enter`):t.key===`Escape`&&e.finishRename(`cancel`)}}
      @blur=${()=>e.finishRename(`blur`)}
    />
    ${r?N:M`<span
            id="scenario-editor-name-invalid"
            class="fixed top-14 left-3 z-10 mt-2 max-w-72 rounded-lg bg-hud-modal px-3 py-2 text-red-400 shadow-hud-panel"
            data-name-invalid
          >
            ${A(`scenario_editor.name_invalid`)}
          </span>`}
  </span>`}function Gr(e){let t=e.doc,n=(t,n,r)=>M`<button
      class="h-9 rounded-lg px-3 text-white/70 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquarius aria-selected:bg-white/10 aria-selected:text-white lg:px-4"
      role="tab"
      aria-selected=${e.tab===t}
      title=${A(r)}
      data-tab=${t}
      @click=${()=>e.setTab(t)}
    >
      ${A(n)}
    </button>`;return M`
    <div
      class="absolute top-0 right-0 left-0 flex h-14 items-center gap-2 bg-hud-modal px-3 text-sm shadow-hud-panel max-md:overflow-x-auto lg:px-4"
    >
      <div class="flex min-w-0 flex-col max-md:shrink-0 lg:min-w-56">
        ${Wr(e,t.meta.name)} ${qr(e)}
      </div>
      <div class="flex shrink-0 gap-1" role="tablist">
        ${n(`terrain`,`scenario_editor.tab_terrain`,`scenario_editor.tab_terrain_hint`)}
        ${n(`scenario`,`scenario_editor.tab_scenario`,`scenario_editor.tab_scenario_hint`)}
      </div>
      <div class="ms-auto flex shrink-0">
        ${Kr(e,!1)} ${Kr(e,!0)}
      </div>
      ${e.tab===`scenario`?M`<button
              class=${Bt}
              aria-expanded=${e.settingsOpen}
              @click=${()=>e.toggleSettings()}
            >
              ${A(`scenario_editor.settings`)}
            </button>`:N}
      <button
        class=${Bt}
        aria-expanded=${e.playMenu}
        ?disabled=${e.starting}
        @click=${()=>e.onPlay()}
      >
        ${A(e.starting&&!e.publishing?`scenario_editor.starting`:`scenario_editor.test_play`)}
      </button>
      <button
        class=${Vt}
        aria-haspopup="dialog"
        ?disabled=${e.starting}
        @click=${()=>e.openPublishDialog()}
      >
        ${A(e.publishing?`scenario_editor.publishing`:`scenario_editor.publish`)}
      </button>
      <a
        class="rounded-lg px-2 py-2 text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-aquarius lg:px-3"
        href=${Se()}
      >
        ${A(`scenario_editor.exit`)}
      </a>
    </div>
    ${e.playMenu?Lr(e):N}
    ${e.settingsOpen&&e.tab===`scenario`?Br(e):N}
  `}function Kr(e,t){let n=e.editor,r=A(t?`scenario_editor.redo`:`scenario_editor.undo`);return M`<button
    class="grid size-9 place-items-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-aquarius disabled:opacity-35 disabled:hover:bg-transparent"
    title=${A(`scenario_editor.tool_key`,{tool:r,key:t?`Ctrl+Shift+Z`:`Ctrl+Z`})}
    ?disabled=${e.starting||(t?!n.canRedo():!n.canUndo())}
    @click=${()=>e.undoOrRedo(t)}
  >
    ${t?Ue:He}<span class="sr-only">${r}</span>
  </button>`}function qr(e){let t=e.saver;if(t!==null&&t.error!==null){let e=A(`scenario_editor.save_failed`,{error:L(t.error)});return M`<span class="flex max-w-96 items-center gap-2 text-xs">
      <span class="min-w-0 truncate text-red-400" title=${e}>${e}</span>
      <button
        class="shrink-0 rounded-sm text-aquarius hover:underline focus-visible:outline-2 focus-visible:outline-aquarius"
        @click=${()=>void t.flush()}
      >
        ${A(`scenario_editor.retry`)}
      </button>
    </span>`}return M`<span class="flex gap-2 text-xs whitespace-nowrap text-white/60">
    ${t===null?N:M`<span
            >${A(t.pending()?`scenario_editor.saving`:`scenario_editor.saved`)}</span
          >`}
    ${e.publishedVersion===null?N:M`<span class="text-green-400"
            >${A(e.publishedToWorkshop?`scenario_editor.published_workshop`:`scenario_editor.published`,{version:e.publishedVersion})}</span
          >`}
  </span>`}var Jr=16,Yr=14,Xr=class{constructor(e){this.ed=e,this.selection=null,this.selectDrag=null,this.turn=null,this.turnDrag=null,this.shape=`rectangle`,this.move=!1}get selectShape(){return this.shape}set selectShape(e){this.shape=e,this.ed.requestUpdate()}get selectMove(){return this.move}set selectMove(e){this.move=e,this.ed.requestUpdate()}startSelectDrag(e,t,n,r){let i=Z(this.ed,t,n,r);if(this.ed.editor===null||this.ed.status!==`ready`||i===null)return!1;let a=this.selection;return this.selectDrag={pointerId:e,move:a!==null&&V(a,this.selectShape,i.x,i.y),x:t,y:n,startX:t,startY:n,from:i,to:i,confirmed:!1},!0}dragSelection(e,t,n){let r=this.selectDrag,i=Z(this.ed,e,t,n);r!==null&&i!==null&&(r.x=e,r.y=t,r.to=i,Math.hypot(e-r.startX,t-r.startY)>8&&(r.confirmed=!0))}endSelectDrag(){let e=this.selectDrag,t=this.ed.doc;if(this.selectDrag=null,e===null||t===null)return;let{from:n,to:r}=e;e.confirmed?e.move?this.selection!==null&&this.copySelected(r.x-n.x,r.y-n.y):this.selection=this.drawnBox(n,r,t):this.clearSelection(),this.ed.requestUpdate()}copySelected(e,t){let n=this.ed.editor,r=this.selection;if(n===null||r===null||this.ed.status!==`ready`||this.ed.starting)return;X(this.ed),this.ed.beginEdit(),xt(n,r,e,t,{shape:this.selectShape,move:this.selectMove})&&this.ed.saveDraft(),this.ed.noteTerrainRemoved();let i={...r,x:r.x+e,y:r.y+t};this.selection=B(i,n.doc.width,n.doc.height)===null?null:i}drawnBox(e,t,n){if(this.selectShape!==`circle`)return vt(e.x,e.y,t.x,t.y,n.width,n.height);let r=Math.round(Math.hypot(t.x-e.x,t.y-e.y)),i=yt(e.x,e.y,r);return B(i,n.width,n.height)===null?null:i}pickCircle(){this.selectShape!==`circle`&&this.clearSelection(),this.selectShape=`circle`}clearSelection(){this.endTurn(),this.selection=null,this.selectDrag=null,this.turn=null,this.ed.requestUpdate()}turnAngle(){let e=this.turn;return e!==null&&e.box===this.selection&&(this.turnDrag!==null||e.revision===this.ed.editor?.revision)?e.angle:0}turnHandle(e,t){let n=this.selection,r=this.ed.camera;if(n===null||r===null||this.ed.tool!==`select`||this.selectShape!==`circle`)return null;let i=(n.x+n.width/2-r.x)*r.zoom+e/2,a=(n.y+n.height/2-r.y)*r.zoom+t/2,o=n.width/2*r.zoom+Jr,s=this.turnAngle()*Math.PI/180;return{x:i+o*Math.sin(s),y:a-o*Math.cos(s),cx:i,cy:a}}onHandle(e,t,n){let r=this.turnHandle(n.width,n.height);return r!==null&&Math.hypot(e-r.x,t-r.y)<=Yr}startTurn(e,t,n,r){let i=this.ed.editor,a=this.selection,o=this.turnHandle(r.width,r.height);if(i===null||a===null||o===null||this.ed.status!==`ready`||this.ed.starting||!this.onHandle(t,n,r))return!1;let s=this.turnAngle();return s===0&&(this.turn={box:a,base:St(i,a),angle:0,applied:0,revision:i.revision}),this.ed.beginEdit(),this.turnDrag={pointerId:e,x:t,y:n,from:Zr(t-o.cx,n-o.cy),angle:s},!0}dragTurn(e,t,n){let r=this.turnDrag,i=this.turn,a=this.turnHandle(n.width,n.height);if(r===null||i===null||a===null)return;r.x=e,r.y=t;let o=Zr(e-a.cx,t-a.cy);i.angle=Tt(r.angle+o-r.from)}applyTurn(){let e=this.ed.editor,t=this.turn;e!==null&&t!==null&&t.applied!==t.angle&&(e.revertOpen(),Ct(e,t.box,t.base,t.angle),t.applied=t.angle)}endTurn(){let e=this.turnDrag,t=this.ed.editor,n=this.turn;if(this.turnDrag=null,e===null||t===null||n===null)return;this.applyTurn(),t.commit();let r=t.revision!==n.revision;n.revision=t.revision,r&&this.ed.saveDraft(),this.ed.noteTerrainRemoved(),this.ed.requestUpdate()}};function Zr(e,t){return Math.atan2(e,-t)*180/Math.PI}var Qr=e=>({structures:e.structures.length,warships:e.warships.length,spawns:e.mapNations.filter(e=>e.spawn!==null).length}),$=class extends De{constructor(...e){super(...e),this.draftId=null,this.status=`loading`,this.error=``,this.width=R,this.height=R,this.doc=null,this.tab=`terrain`,this.tool=`terrain`,this.toolOptionsOpen=!0,this.terrainKind=`land`,this.elevation=0,this.brushRadius=2,this.fill=!1,this.erase=!1,this.unitType=T.City,this.structureLevel=1,this.unitProblem=null,this.spawnProblem=!1,this.mapNationId=null,this.placingSpawn=!1,this.nationId=null,this.playMenu=!1,this.settingsOpen=!1,this.settingsRemoved=null,this.terrainRemoved=null,this.held=null,this.starting=!1,this.publishing=!1,this.publishedVersion=null,this.published=!1,this.keptName=null,this.alsoWorkshop=!0,this.publishScenario=!0,this.publishMap=!1,this.publishDialog=!1,this.typedDescription=null,this.pressedBeside=!1,this.publishedToWorkshop=!1,this.renaming=null,this.select=new Xr(this),this.terrainColors=Kn(),this.editor=null,this.sessionDoc=null,this.saver=null,this.session=null,this.camera=null,this.gestures=null,this.stroke=null,this.pendingClick=null,this.hover=null,this.spawnList=null,this.spawnsPlacedAt=null,this.namesPlacedAt=null,this.landList=null,this.hudBus=new Ae,this.abort=new AbortController}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,e=>this.onKey(e),{signal:this.abort.signal}),window.addEventListener(`beforeunload`,e=>{this.saver?.pending()&&e.preventDefault()},{signal:this.abort.signal}),this.draftId!==null&&this.openDraft(this.draftId)}disconnectedCallback(){super.disconnectedCallback(),this.abort.abort(),this.saver?.flush(),tr(this)}updated(){this.spawnsPlacedAt=null,this.namesPlacedAt=null}async openDraft(e){this.status=`loading`;try{let t=Je(e);if(t!==null){this.setDraft(e);let n=Qn(this,t.doc,t.files);this.saveDraft(),await n;return}let n=await Xe(e);if(this.abort.signal.aborted)return;if(typeof n==`string`){this.fail(L(n));return}let r=n??await this.blankDraft(e);if(this.abort.signal.aborted)return;if(typeof r==`string`){this.fail(L(r));return}this.setDraft(e),this.lookUpPublished(e);let i=Qn(this,r);n===null&&this.saveDraft(),await i}catch(e){console.error(`scenario editor: opening the draft failed:`,e),this.fail(A(`scenario_editor.open_failed`))}}async blankDraft(e){let t=await et();if(typeof t==`string`)return t;let n=t.find(t=>t.id===e);if(n===void 0)return`not_found`;let r=_(n.name,R,R);return{...r,meta:{...r.meta,description:n.description}}}async lookUpPublished(e){let t=await et();if(typeof t==`string`||this.draftId!==e)return;let n=t.find(t=>t.id===e);n!==void 0&&n.latestVersion!==null&&this.keepName(n.name)}keepName(e){this.published=!0,this.keptName=e,this.draftId!==null&&Ge(this.draftId);let t=this.editor?.doc??this.sessionDoc;if(t===null)return;let n=t.meta.name!==e;this.editor===null?t.meta.name=e:this.editor.keepName(e),n&&this.saveDraft(),this.requestUpdate()}setDraft(e){this.draftId=e,this.saver=new $e(e,()=>this.editor?.doc??this.sessionDoc,()=>{let t=this.editor?.doc??this.sessionDoc;this.saver?.error===`published`&&t?.meta.name!==this.keptName&&(this.published=!0,this.lookUpPublished(e)),this.requestUpdate()},(e,t)=>this.published?tt(e,t):Ke(e,t)),history.replaceState(history.state,``,window.location.pathname+window.location.search+we(e))}fail(e){tr(this),this.error=e,this.status=`error`}async resize(){let e=this.doc,t=this.draftId;if(!(e===null||t===null||this.starting)&&he(this.width,this.height)&&(this.width!==e.width||this.height!==e.height)){X(this),this.select.endTurn(),this.status=`loading`;try{let t=d(e,this.width,this.height),n=Qn(this,t);this.saveDraft(),await n}catch(e){console.error(`scenario editor: resizing failed:`,e),this.fail(A(`scenario_editor.open_failed`))}}}undoOrRedo(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||this.stroke===null&&this.select.turnDrag===null&&((e?!t.canRedo():!t.canUndo())||(e?t.redo():t.undo(),this.select.clearSelection(),this.settingsRemoved=null,this.terrainRemoved=null,this.saveDraft(),this.requestUpdate()))}beginEdit(){this.settingsRemoved=null,this.terrainRemoved=null,this.held=this.doc===null?null:Qr(this.doc)}noteTerrainRemoved(){let e=this.held;if(e===null||this.doc===null)return;this.held=null;let t=Qr(this.doc),n={structures:e.structures-t.structures,warships:e.warships-t.warships,spawns:e.spawns-t.spawns};Object.values(n).some(e=>e>0)&&(this.terrainRemoved=n)}saveDraft(){this.saver?.changed()}selectedNation(){return this.doc?.nations.find(e=>e.id===this.nationId)??null}pickNation(e){this.nationId=e,this.erase=!1,this.unitProblem=null}async showPickedNation(){await this.updateComplete,this.querySelector(`[data-picked-nation]`)?.scrollIntoView?.({block:`nearest`})}nationLand(){let e=this.editor,t=this.landList;if(t?.editor===e&&t.land.length===e.doc.nations.length&&(t.revision===e.landRevision||this.stroke!==null))return t.land;let n=ir(e.doc);return this.landList={editor:e,revision:e.landRevision,land:n},n}landless(){let e=this.nationLand();return this.doc.nations.filter((t,n)=>e[n].tiles===0).map(e=>e.id)}keepDescription(){let e=this.typedDescription;this.typedDescription=null,e!==null&&e!==this.doc?.meta.description&&this.applyEdit({type:`set_description`,description:e})}closePublishDialog(){this.keepDescription(),this.publishDialog=!1}applyEdit(e){let t=this.editor;if(t===null||this.status!==`ready`||this.starting)return!1;X(this),this.select.endTurn(),this.beginEdit();for(let n of[e].flat())t.apply(n);return t.commit(),this.saveDraft(),this.requestUpdate(),!0}selectedMapNation(){return this.doc?.mapNations.find(e=>e.id===this.mapNationId)??null}placingNation(){return this.placingSpawn?this.selectedMapNation():null}pickMapNation(e){e!==this.mapNationId&&(this.placingSpawn=!1),this.mapNationId=e,this.spawnProblem=!1}setMapNation(e,t){Object.keys(t).every(n=>t[n]===e[n])||!le.safeParse({...e,...t}).success?this.requestUpdate():this.applyEdit({type:`set_map_nation`,id:e.id,...t})}addNation(){let e=this.doc;if(e===null||e.nations.length>=400)return;let t=pe(e,e=>A(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_nation`,nation:t}),this.pickNation(t.id),this.showPickedNation()}setNation(e,t){let n={type:`set_nation`,id:e.id,...t};Object.keys(t).every(n=>t[n]===e[n])||!f.safeParse(n).success?this.requestUpdate():this.applyEdit(n)}onKey(e){if(this.publishDialog&&e.key===`Escape`){this.closePublishDialog();return}if(this.placingSpawn&&e.key===`Escape`){this.placingSpawn=!1,this.spawnProblem=!1;return}if((this.select.selection!==null||this.select.selectDrag!==null||this.select.turnDrag!==null)&&e.key===`Escape`){this.select.clearSelection();return}let t=e.target;if(t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&(t.type===`text`||t.type===`number`))return;let n=t instanceof HTMLInputElement||t instanceof HTMLSelectElement;if(!e.metaKey&&(e.key===`[`||e.key===`]`)){if(n)return;this.setBrushRadius(this.brushRadius+(e.key===`]`?1:-1));return}if(!e.ctrlKey&&!e.metaKey&&!e.altKey){if(n||e.repeat)return;let t=H[this.tab].find(t=>Rt[t]===e.key.toLowerCase());t!==void 0&&!this.starting&&this.pickTool(t);return}if(!(e.ctrlKey||e.metaKey)||e.altKey)return;let r=e.key.toLowerCase();if(r===`z`)this.undoOrRedo(e.shiftKey);else if(r===`y`)this.undoOrRedo(!0);else return;e.preventDefault()}onPlay(){if(this.tab===`terrain`){Sn(this);return}let e=this.doc?.nations.filter(e=>e.playable)??[];e.length===1&&!this.landless().includes(e[0].id)?xn(this,e[0].id):this.playMenu=!this.playMenu,this.playMenu&&(this.settingsOpen=!1)}pickTool(e){e===this.tool?this.toolOptionsOpen=!this.toolOptionsOpen:(this.tool=e,this.toolOptionsOpen=!0,X(this),this.pendingClick=null,this.placingSpawn=!1,this.select.clearSelection())}showTool(e,t){this.setTab(e),t!==this.tool&&this.pickTool(t),this.toolOptionsOpen=!0}setTab(e){e!==this.tab&&(X(this),this.pendingClick=null,this.select.clearSelection(),this.tab=e,this.tool=It(this.tool,e),this.unitProblem=null,this.spawnProblem=!1,this.terrainRemoved=null,this.placingSpawn=!1,this.settingsOpen=!1,e===`terrain`&&(this.playMenu=!1),Zn(this))}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.settingsRemoved=null,this.settingsOpen&&(this.playMenu=!1),this.doc!==null&&(this.width=this.doc.width,this.height=this.doc.height)}setSetting(e,t){let n=this.doc;if(n===null)return;let r={...n.config,[e]:t};if(t===void 0&&delete r[e],JSON.stringify(t)===JSON.stringify(n.config[e])||!te.safeParse(r).success){this.requestUpdate();return}let i=this.counts(n);this.applyEdit({type:`set_config`,config:r});let a=this.counts(n),o={structures:i.structures-a.structures,warships:i.warships-a.warships,alliances:i.alliances-a.alliances};this.settingsRemoved=Object.values(o).some(e=>e>0)?o:null}counts(e){return{structures:e.structures.length,warships:e.warships.length,alliances:e.alliances.length}}onPointerDown(e){Qt(this,e)}onPointerMove(e){on(this,e)}onPointerCancel(e){sn(this,e)}onPointerUp(e){cn(this,e)}onWheel(e){pn(this,e)}applyTurn(){this.select.applyTurn()}placeSelection(e){Bn(this,e)}placeSpawnMarkers(e){Vn(this,e)}publish(){return Tn(this)}addMapNation(){let e=this.doc;if(e===null||e.mapNations.length>=400)return;let t=l(e,e=>A(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_map_nation`,nation:t}),this.pickMapNation(t.id),this.placingSpawn=!0,this.showPickedNation()}setBrushRadius(e){this.brushRadius=Math.max(0,Math.min(50,e))}render(){return M`
      <!-- Below the game's modals (z-[9999] and up), like the replay viewer. -->
      <div class="fixed inset-0 z-[9000] bg-black text-white">
        <div id="scenario-editor-canvas" class="absolute inset-0"></div>
        <div
          class="absolute inset-0 touch-none cursor-crosshair"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerCancel}
          @pointerleave=${()=>this.hover=null}
          @wheel=${this.onWheel}
          @contextmenu=${e=>{e.preventDefault()}}
        ></div>
        ${this.status===`ready`?M`
                <!-- The frame loop places it (placeBrushPreview). -->
                <div
                  id="scenario-editor-brush"
                  class="pointer-events-none absolute hidden rounded-full border border-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.6)]"
                ></div>
                <!-- The frame loop places it (placeSelection). -->
                <div
                  id="scenario-editor-selection"
                  class="pointer-events-none absolute hidden border-2 border-dashed border-white/90 bg-malibu-blue/20 shadow-[0_0_0_1px_rgba(0,0,0,0.6)] after:absolute after:top-full after:left-1/2 after:mt-1.5 after:-translate-x-1/2 after:rounded-md after:bg-hud-modal after:px-2 after:py-0.5 after:text-xs after:font-semibold after:whitespace-nowrap after:content-[attr(data-size)]"
                ></div>
                <!-- A circle's turn handle, showing how far it has turned.
                     The frame loop places it (placeSelection). -->
                <div
                  id="scenario-editor-turn"
                  class="pointer-events-none absolute hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-1.5 text-xs font-semibold text-zinc-900 shadow-[0_0_0_1px_rgba(0,0,0,0.6)]"
                ></div>
                ${this.tab===`terrain`?Hn(this):Wn(this)}
              `:N}
        <!-- Its offset puts the hover card below the bar. The Terrain tab
             hides the territory and units it describes. -->
        <player-info-overlay
          class=${this.tab===`terrain`?`hidden`:``}
          style="--game-health-offset: 3.5rem"
        ></player-info-overlay>
        ${this.status===`ready`?Gr(this):N}
        ${this.status===`ready`?Or(this):N}
        ${this.status===`ready`?ar(this):N}
        ${this.status===`ready`&&this.publishDialog?cr(this):N}
        ${this.status===`loading`?this.renderPanel(M`<p>${A(`scenario_editor.loading`)}</p>`):N}
        ${this.status===`error`?this.renderPanel(M`
                <p class="mb-4">${this.error}</p>
                <a class="underline" href=${Se()}>
                  ${A(`scenario_editor.exit`)}
                </a>
              `):N}
      </div>
    `}renderPanel(e){return M`
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div class="w-full max-w-lg max-h-full overflow-y-auto hud-modal p-6">
          ${e}
        </div>
      </div>
    `}async startRename(){if(this.doc===null||this.published)return;this.renaming=this.doc.meta.name,await this.updateComplete;let e=this.querySelector(`[data-rename-input]`);e?.focus(),e?.select()}finishRename(e){let t=this.renaming?.trim();if(t===void 0)return;let n=Re(t);(e!==`enter`||n)&&(this.renaming=null,e!==`cancel`&&n&&!this.published&&t!==this.doc?.meta.name&&this.applyEdit({type:`set_name`,name:t}))}openPublishDialog(){X(this),this.select.endTurn(),this.playMenu=!1,this.settingsOpen=!1,this.publishDialog=!0}};k([D({type:String})],$.prototype,`draftId`,void 0),k([j()],$.prototype,`status`,void 0),k([j()],$.prototype,`error`,void 0),k([j()],$.prototype,`width`,void 0),k([j()],$.prototype,`height`,void 0),k([j()],$.prototype,`doc`,void 0),k([j()],$.prototype,`tab`,void 0),k([j()],$.prototype,`tool`,void 0),k([j()],$.prototype,`toolOptionsOpen`,void 0),k([j()],$.prototype,`terrainKind`,void 0),k([j()],$.prototype,`elevation`,void 0),k([j()],$.prototype,`brushRadius`,void 0),k([j()],$.prototype,`fill`,void 0),k([j()],$.prototype,`erase`,void 0),k([j()],$.prototype,`unitType`,void 0),k([j()],$.prototype,`structureLevel`,void 0),k([j()],$.prototype,`unitProblem`,void 0),k([j()],$.prototype,`spawnProblem`,void 0),k([j()],$.prototype,`mapNationId`,void 0),k([j()],$.prototype,`placingSpawn`,void 0),k([j()],$.prototype,`nationId`,void 0),k([j()],$.prototype,`playMenu`,void 0),k([j()],$.prototype,`settingsOpen`,void 0),k([j()],$.prototype,`settingsRemoved`,void 0),k([j()],$.prototype,`terrainRemoved`,void 0),k([j()],$.prototype,`starting`,void 0),k([j()],$.prototype,`publishing`,void 0),k([j()],$.prototype,`publishedVersion`,void 0),k([j()],$.prototype,`published`,void 0),k([j()],$.prototype,`alsoWorkshop`,void 0),k([j()],$.prototype,`publishScenario`,void 0),k([j()],$.prototype,`publishMap`,void 0),k([j()],$.prototype,`publishDialog`,void 0),k([j()],$.prototype,`typedDescription`,void 0),k([j()],$.prototype,`publishedToWorkshop`,void 0),k([j()],$.prototype,`renaming`,void 0),k([O(`#scenario-editor-brush`)],$.prototype,`brushPreview`,void 0),k([O(`#scenario-editor-selection`)],$.prototype,`selectionBox`,void 0),k([O(`#scenario-editor-turn`)],$.prototype,`turnHandleEl`,void 0),k([O(`#scenario-editor-spawns`)],$.prototype,`spawnLayer`,void 0),k([O(`#scenario-editor-names`)],$.prototype,`nameLayer`,void 0),$=k([_e(`scenario-editor`)],$);export{$ as ScenarioEditor,Ln as spawnMarkers,It as toolOnTab};