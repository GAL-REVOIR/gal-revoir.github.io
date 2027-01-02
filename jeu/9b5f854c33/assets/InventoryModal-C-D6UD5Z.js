const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./InventoryMapLook-Box6U3rZ.js","./index-TpVpnCcU.js","./rolldown-runtime-DRW34idl.js","./vendor-BC4nIBJN.js","./index-a2NKsp7L.css","./PlayerPalette-3sKt2Xq4.js","./render-settings-CF_4ZpWh.js","./RenderSettings-CRqMZUr4.js","./loadPreviewMap-Rvp79fY7.js","./WebGLFrameBuilder-7zm2wJxl.js"])))=>i.map(i=>d[i]);
import{$s as e,Ad as t,Bc as n,Bd as r,Cd as i,Cu as a,Da as o,Ds as s,Eu as c,F as l,Fd as u,Ga as d,Ha as ee,I as te,Ja as ne,Ju as re,Ks as f,L as ie,Ma as ae,Na as oe,Nd as se,No as ce,Ns as le,Qr as ue,Qs as p,R as de,Ss as fe,Su as pe,To as me,Va as he,Vd as ge,Vs as m,Wa as _e,Xa as ve,Ys as h,Zl as g,Zr as ye,Zs as _,ac as v,as as be,b as xe,bu as Se,ec as y,gs as Ce,hu as we,ka as Te,kd as Ee,ko as b,ms as De,mu as x,nc as S,no as C,ps as w,pu as Oe,ri as ke,sc as Ae,ss as T,wa as je,wd as Me,xo as E,y as Ne}from"./index-TpVpnCcU.js";import{t as Pe}from"./countries-BwkZSJ0T.js";import{t as Fe}from"./ProgressiveList-CtDEeC08.js";import"./CosmeticPreviewModal-CmwLvViU.js";import{a as Ie,o as Le}from"./PlayerCard-5RbcAAIM.js";import"./PurchaseButton-B3m4dhPR.js";import{i as Re,n as D,r as O}from"./InventoryItemTile-_iS-6ewv.js";import{t as ze}from"./SignedOutNotice-Co9675Ht.js";var k={xp:{name:`xp_booster.kind_xp`,explainer:`xp_booster.explainer`,active:`xp_booster.active`},caps:{name:`xp_booster.kind_caps`,explainer:`xp_booster.caps_explainer`,active:`xp_booster.caps_active`}},Be={xp:{activeBox:`border-malibu-blue/40 bg-malibu-blue/10`,accentText:`text-aquarius`,button:`bg-malibu-blue text-bright-white hover:bg-aquarius`},caps:{activeBox:`border-amber-400/40 bg-amber-400/10`,accentText:`text-amber-300`,button:`bg-amber-400 text-black hover:bg-amber-300`}};function Ve(e,t){return e===`caps`?g(`xp_booster.caps_size`,{wins:t}):g(`xp_booster.size`,{matches:t})}var A=class extends y{constructor(...e){super(...e),this.busyId=null,this.notice=null,this.failedId=null,this.activated=null}createRenderRoot(){return this}willUpdate(e){e.has(`boosters`)&&(this.activated=null,this.stillUnused(this.boosters??[])||this.clearNotice())}clearNotice(){this.notice=null,this.failedId=null}async activate(e){if(this.busyId!==null)return;this.busyId=e.id,this.clearNotice();let t=await Ne(e.id);t.kind===`stale`?this.busyId=null:t.kind===`signed_out`?(this.notice=`signed_out`,this.busyId=null):(t.kind===`error`&&(this.notice=`failed`,this.failedId=e.id),t.kind===`ok`&&!de(this.boosters,e.id)&&(this.activated=t.boosters),await this.refresh(t.kind===`refused`),this.busyId=null)}async retryRefresh(){this.busyId===null&&(this.busyId=`refresh`,this.clearNotice(),await this.refresh(!0),this.busyId=null)}async refresh(e){let t=this.boosters,n=await xe();this.boosters===t&&n.kind!==`stale`&&(n.kind===`failed`?e&&(this.notice=`refresh_failed`):(this.activated=n.boosters,this.stillUnused(n.boosters)||this.clearNotice()))}stillUnused(e){return this.notice===`failed`&&e.some(e=>e.id===this.failedId&&e.state===`unused`)}render(){let e=(this.activated??this.boosters??[]).filter(e=>l(e)!==null);return e.length===0?S:v`<section
      data-inventory-boosters
      class="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-3"
    >
      <div class="flex flex-wrap items-baseline gap-2">
        <h2 class="text-lg font-black uppercase tracking-wider text-white">
          ${g(`xp_booster.heading`)}
        </h2>
        <span class="text-sm text-white/50"
          >${g(`xp_booster.owned`,{count:e.length})}</span
        >
      </div>
      <div class="grid gap-3 md:auto-cols-fr md:grid-flow-col md:gap-6">
        ${te(e).map(t=>this.renderKind(t,e.filter(e=>e.kind===t)))}
      </div>
      ${this.renderNotice()}
    </section>`}renderKind(e,t){let n=k[e],r=t.find(e=>e.state===`active`)??null,i=t.filter(e=>e.state===`queued`),a=t.filter(e=>e.state===`unused`);return v`<div data-booster-kind=${e} class="flex flex-col gap-2">
      <p data-booster-explainer=${e} class="text-sm text-white/60">
        ${g(n.explainer)}
      </p>
      ${r?this.renderActive(r,e):S}
      ${i.length>0?v`<div data-booster-queue=${e} class="text-sm text-white/70">
              ${g(`xp_booster.queued`,{list:i.map(t=>Ve(e,t.chargesTotal)).join(`, `)})}
            </div>`:S}
      ${a.length>0?v`<div class="flex flex-wrap gap-2">
              ${a.map(t=>this.renderUnused(t,e,r!==null))}
            </div>`:S}
    </div>`}renderNotice(){switch(this.notice){case null:return S;case`failed`:return v`<p data-booster-error class="text-sm text-red-300">
          ${g(`xp_booster.activate_failed`)}
        </p>`;case`signed_out`:return v`<p data-booster-signed-out class="text-sm text-red-300">
          ${g(`xp_booster.activate_signed_out`)}
        </p>`;case`refresh_failed`:return v`<div
          data-booster-refresh-failed
          class="flex flex-wrap items-center gap-2 text-sm text-red-300"
        >
          <span>${g(`xp_booster.refresh_failed`)}</span>
          <button
            data-booster-retry
            class="rounded-md border border-white/20 px-2 py-0.5 text-xs font-bold text-white hover:bg-white/10 disabled:opacity-50"
            ?disabled=${this.busyId!==null}
            @click=${()=>void this.retryRefresh()}
          >
            ${g(`xp_booster.retry`)}
          </button>
        </div>`}}renderActive(e,t){let n=Be[t];return v`<div
      data-booster-active=${t}
      class="flex items-center gap-3 rounded-lg border px-3 py-2 ${n.activeBox}"
    >
      <span class="text-lg font-black italic ${n.accentText}"
        >${ie(e.multiplierPermille)}</span
      >
      <span class="text-sm font-bold text-white"
        >${g(k[t].active,{left:e.chargesLeft,total:e.chargesTotal})}</span
      >
    </div>`}renderUnused(e,t,n){let r=this.busyId===e.id;return v`<div
      data-booster-unused=${e.id}
      class="flex items-center gap-3 rounded-lg border border-white/10 bg-black/20 px-3 py-2"
    >
      <div class="flex flex-col">
        <span class="text-sm font-black italic text-white"
          >${ie(e.multiplierPermille)}
          ${g(k[t].name)}</span
        >
        <span class="text-xs text-white/60"
          >${Ve(t,e.chargesTotal)}</span
        >
      </div>
      <button
        type="button"
        data-booster-activate=${e.id}
        ?disabled=${this.busyId!==null}
        title=${g(`xp_booster.activate_note`)}
        class="rounded-md px-3 py-1 text-xs font-bold uppercase disabled:cursor-not-allowed disabled:opacity-50 ${Be[t].button}"
        @click=${()=>void this.activate(e)}
      >
        ${g(r?`xp_booster.activating`:n?`xp_booster.queue`:`xp_booster.activate`)}
      </button>
    </div>`}};h([p({attribute:!1})],A.prototype,`boosters`,void 0),h([_()],A.prototype,`busyId`,void 0),h([_()],A.prototype,`notice`,void 0),h([_()],A.prototype,`activated`,void 0),A=h([e(`inventory-boosters`)],A);async function He(e,t=()=>!0){try{let n=await Ce();if(!t())return{ok:!1,error:`cancelled`};let r=await fetch(`${re()}/users/@me/card`,{method:`PUT`,headers:{"Content-Type":`application/json`,Authorization:n},body:JSON.stringify(e)});if(r.status===401)return t()?(await s(),{ok:!1,error:`logged_out`}):{ok:!1,error:`cancelled`};if(r.status===403){let e=await r.json().catch(()=>null);return e?.error===`no_card`?{ok:!1,error:`no_card`}:e?.error===`not_owned`?{ok:!1,error:`not_owned`,slot:typeof e.slot==`string`?e.slot:``}:{ok:!1,error:`failed`}}if(!r.ok)return{ok:!1,error:`failed`};let i=await r.json();return await je().catch(()=>!1),{ok:!0,loadout:i}}catch{return{ok:!1,error:`failed`}}}var j={tracker:{section:`cardTrackers`,type:`cardTracker`,rows:3}},M=Object.keys(j);function N(e){return e.kind===`background`||e.kind===`title`}var P={background:`cardBackground`,title:`cardTitle`},Ue={background:`cardBackgrounds`,title:`cardTitles`},F=[`background`,`title`];function We(e,t){return e.kind===t.kind?N(e)?!0:e.index===t.index:!1}function Ge(e,t){let n=e.slice(0,t);for(;n.length<t;)n.push(null);return n}function I(e){return{background:e?.background??null,title:e?.title??null,rows:{tracker:Ge((e?.trackers??[]).map(e=>e.stat),j.tracker.rows)}}}function Ke(e,t,n){let r=B(e);for(let e of M){let i=t.rows[e],a=n.rows[e],o=r.rows[e],s=o.map((e,t)=>e!==null&&i.includes(e)&&a.includes(e)?t:-1).filter(e=>e!==-1),c=s.map(e=>o[e]),l=(e,t)=>a.indexOf(e)<a.indexOf(t)&&i.indexOf(e)>i.indexOf(t),u=[...c],d=[];for(;u.length>0;){let e=u.find(e=>!u.some(t=>l(t,e)));d.push(e),u.splice(u.indexOf(e),1)}s.forEach((e,t)=>o[e]=d[t])}return r}function L(e,t,n){return Ke(Xe(e,t,n),t,n)}function R(e,t,n){for(let r of F)if(n[r]!==t[r]&&e[r]!==n[r])return!1;let r=e=>e.filter(e=>e!==null);return M.every(i=>z(r(n.rows[i]),r(t.rows[i]))||z(r(e.rows[i]),r(n.rows[i])))}function qe(e,t){let n=Array.isArray(e?.trackers)?e:t;return I({background:n.background??null,title:n.title??null,trackers:n.trackers.map(e=>({stat:e}))})}function z(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}function B(e){return{background:e.background,title:e.title,rows:Object.fromEntries(M.map(t=>[t,[...e.rows[t]]]))}}function V(e,t){let n=[];for(let r of F)e[r]!==t[r]&&n.push({slot:{kind:r},from:e[r],to:t[r]});for(let r of M)t.rows[r].forEach((t,i)=>{let a=e.rows[r][i]??null;a!==t&&n.push({slot:{kind:r,index:i},from:a,to:t})});return n}function Je(e,t,n){let r=B(e);if(N(t))return r[t.kind]=n,r;let i=r.rows[t.kind],a=i[t.index]??null;if(n!==null){let e=i.indexOf(n);e!==-1&&e!==t.index&&(i[e]=a)}return i[t.index]=n,r}function Ye(e,t,n){if(N(t))return null;let r=e.rows[t.kind],i=r.indexOf(n);return i===-1||i===t.index?null:{moved:n,to:t.index,displaced:r[t.index]??null,from:i}}function Xe(e,t,n){let r=B(e);for(let e of F)t[e]!==n[e]&&(r[e]=n[e]);for(let i of M){let a=t.rows[i],o=n.rows[i];if(z(e.rows[i],a)){r.rows[i]=[...o];continue}let s=r.rows[i],c=e=>e!==null&&!o.includes(e),l=e=>e!==null&&!a.includes(e),u=[];a.forEach((e,t)=>{if(!c(e))return;let n=s.indexOf(e),r=o[t];l(r)&&n!==-1?s[n]=s.includes(r)?null:r:(n!==-1&&(s[n]=null),l(r)&&u.push(r))}),o.forEach((e,t)=>{l(e)&&!c(a[t])&&u.push(e)});for(let e of u){if(s.includes(e))continue;if(s.includes(null)){Ze(s,e,o);continue}let t=s.findIndex(e=>e!==null&&!a.includes(e)&&!o.includes(e));t!==-1&&(s[t]=e)}}return r}function Ze(e,t,n){let r=Math.max(-1,...n.slice(0,n.indexOf(t)).map(t=>t===null?-1:e.indexOf(t)))+1,i=e.indexOf(null,r);i===-1?(e.splice(e.lastIndexOf(null),1),e.splice(r-1,0,t)):(e.splice(i,1),e.splice(r,0,t))}function Qe(e,t,n,r){let i=e.rows[t];if(n===r||n<0||n>=i.length||r<0||r>=i.length)return e;let a=B(e),[o]=a.rows[t].splice(n,1);return a.rows[t].splice(r,0,o),a}function $e(e,t){return{background:e.background,title:e.title,taunt:t.taunt,trackers:e.rows.tracker.filter(e=>e!==null)}}function et(e,t){return`${N(e)?P[e.kind]:j[e.kind].type}:${t}`}function tt(e,t,n){if(N(t)){let r=e?.[Ue[t.kind]]?.[n];return r?{type:P[t.kind],item:r}:null}let r=j[t.kind],i=e?.[r.section]?.[n];return i?{type:r.type,item:i}:null}var nt=2e3,H=0;if(typeof document<`u`){let e=()=>{H++};document.addEventListener(`session-cleared`,e),document.addEventListener(`session-reauth`,e)}var rt=class{constructor(e=w){this.sessionAccount=e,this.saved=I(null),this.draft=I(null),this.saveState=`idle`,this.held={taunt:null},this.values=new Map,this.flares=[],this.storedBackground=null,this.catalogue=null,this.seededFrom=null,this.savedTimer=null,this.droppedTo=null,this.sending=null,this.inFlight=null,this.queued=null,this.pending=new Map,this.landed=new Map,this.generation=0,this.seen=new WeakSet,this.awaitingProfile=!1,this.listeners=new Set}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(let e of this.listeners)e()}seed(e){if(e===this.seededFrom||e!==null&&this.sessionAccount()===null)return;if(e!==null&&e.player.publicId!==this.sessionAccount()){this.seededFrom!==null&&!this.holdsSessionAccount()&&this.clearToEmpty();return}if(e!==null){if(this.awaitingProfile&&this.seen.has(e))return;this.seen.add(e),this.awaitingProfile=!1}let t=e?.player.publicId??null,n=t!==null&&t===(this.seededFrom?.player.publicId??null);n||this.resetAccount(),this.seededFrom=e;let r=e?.player.card??null,i=this.changeCount()>0,a=this.saved;if(this.flares=e?.player.flares??[],this.saved=I(r),this.storedBackground=this.saved.background,this.saved.background=this.effectiveBackground(),this.held={taunt:r?.taunt??null},this.values=new Map((r?.trackers??[]).map(e=>[e.stat,e.value??null])),t!==null){let e=this.landed.get(t);e!==void 0&&R(this.saved,e.replaced,e.sent)&&this.landed.delete(t)}this.sending!==null||(i?n&&(this.draft=L(this.saved,a,this.draft)):this.draft=B(this.saved)),this.emit()}useCatalogue(e){if(e===this.catalogue||(this.catalogue=e,this.seededFrom===null))return;let t=this.saved.background,n=this.effectiveBackground();n!==t&&(this.saved.background=n,this.draft.background===t&&(this.draft.background=n),this.emit())}effectiveBackground(){let e=this.catalogue,n=e===null?()=>!0:t=>e.cardBackgrounds?.[t]!==void 0;return t(this.storedBackground,this.flares,n)??null}dropAccount(){this.resetAccount(),this.awaitingProfile=!0,this.emit()}holdsSessionAccount(){let e=this.seededFrom?.player.publicId;return e!==void 0&&e===this.sessionAccount()}clearToEmpty(){this.resetAccount(),this.saved=I(null),this.draft=I(null),this.held={taunt:null},this.values=new Map,this.flares=[],this.storedBackground=null,this.emit()}resetAccount(){this.generation++,this.inFlight=null,this.queued=null,this.clearSavedTimer(),this.seededFrom=null,this.draft=B(this.saved),this.droppedTo=null,this.sending=null,this.saveState=`idle`,this.emit()}isSeededWith(e){return e!==!1&&e!==null&&e===this.seededFrom}changes(){return V(this.saved,this.draft)}changeCount(){return this.changes().length}owns(e){return e.startsWith(`cardTracker:`)&&ge(e.slice(12))?!0:this.flares.includes(e)}unownedInChanges(){let e=new Set,t=[];for(let n of this.changes()){if(n.to===null)continue;let r=et(n.slot,n.to);this.owns(r)||e.has(r)||(e.add(r),t.push({slot:n.slot,name:n.to,flare:r}))}return t}pick(e,t){this.draft=Je(this.draft,e,t),this.afterEdit()}move(e,t,n){this.draft=Qe(this.draft,e,t,n),this.afterEdit()}discard(){this.sending===null?(this.draft=B(this.saved),this.dropQueued()):this.dropToSending(this.sending),this.afterEdit()}dropQueued(){this.queued!==null&&(this.queued=null,this.inFlight=null,this.saveState=`idle`)}dropToSending(e){this.draft=B(e),this.droppedTo=B(e)}async whenSaved(){for(;this.inFlight!==null;)await this.inFlight}afterEdit(){(this.saveState===`failed`||this.saveState===`saved`)&&(this.clearSavedTimer(),this.saveState=`idle`),this.emit()}canSave(){return this.saveState!==`saving`&&this.eligible()}eligible(){return!this.awaitingProfile&&this.holdsSessionAccount()&&this.changeCount()>0&&this.unownedInChanges().length===0}captureOwner(){return{generation:this.generation,epoch:H,publicId:this.seededFrom.player.publicId,sub:De()}}ownerNow(e){if(this.generation!==e.generation||H!==e.epoch||e.sub!==null&&fe(e.sub))return`gone`;let t=this.sessionAccount();return t===null?`unknown`:t===e.publicId?`ours`:`gone`}endQuietly(e){return this.generation===e.generation&&(this.sending=null,this.droppedTo=null,this.saveState=`idle`,this.emit()),!1}async save(){if(this.inFlight!==null)return await this.inFlight?this.changeCount()===0||this.save():!1;if(!this.canSave())return!1;let e=this.captureOwner(),t=this.pending.get(e.publicId)??null;if(t===null&&this.catchUp(e.publicId)&&!this.eligible())return this.emit(),this.changeCount()===0;let n=t===null?this.store(e):this.storeAfter(t,e);this.inFlight=n,this.pending.set(e.publicId,n);try{return await n}finally{this.inFlight===n&&(this.inFlight=null),this.pending.get(e.publicId)===n&&this.pending.delete(e.publicId)}}async storeAfter(e,t){let n=Symbol(`queued save`);if(this.queued=n,this.saveState=`saving`,this.emit(),await e.catch(()=>void 0),this.queued!==n)return!1;this.queued=null;let r=this.ownerNow(t);return r===`gone`?this.endQuietly(t):(this.catchUp(t.publicId),r===`ours`&&!this.eligible()?(this.endQuietly(t),this.changeCount()===0):this.store(t))}catchUp(e){let t=this.landed.get(e);if(t===void 0||(this.landed.delete(e),R(this.saved,t.replaced,t.sent)))return!1;let n=this.saved;return this.saved=B(t.stored),this.storedBackground=this.saved.background,this.draft=L(this.saved,n,this.draft),!0}async store(e){let t=B(this.draft);this.sending=t,this.clearSavedTimer(),this.saveState=`saving`,this.emit();let n=$e(t,this.held),r=this.seededFrom,i=B(this.saved),a=await He(n,()=>this.ownerNow(e)===`ours`);if(this.ownerNow(e)===`gone`)return a.ok&&this.landed.set(e.publicId,{replaced:i,sent:t,stored:qe(a.loadout,n)}),this.endQuietly(e);if(this.sending=null,!a.ok){let e=this.droppedTo;return this.droppedTo=null,this.draft=e===null?L(this.saved,i,this.draft):Xe(this.saved,e,this.draft),this.saveState=e===null?`failed`:`idle`,this.emit(),!1}let o=this.seededFrom!==r&&this.seededFrom!==null&&R(this.saved,i,t)?B(this.saved):qe(a.loadout,n);return this.droppedTo=null,this.draft=V(t,this.draft).length===0?B(o):L(o,t,this.draft),this.saved=o,this.storedBackground=this.saved.background,V(this.saved,this.draft).length>0?(this.saveState=`idle`,this.emit(),!0):(this.saveState=`saved`,this.savedTimer=setTimeout(()=>{this.savedTimer=null,this.saveState===`saved`&&(this.saveState=`idle`),this.emit()},nt),this.emit(),!0)}clearSavedTimer(){this.savedTimer!==null&&clearTimeout(this.savedTimer),this.savedTimer=null}settle(){this.clearSavedTimer(),this.sending===null?(this.draft=B(this.saved),this.dropQueued(),this.saveState=`idle`):this.dropToSending(this.sending),this.emit()}};function U(e,t,n){if(n===null)return g(t.kind===`background`?`inventory_card.background_none`:t.kind===`title`?`inventory_card.title_none`:`inventory_card.empty_slot`);let r=tt(e,t,n);return r===null?t.kind===`title`?g(`inventory_card.title_none`):t.kind===`tracker`?g(`player_card.tracker_${n}`):n:b(r.type,r.item)}function it(e){return N(e)?g(`inventory_card.${e.kind}`):g(`inventory_card.slot_${e.kind}`,{slot:e.index+1})}function at(e,t){return g(`inventory_card.change_line`,{slot:it(t.slot),from:U(e,t.slot,t.from),to:U(e,t.slot,t.to)})}var W=class extends y{constructor(...e){super(...e),this.count=0,this.lines=[],this.canSave=!0,this.buyFirst=!1,this.saving=!1,this.returnFocusTo=null,this.onKeyDown=e=>{if(e.key===`Tab`){let t=this.buttons();if(t.length===0){e.preventDefault();return}let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&a||(e.preventDefault(),n.focus())}else e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),this.onChoose?.(`keep`))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-card-guard] button:not([disabled])`)?.focus()}buttons(){return[...this.querySelectorAll(`[data-card-guard] button:not([disabled])`)]}render(){return v`<div
      class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4"
    >
      <div
        data-card-guard
        data-count=${this.count}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="card-guard-title"
        aria-describedby="card-guard-lines"
        class="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5 text-white shadow-2xl"
      >
        <h2 id="card-guard-title" class="text-lg font-bold">
          ${g(`inventory_card.guard_title`,{count:this.count})}
        </h2>
        <div id="card-guard-lines" class="flex flex-col gap-1">
          ${this.lines.map(e=>v`<p data-card-guard-line class="text-sm text-white/70">
                ${e}
              </p>`)}
          ${this.buyFirst?v`<p
                  data-card-guard-buy-first
                  class="text-sm text-amber-200"
                >
                  ${g(`inventory_card.guard_buy_first`)}
                </p>`:S}
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            data-card-guard-save
            ?disabled=${!this.canSave||this.saving}
            class="min-h-11 flex-1 rounded-lg bg-sky-600 px-4 text-sm font-bold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
            @click=${()=>this.onChoose?.(`save`)}
          >
            ${g(this.saving?`inventory_card.saving`:`inventory_card.guard_save`)}
          </button>
          <button
            type="button"
            data-card-guard-discard
            ?disabled=${this.saving}
            class="min-h-11 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10 disabled:opacity-40"
            @click=${()=>this.onChoose?.(`discard`)}
          >
            ${g(`inventory_card.discard`)}
          </button>
          <button
            type="button"
            data-card-guard-keep
            ?disabled=${this.saving}
            class="min-h-11 flex-1 rounded-lg px-4 text-sm font-bold text-white/80 hover:text-white disabled:opacity-40"
            @click=${()=>this.onChoose?.(`keep`)}
          >
            ${g(`inventory_card.guard_keep`)}
          </button>
        </div>
      </div>
    </div>`}};h([p({type:Number})],W.prototype,`count`,void 0),h([p({attribute:!1})],W.prototype,`lines`,void 0),h([p({type:Boolean})],W.prototype,`canSave`,void 0),h([p({type:Boolean})],W.prototype,`buyFirst`,void 0),h([p({type:Boolean})],W.prototype,`saving`,void 0),h([p({attribute:!1})],W.prototype,`onChoose`,void 0),W=h([e(`card-unsaved-dialog`)],W);function ot(e,t,n=!1){return{type:e,cosmetic:t,colorPalette:null,relationship:n?`owned`:`purchasable`,key:`${e}:${t.name}`}}function st(e){return{...e,leavesGame:!1}}var G={kind:`inventory`,subTab:`card`},ct=()=>m(`store`),K=new Map;async function lt(e,t,n=ct){let r=await o(e,t,G);return r.ok&&ut(r)&&(r=await o(e,t,G)),r.ok&&ut(r)?(K.delete(e.key),ne(e,t,G,`unreachable`),f(g(`inventory_card.server_unreachable`)),{ok:!1}):r.ok?(K.set(e.key,r.publicId??w()),r):(r.reason===`signed_out`?n():r.reason===`unreachable`&&f(g(`inventory_card.server_unreachable`)),r.info?{ok:!1,info:st(r.info)}:r)}function ut(e){let t=w();return t!==null&&e.publicId!==void 0&&e.publicId!==t}async function q(e,t,n=ct,r){let i=K.has(e.key)?K.get(e.key):w();K.delete(e.key);let a=await he(e,t,G,void 0,i,r);switch(a.kind){case`owned`:a.notice&&await f(a.notice);return;case`insufficient`:return st(a.info);case`signed_out`:n();return;case`unconfirmed`:await f(g(`inventory_card.purchase_unconfirmed`));return;case`failed`:await f(g(`inventory_card.purchase_failed`));return;case`unreachable`:await f(g(`inventory_card.server_unreachable`));return;case`handled`:return;default:return a}}function dt(e){return N(e)?e.kind:`${e.kind}:${e.index}`}var J=class extends y{constructor(...e){super(...e),this.editor=null,this.userMe=null,this.cosmetics=null,this.priceEpoch=0,this.openSlot=null,this.showing=`changes`,this.filter=`owned`,this.hovered=null,this.unlockNote=null,this.previewing=null,this.dragFrom=null,this.unsubscribe=null,this.subscribedTo=null,this.onKeyDown=e=>{if(e.key!==`Escape`)return;let t=this.querySelectorAll(`confirm-dialog`);t.length!==0&&(e.stopPropagation(),e.preventDefault(),t[t.length-1].dispatchEvent(new CustomEvent(`cancel`)))},this.signIn=()=>{this.dispatchEvent(new CustomEvent(`sign-in`,{bubbles:!0,composed:!0}))}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=null,this.subscribedTo=null}willUpdate(){if(!this.isConnected)return;let e=this.editor;e!==this.subscribedTo&&(this.unsubscribe?.(),this.subscribedTo=e,this.unsubscribe=e?.subscribe(()=>this.requestUpdate())??null),e?.useCatalogue(this.cosmetics),e?.seed(this.userMe)}itemName(e,t){return U(this.cosmetics,e,t)}slotLabel(e){return it(e)}view(e){let t=this.userMe,n=t?.player.progress,r=this.editor?.values??new Map;return Ie({username:t?.player.username??t?.player.publicId??``,clanTag:null,badge:n?{level:n.level,prestige:n.prestige,legend:n.legend}:null,card:{background:e.background??void 0,title:e.title??void 0,trackers:e.rows.tracker.filter(e=>e!==null).map(e=>{let t=r.get(e);return{stat:e,value:t===null?void 0:t??NaN}})}},this.cosmetics)}toggleSlot(e){this.openSlot=this.openSlot!==null&&We(this.openSlot,e)?null:e,this.hovered=null,this.unlockNote=null,this.filter=`owned`}onPick(e,t){let n=this.editor,r=t.resolved.cosmetic?.name;n&&r!==void 0&&(t.state===`earned`?this.unlockNote=g(`inventory_card.unlock_note`,{name:this.itemName(e,r),unlock:Re(t.resolved)??``}):(this.unlockNote=null,this.hovered=null,n.pick(e,r),this.showing=`changes`))}openStore(e){this.dispatchEvent(new CustomEvent(`open-store`,{detail:e===void 0?{}:{item:e},bubbles:!0,composed:!0}))}singleSwatch(e,t){if(e===`title`){let e=t===null?void 0:this.cosmetics?.cardTitles?.[t];return v`<span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-black/40 text-lg font-black"
        style=${e?`color: ${e.accent??`#fbbf24`}`:``}
        aria-hidden="true"
        >${e?e.text.slice(0,1):``}</span
      >`}let n=t===null?void 0:this.cosmetics?.cardBackgrounds?.[t]?.url;return v`<span
      class="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-black/40 bg-cover bg-center"
      style=${n?`background-image:url("${n}")`:``}
    ></span>`}titleRowShown(){let e=this.editor;return e.saved.title!==null||e.draft.title!==null||Object.values(this.cosmetics?.cardTitles??{}).some(e=>O(this.resolve(`cardTitle`,e),!1)!==null)}renderSingleRow(e){let t=this.editor,n={kind:e},r=t.draft[e],i=r!==t.saved[e],a=this.openSlot?.kind===e;return v`<button
      type="button"
      data-card-slot=${e}
      aria-expanded=${a?`true`:`false`}
      class="flex min-h-14 w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors ${i?`border-dashed border-white`:`border-white/10`} ${a?`bg-blue-500/15`:`bg-white/5 hover:bg-white/10`}"
      @click=${()=>this.toggleSlot(n)}
    >
      ${this.singleSwatch(e,r)}
      <span class="flex min-w-0 flex-1 flex-col">
        <span
          class="text-[11px] font-black uppercase tracking-wider text-white/60"
          >${this.slotLabel(n)}</span
        >
        <span class="truncate text-sm font-bold text-white"
          >${this.itemName(n,r)}</span
        >
        ${i?v`<span class="text-[11px] text-white/60"
                >${g(`inventory_card.was`,{name:this.itemName(n,t.saved[e])})}</span
              >`:S}
      </span>
      <span aria-hidden="true" class="text-white/50">›</span>
    </button>`}renderRow(e,t){let n=this.editor,r={kind:e,index:t},i=n.draft.rows[e],a=i[t]??null,o=n.saved.rows[e][t]??null,s=a!==o,c=this.openSlot!==null&&We(this.openSlot,r),l=this.itemName(r,a),u=`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 md:h-9 md:w-9`,d=v`<button
      type="button"
      data-card-row-up
      ?disabled=${t===0}
      aria-label=${g(`inventory_card.move_up`,{name:l})}
      class=${u}
      @click=${()=>n.move(e,t,t-1)}
    >
      <span aria-hidden="true">↑</span>
    </button>`,ee=v`<button
      type="button"
      data-card-row-down
      ?disabled=${t===i.length-1}
      aria-label=${g(`inventory_card.move_down`,{name:l})}
      class=${u}
      @click=${()=>n.move(e,t,t+1)}
    >
      <span aria-hidden="true">↓</span>
    </button>`;return v`<li
      data-card-slot-row=${dt(r)}
      draggable="true"
      class="flex items-center gap-2 rounded-xl border p-1.5 ${s?`border-dashed border-white`:`border-white/10`} ${c?`bg-blue-500/15`:`bg-white/5`}"
      @dragstart=${n=>{this.dragFrom={kind:e,index:t},n.dataTransfer?.setData(`text/plain`,String(t))}}
      @dragover=${t=>{this.dragFrom?.kind===e&&t.preventDefault()}}
      @drop=${r=>{r.preventDefault();let i=this.dragFrom;this.dragFrom=null,i?.kind===e&&n.move(e,i.index,t)}}
      @dragend=${()=>this.dragFrom=null}
    >
      <span
        data-card-row-grip
        aria-hidden="true"
        title=${g(`inventory_card.drag`)}
        class="cursor-grab select-none px-1 text-white/40"
        >⋮⋮</span
      >
      <button
        type="button"
        data-card-row-open
        aria-expanded=${c?`true`:`false`}
        class="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg px-1 text-left"
        @click=${()=>this.toggleSlot(r)}
      >
        <span
          class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white"
          >${t+1}</span
        >
        <span class="flex min-w-0 flex-col">
          <span
            class="truncate text-sm font-bold ${a===null?`text-white/50`:`text-white`}"
            >${l}</span
          >
          ${s?v`<span class="text-[11px] leading-tight text-white/60"
                  >${g(`inventory_card.was`,{name:this.itemName(r,o)})}</span
                >`:S}
        </span>
      </button>
      ${d} ${ee}
    </li>`}renderRows(e){let t=j[e];return v`<section
      data-card-rows=${e}
      class="flex flex-col gap-2 rounded-xl border border-white/10 bg-black/20 p-2"
    >
      <h3
        class="flex items-baseline justify-between px-1 text-[11px] font-black uppercase tracking-wider text-white/60"
      >
        <span>${g(`inventory_card.rows_${e}`)}</span>
        <span class="font-semibold normal-case tracking-normal text-white/40"
          >${g(`inventory_card.rows_order`)}</span
        >
      </h3>
      <ol class="flex flex-col gap-2">
        ${Array.from({length:t.rows},(t,n)=>this.renderRow(e,n))}
      </ol>
    </section>`}renderPreview(){let e=this.editor,t=e.changeCount()>0,n=t?this.showing:`saved`,r=n===`saved`?e.saved:e.draft,i=(e,r)=>v`<button
        type="button"
        data-card-view=${e}
        aria-pressed=${n===e?`true`:`false`}
        ?disabled=${!t&&e===`changes`}
        class="min-h-11 rounded-md px-3 text-xs font-bold transition-colors disabled:opacity-40 md:min-h-8 ${n===e?`bg-white/15 text-white`:`text-white/60 hover:text-white`}"
        @click=${()=>this.showing=e}
      >
        ${r}
      </button>`;return v`<div class="flex min-w-0 flex-col gap-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label=${g(`inventory_card.view_label`)}
          class="flex rounded-lg border border-white/10 bg-black/30 p-0.5"
        >
          ${i(`saved`,g(`inventory_card.view_saved`))}
          ${i(`changes`,g(`inventory_card.view_changes`))}
        </div>
        <span class="text-xs text-white/50"
          >${g(`inventory_card.caption`)}</span
        >
      </div>
      <div data-card-preview data-showing=${n} class="min-w-0">
        ${r.background===null?v`<div
                data-card-none
                class="flex min-h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-white/20 p-4 text-center"
              >
                <span class="text-sm font-bold text-white"
                  >${g(`inventory_card.no_card_title`)}</span
                >
                <span class="text-xs text-white/60"
                  >${g(`inventory_card.no_card_body`)}</span
                >
              </div>`:v`<player-card
                size="account"
                animated
                .view=${this.view(r)}
              ></player-card>`}
      </div>
    </div>`}resolve(e,t){let n=`${e}:${t.name}`;return{type:e,cosmetic:t,colorPalette:null,relationship:this.editor?.owns(n)?`owned`:`purchasable`,key:n}}pickerEntries(e){let t=this.editor,n=this.cosmetics?.[N(e)?Ue[e.kind]:j[e.kind].section]??{},i=N(e)?P[e.kind]:j[e.kind].type,a=[],o=[];if(i===`cardTracker`&&this.matchesFilter(`owned`))for(let a of r){let r=n[a]??{name:a,stat:a,rarity:`common`,product:null};o.push(this.entryFor(e,this.resolve(i,r),`owned`,t))}for(let r of Object.values(n)){if(i===`cardTracker`&&ge(r.name)||i===`cardTracker`&&r.stat!==r.name)continue;let n=this.resolve(i,r);if(i===`cardTracker`&&n.relationship!==`owned`&&!ce(r))continue;let o=O(n,!1);o!==null&&this.matchesFilter(o)&&a.push(this.entryFor(e,n,o,t))}return[...o,...a.sort(D)]}entryFor(e,t,n,r){let i=t.cosmetic.name;if(N(e))return r.draft[e.kind]===i?{resolved:t,state:r.saved[e.kind]===i?`equipped`:`unsaved`,note:null}:{resolved:t,state:n,note:null};let a=r.draft.rows[e.kind].indexOf(i);if(a===-1)return{resolved:t,state:n,note:null};let o=r.saved.rows[e.kind][a]!==i;return{resolved:t,state:o?`unsaved`:`equipped`,note:g(o?`inventory_card.not_saved_slot`:`inventory_card.in_slot`,{slot:a+1})}}matchesFilter(e){switch(this.filter){case`owned`:return e===`owned`;case`notOwned`:return e===`forSale`||e===`earned`;case`all`:return!0}}renderFilters(){return v`<div
      role="group"
      aria-label=${g(`inventory.filter_label`)}
      class="flex rounded-lg border border-white/10 bg-black/30 p-0.5"
    >
      ${[[`owned`,`inventory.filter_owned`],[`all`,`inventory.filter_all`],[`notOwned`,`inventory.filter_not_owned`]].map(([e,t])=>v`<button
            type="button"
            data-card-filter=${e}
            aria-pressed=${this.filter===e?`true`:`false`}
            class="min-h-11 rounded-md px-3 text-xs font-bold transition-colors md:min-h-8 ${this.filter===e?`bg-blue-600/80 text-white`:`text-white/70 hover:text-white`}"
            @click=${()=>this.filter=e}
          >
            ${g(t)}
          </button>`)}
    </div>`}artwork(e,t){if(N(e))return v`<player-card
        size="thumb"
        .view=${Ie({username:``,clanTag:null,badge:null,card:{[e.kind]:t.name,trackers:[]}},this.cosmetics)}
      ></player-card>`;let n=this.editor?.values.get(t.name);return v`<span class="flex flex-col items-center justify-center">
      <span class="text-xl font-black tabular-nums text-white"
        >${n==null?`—`:Le(t.name,n,!1)}</span
      >
      <span class="text-[11px] font-bold uppercase tracking-wider text-white/60"
        >${this.itemName(e,t.name)}</span
      >
    </span>`}hint(e){let t=this.editor;if(!N(e)&&this.hovered!==null){let n=Ye(t.draft,e,this.hovered);if(n!==null)return n.displaced===null?g(`inventory_card.swap_hint_single`,{a:this.itemName(e,n.moved),to:n.to+1}):g(`inventory_card.swap_hint`,{a:this.itemName(e,n.moved),to:n.to+1,b:this.itemName(e,n.displaced),from:n.from+1})}return N(e)?``:g(`inventory_card.swap_note`)}renderStoreTile(e){return v`<button
      type="button"
      data-card-store-tile
      class="no-game-portal flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/20 p-4 text-center text-sm font-bold text-sky-300 hover:border-white/40 hover:bg-white/5"
      @click=${()=>this.openStore()}
    >
      <span>${g(`inventory_card.store_tile_${e.kind}`)}</span>
      <span aria-hidden="true">→</span>
    </button>`}renderPicker(){let e=this.openSlot;if(e===null||this.editor===null)return S;let t=this.pickerEntries(e),n=N(e)?g(`inventory_card.pick_${e.kind}`):g(`inventory_card.pick_${e.kind}`,{slot:e.index+1}),r=N(e)?this.editor.draft[e.kind]:this.editor.draft.rows[e.kind][e.index]??null;return v`<section
      data-card-picker=${dt(e)}
      aria-label=${n}
      class="flex flex-col gap-3 border-t border-white/10 pt-4 max-md:max-h-[45vh] max-md:overflow-y-auto max-md:rounded-t-2xl max-md:border max-md:bg-slate-900 max-md:px-3 max-md:pb-3 max-md:shadow-2xl"
    >
      <div class="flex flex-wrap items-center gap-2">
        <h3 class="text-sm font-black uppercase tracking-wider text-white">
          ${n}
        </h3>
        <button
          type="button"
          data-card-picker-done
          class="ml-auto min-h-11 rounded-lg border border-white/15 bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/15 md:hidden"
          @click=${()=>this.openSlot=null}
        >
          ${g(`inventory_card.done`)}
        </button>
        <p
          data-card-swap-hint
          aria-live="polite"
          class="min-w-0 flex-1 text-xs text-white/60"
        >
          ${this.hint(e)}
        </p>
        ${this.renderFilters()}
        <button
          type="button"
          data-card-clear-slot
          ?disabled=${r===null}
          class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-bold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 md:min-h-8"
          @click=${()=>{this.editor?.pick(e,null),this.showing=`changes`}}
        >
          ${g(e.kind===`background`?`inventory_card.background_none`:e.kind===`title`?`inventory_card.title_none`:`inventory_card.leave_empty`)}
        </button>
      </div>
      ${this.unlockNote===null?S:v`<p
              data-card-unlock-note
              role="status"
              class="rounded-lg border border-dashed border-white/30 px-3 py-2 text-sm text-white/80"
            >
              ${this.unlockNote}
            </p>`}
      ${t.length===0?v`<p data-card-picker-empty class="text-sm text-white/60">
              ${g(`inventory_card.none_${this.filter}`)}
              ${this.filter===`owned`?v`<button
                      type="button"
                      data-card-show-all
                      class="ml-2 font-bold text-sky-300 hover:underline"
                      @click=${()=>this.filter=`all`}
                    >
                      ${g(`inventory_card.show_all`)}
                    </button>`:S}
            </p>`:S}
      <div
        data-card-grid
        class="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]"
      >
        ${t.map(t=>v`<div
              data-card-pick=${t.resolved.key}
              @mouseenter=${()=>this.hovered=t.resolved.cosmetic?.name??null}
              @mouseleave=${()=>this.hovered=null}
              @focusin=${()=>this.hovered=t.resolved.cosmetic?.name??null}
              @focusout=${()=>this.hovered=null}
            >
              <inventory-item-tile
                .priceEpoch=${this.priceEpoch}
                .resolved=${t.resolved}
                .state=${t.state}
                .note=${t.note}
                .artwork=${this.artwork(e,t.resolved.cosmetic)}
                .onActivate=${()=>this.onPick(e,t)}
                .onPreview=${()=>{this.previewing={slot:e,type:t.resolved.type,item:t.resolved.cosmetic}}}
              ></inventory-item-tile>
            </div>`)}
        ${this.renderStoreTile(e)}
      </div>
    </section>`}renderBuy(e,t){let n=ot(e,t),r=t;return v`<purchase-button
      .priceHard=${t.priceHard??null}
      .priceSoft=${t.priceSoft??null}
      .listPriceHard=${t.listPriceHard??null}
      .listPriceSoft=${t.listPriceSoft??null}
      .promotion=${r.promotion??null}
      .rarity=${String(t.rarity)}
      .itemName=${b(e,t)}
      .busyKey=${n.key}
      .preflight=${e=>lt(n,e,this.signIn)}
      .onPurchaseHard=${e=>q(n,`hard`,this.signIn,e)}
      .onPurchaseSoft=${e=>q(n,`soft`,this.signIn,e)}
    ></purchase-button>`}sampleBackground(){let e=Object.values(this.cosmetics?.cardBackgrounds??{}),t=this.userMe?.player.flares??[];return e.find(e=>t.includes(`cardBackground:${e.name}`))?.name??e.find(e=>(e.priceHard??0)>0||(e.priceSoft??0)>0)?.name??null}renderGetCard(){let e=Object.values(this.cosmetics?.playerCards??{})[0],t=e=>v`<li data-card-included=${e} class="flex gap-3">
        <span aria-hidden="true" class="font-bold text-sky-300">✓</span>
        <span class="flex flex-col">
          <span class="text-sm font-bold text-white"
            >${g(`inventory_card.included_${e}`)}</span
          >
          <span class="text-xs text-white/60"
            >${g(e===`trackers`?`inventory_card.included_trackers_free_note`:`inventory_card.included_background_note`)}</span
          >
        </span>
      </li>`;return v`<section
      data-card-get-card
      class="mx-auto flex w-full max-w-2xl flex-col items-center gap-5 py-4 text-center"
    >
      <div class="flex flex-col gap-1">
        <h2 class="text-xl font-black uppercase tracking-wider text-white">
          ${g(`inventory_card.get_background_title`)}
        </h2>
        <p class="text-sm text-white/60">
          ${g(`inventory_card.get_background_subtitle`)}
        </p>
      </div>
      <div class="flex w-full flex-col items-center gap-1">
        <player-card
          size="account"
          class="block w-full"
          .view=${this.view({background:this.sampleBackground(),title:null,rows:{tracker:[]}})}
        ></player-card>
        <span
          class="text-[11px] font-black uppercase tracking-wider text-white/50"
          >${g(`inventory_card.get_sample`)}</span
        >
      </div>
      <ul class="flex flex-col gap-3 self-stretch text-left sm:self-center">
        ${t(`background`)} ${t(`trackers`)}
      </ul>
      ${e===void 0?v`<button
              type="button"
              data-card-see-store
              class="no-game-portal min-h-11 rounded-lg bg-sky-500 px-5 text-sm font-bold text-white hover:bg-sky-400"
              @click=${()=>this.openStore()}
            >
              ${g(`inventory_card.see_backgrounds`)}
              <span aria-hidden="true">→</span>
            </button>`:v`<div data-card-get-buy class="w-full max-w-sm">
                ${this.renderBuy(`playerCard`,e)}
              </div>
              <button
                type="button"
                data-card-see-store
                class="no-game-portal min-h-11 text-sm font-bold text-sky-300 hover:underline"
                @click=${()=>this.openStore(`playerCard:${e.name}`)}
              >
                ${g(`inventory_card.see_in_store`)}
                <span aria-hidden="true">→</span>
              </button>`}
    </section>`}render(){if(this.editor===null||this.userMe===null)return S;if(!u(this.userMe.player.flares??[]))return this.renderGetCard();let e=this.editor.changeCount()>0||this.editor.saveState!==`idle`;return v`<div
      data-card-tab
      class="flex flex-col gap-4 ${e||this.openSlot!==null?`max-md:pb-28`:``}"
    >
      <div class="@container grid gap-4">
        <div
          class="grid min-w-0 gap-4 @3xl:grid-cols-[17rem_minmax(0,1fr)] @3xl:items-start"
        >
          <div class="order-2 flex min-w-0 flex-col gap-3 @3xl:order-1">
            ${this.renderSingleRow(`background`)}
            ${M.map(e=>this.renderRows(e))}
            ${this.titleRowShown()?this.renderSingleRow(`title`):S}
          </div>
          <div class="order-1 min-w-0 @3xl:order-2">
            ${this.renderPreview()}
          </div>
        </div>
      </div>
      <div
        data-card-sheet
        class="flex flex-col gap-4 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:gap-0 md:contents"
      >
        ${this.renderPicker()} ${this.renderSaveBar()}
      </div>
      ${this.renderLargePreview()}
    </div>`}renderLargePreview(){let e=this.previewing;return e===null||this.editor===null?S:v`<card-item-preview
      .entry=${{type:e.type,item:e.item}}
      .view=${this.view(Je(this.editor.draft,e.slot,e.item.name))}
      .onClose=${()=>this.previewing=null}
    ></card-item-preview>`}save(){this.editor?.save()}renderSaveButton(){let e=this.editor,t=e.saveState,n=t===`saving`?`inventory_card.saving`:t===`saved`?`inventory_card.saved`:t===`failed`?`inventory_card.save_retry`:`inventory_card.save_card`,r=t===`failed`?`border border-rose-400/60 bg-rose-950 text-rose-100 hover:bg-rose-900`:t===`saved`?`border border-white/15 bg-slate-800 text-white`:`bg-sky-600 text-white hover:bg-sky-500`;return v`<button
      type="button"
      data-card-save
      data-save-state=${t}
      ?disabled=${t===`saving`||t!==`saved`&&!e.canSave()}
      class="flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 ${r}"
      @click=${()=>{t!==`saved`&&this.save()}}
    >
      ${t===`saving`?v`<span
              aria-hidden="true"
              class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            ></span>`:t===`saved`?v`<span aria-hidden="true">✓</span>`:S}
      ${g(n)}
    </button>`}renderSaveBar(){let e=this.editor,t=e.changes();return t.length===0&&e.saveState===`idle`?S:v`<div
      data-card-save-bar
      class="z-30 flex flex-wrap max-md:px-3 md:sticky md:bottom-0 md:-mx-3 items-center gap-3 border-t border-white/10 bg-slate-950 px-3 py-3"
    >
      ${this.renderToast()}
      <div
        class="flex min-w-0 flex-1 basis-auto md:basis-72 items-center gap-3"
      >
        ${t.length>0?v`<span
                data-card-change-count
                class="shrink-0 rounded-md border border-dashed border-white px-2 py-0.5 text-xs font-bold text-white"
                >${g(`inventory_card.changes_not_saved`,{count:t.length})}</span
              >`:S}
        <span
          data-card-changes-summary
          class="hidden min-w-0 truncate text-sm text-white/70 md:inline"
          >${t.map(e=>at(this.cosmetics,e)).join(` · `)}</span
        >
      </div>
      <div class="flex flex-wrap items-center justify-end gap-2 max-md:ml-auto">
        ${t.length>0?v`<button
                type="button"
                data-card-discard
                ?disabled=${e.saveState===`saving`}
                class="min-h-11 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10 disabled:opacity-50"
                @click=${()=>e.discard()}
              >
                ${g(`inventory_card.discard`)}
              </button>`:S}
        ${this.renderBuyInBar()} ${this.renderSaveButton()}
      </div>
    </div>`}renderBuyInBar(){return this.editor.unownedInChanges().flatMap(({slot:e,name:t,flare:n})=>{let r=tt(this.cosmetics,e,t);return r===null?[]:[v`<div
          data-card-buy=${n}
          role="group"
          aria-label=${g(`inventory_card.buy_item`,{name:b(r.type,r.item)})}
          class="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 py-1 pl-3 pr-1 max-md:w-full max-md:justify-between"
        >
          <span class="text-sm font-bold text-white"
            >${g(`inventory_card.buy_item`,{name:b(r.type,r.item)})}</span
          >
          <div
            class="w-56 [&_.purchase-btn-wrap]:mt-0 [&_.purchase-btn-wrap>div]:flex-row"
          >
            ${this.renderBuy(r.type,r.item)}
          </div>
        </div>`]})}renderToast(){return this.editor?.saveState===`failed`?v`<div
      data-card-save-toast
      role="alert"
      class="flex basis-full items-start gap-3 rounded-xl border border-rose-400/50 bg-rose-950 p-3 text-white md:ml-auto md:max-w-md"
    >
      <span
        aria-hidden="true"
        class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500 text-sm font-black"
        >!</span
      >
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <span class="text-sm font-bold"
          >${g(`inventory_card.save_failed_title`)}</span
        >
        <span class="text-xs text-white/80"
          >${g(`inventory_card.save_failed_body`)}</span
        >
      </div>
      <button
        type="button"
        data-card-toast-retry
        ?disabled=${!this.editor.canSave()}
        class="min-h-11 shrink-0 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-bold hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
        @click=${()=>this.save()}
      >
        ${g(`inventory_card.retry`)}
      </button>
    </div>`:S}};h([p({attribute:!1})],J.prototype,`editor`,void 0),h([p({attribute:!1})],J.prototype,`userMe`,void 0),h([p({attribute:!1})],J.prototype,`cosmetics`,void 0),h([p({type:Number})],J.prototype,`priceEpoch`,void 0),h([_()],J.prototype,`openSlot`,void 0),h([_()],J.prototype,`showing`,void 0),h([_()],J.prototype,`filter`,void 0),h([_()],J.prototype,`hovered`,void 0),h([_()],J.prototype,`unlockNote`,void 0),h([_()],J.prototype,`previewing`,void 0),J=h([e(`inventory-card-tab`)],J);var Y=i.flatMap(e=>e===`nukeExplosion`?[...Me]:[e]),X=class extends y{constructor(...e){super(...e),this.names=[],this.active=``,this.edited=!1,this.canAdd=!0,this.canUnequip=!0}createRenderRoot(){return this}updated(){let e=this.querySelector(`[data-loadout-select]`);e!==null&&(e.value=this.names.includes(this.active)?this.active:``)}label(e){return g(`inventory.loadout_slot`,{name:e})}render(){let e=this.names.includes(this.active)?this.active:``;return v`<section
      data-inventory-loadout-menu
      aria-label=${g(`inventory.loadout_presets`)}
      class="flex flex-col gap-2"
    >
      <div class="flex items-center gap-2">
        <select
          data-loadout-select
          aria-label=${g(`inventory.loadout_presets`)}
          class="min-h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-black/40 px-3 text-sm font-bold text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          @change=${e=>{let t=e.target.value;t!==``&&this.onSelect?.(t)}}
        >
          ${e===``?v`<option value="" selected disabled>
                  ${g(this.names.length===0?`inventory.loadout_none_saved`:`inventory.loadout_none_active`)}
                </option>`:S}
          ${this.names.map(t=>v`<option
                data-loadout-slot=${t}
                value=${t}
                ?selected=${t===e}
              >
                ${this.label(t)}
              </option>`)}
        </select>
        ${e!==``&&this.edited?v`<button
                type="button"
                data-loadout-update
                class="min-h-11 shrink-0 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-500"
                @click=${()=>this.onUpdate?.(e)}
              >
                ${g(`inventory.loadout_update`)}
              </button>`:S}
      </div>
      ${e!==``&&this.edited?v`<span
              data-loadout-edited
              class="px-1 text-xs font-semibold text-amber-200"
              >${g(`inventory.loadout_edited`,{name:this.label(e)})}</span
            >`:S}
      <div class="flex flex-wrap items-center gap-x-3">
        <button
          type="button"
          data-loadout-add
          ?disabled=${!this.canAdd}
          class="min-h-11 text-left text-xs font-semibold text-white/70 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          @click=${()=>this.onAdd?.()}
        >
          ${g(`inventory.loadout_save_new`)}
        </button>
        ${e===``?S:v`<button
                type="button"
                data-loadout-delete=${e}
                aria-label=${g(`inventory.loadout_delete_target`,{name:this.label(e)})}
                class="min-h-11 text-xs font-semibold text-white/50 hover:text-white"
                @click=${()=>this.onDelete?.(e)}
              >
                ${g(`inventory.loadout_delete`)}
              </button>`}
        <button
          type="button"
          data-inventory-unequip-all
          ?disabled=${!this.canUnequip}
          class="ml-auto min-h-11 text-xs font-semibold text-white/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          @click=${()=>this.onUnequipAll?.()}
        >
          ${g(`inventory.unequip_all`)}
        </button>
      </div>
    </section>`}};h([p({attribute:!1})],X.prototype,`names`,void 0),h([p({type:String})],X.prototype,`active`,void 0),h([p({type:Boolean})],X.prototype,`edited`,void 0),h([p({type:Boolean})],X.prototype,`canAdd`,void 0),h([p({type:Boolean})],X.prototype,`canUnequip`,void 0),h([p({attribute:!1})],X.prototype,`onSelect`,void 0),h([p({attribute:!1})],X.prototype,`onAdd`,void 0),h([p({attribute:!1})],X.prototype,`onUpdate`,void 0),h([p({attribute:!1})],X.prototype,`onDelete`,void 0),h([p({attribute:!1})],X.prototype,`onUnequipAll`,void 0),X=h([e(`inventory-loadout-select`)],X);var ft=[`skins`,`flags`,`crowns`,`effects`],Z=`card`,pt={skins:`tab=cosmetics&sub=patterns`,flags:`tab=cosmetics&sub=flags`,crowns:`tab=cosmetics&sub=crowns`,effects:`tab=effects`};function mt(e,t){return{name:e,url:be(`/flags/${t}.svg`),product:null,rarity:`common`,affiliateCode:null}}function Q(e,t){let n=Object.entries(e.effects).sort(),r=Object.entries(t.effects).sort();return e.pattern===t.pattern&&(e.flag===null?null:c(e.flag))===(t.flag===null?null:c(t.flag))&&e.crown===t.crown&&JSON.stringify(n)===JSON.stringify(r)}var $=class extends ue{constructor(...e){super(...e),this.routerName=`inventory`,this.search=``,this.isLoading=!1,this.loadFailed=!1,this.ownershipState=`loading`,this.previewingCosmetic=null,this.openEffectSlot=Y[0],this.mapHover=null,this.mapLookLoaded=!1,this.mapLookFailed=!1,this.undoLooks=[],this.priceEpoch=0,this.saleEndTimer=null,this.catalogFetchedAt=0,this.refetchedForSaleEnd=null,this.statusMessage=``,this.statusTimer=null,this.cosmetics=null,this.cardEditor=new rt,this.cardGuard=null,this.userSettings=new a,this.userMeResponse=!1,this.catalogLoad=null,this.inventoryLoadId=0,this.ownershipLoadId=0,this.lastInGameTab=`skins`,this.countryFlagTiles=Pe.filter(e=>e.code!==`xx`&&e.restricted!==!0).map(e=>({type:`flag`,cosmetic:mt(e.name,e.code),colorPalette:null,relationship:`owned`,key:`country:${e.code}`})),this.pages=new Fe(this),this._onCosmeticSelected=()=>this.updateFromSettings(),this._onUserMe=e=>{this.onUserMe(e.detail)},this.onSessionChange=()=>{this.ownershipLoadId++,this.userMeResponse=!1,this.ownershipState=`loading`,this.cardGuard!==null&&(this.cardGuard.resolve(!1),this.cardGuard=null),this.cardEditor.dropAccount(),this.undoLooks=[]},this.onOpenCosmeticPreview=e=>{let t=e;this.previewingCosmetic=t.detail},this.catalogChangeSeq=0,this.announcedCosmetics=null,this.onCosmeticsChanged=e=>{let t=e.detail;t&&(this.catalogChangeSeq++,this.announcedCosmetics=t,this.cosmetics!==null&&(this.setCatalogue(t),this.catalogFetchedAt=Date.now(),this.priceEpoch++))}}modalConfig(){return{showScrollToTop:!0,stableScrollbar:!0,hideTabs:!0,tabs:[{key:`skins`,label:g(`store.patterns`)},{key:`flags`,label:g(`store.flags`)},{key:`crowns`,label:g(`store.crowns`)},{key:`effects`,label:g(`store.effects`)},{key:Z,label:g(`inventory.tab_player_card`)}]}}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this._onUserMe),window.addEventListener(`session-reauth`,this.onSessionChange,{capture:!0}),window.addEventListener(`session-cleared`,this.onSessionChange,{capture:!0}),document.addEventListener(T,this.onCosmeticsChanged),this.addEventListener(`open-cosmetic-preview`,this.onOpenCosmeticPreview);for(let e of[Se,we,Oe,x])window.addEventListener(`${pe}:${e}`,this._onCosmeticSelected)}disconnectedCallback(){this.clearSaleEndTimer(),this.clearStatus(),this.removeEventListener(`open-cosmetic-preview`,this.onOpenCosmeticPreview),super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this._onUserMe),window.removeEventListener(`session-reauth`,this.onSessionChange,{capture:!0}),window.removeEventListener(`session-cleared`,this.onSessionChange,{capture:!0}),document.removeEventListener(T,this.onCosmeticsChanged);for(let e of[Se,we,Oe,x])window.removeEventListener(`${pe}:${e}`,this._onCosmeticSelected)}updateFromSettings(){this.requestUpdate()}async loadOwnership(e){let t=++this.ownershipLoadId;if(e!==void 0&&e!==!1)this.userMeResponse=e,this.ownershipState=`loaded`;else try{let r=await le();if(t!==this.ownershipLoadId)return;if(r===!1){this.userMeResponse=!1,this.ownershipState=`guest`;return}let i=e!==!1&&await n();if(t!==this.ownershipLoadId)return;if(i===!1){this.userMeResponse=!1,this.ownershipState=`error`;return}this.userMeResponse=i,this.ownershipState=`loaded`}catch{if(t!==this.ownershipLoadId)return;this.userMeResponse=!1,this.ownershipState=`error`}}loadCatalog(){if(this.catalogLoad!==null)return this.catalogLoad;let e=Promise.resolve(Te()).finally(()=>{this.catalogLoad===e&&(this.catalogLoad=null)});return this.catalogLoad=e,e}async loadInventory(e){let t=++this.inventoryLoadId,n=this.cosmetics!==null&&this.ownershipState===`loaded`&&e!==!1;n||(this.isLoading=!0,this.ownershipState=`loading`),this.loadFailed=!1;let r=this.catalogChangeSeq;try{let[i]=await Promise.all([this.loadCatalog(),this.loadOwnership(e)]);if(t!==this.inventoryLoadId)return;let a=r!==this.catalogChangeSeq&&this.announcedCosmetics!==null?this.announcedCosmetics:i;if(a===null&&n&&this.cosmetics!==null)return;this.setCatalogue(a),a!==null&&(this.catalogFetchedAt=Date.now()),this.loadFailed=a===null}catch{if(t!==this.inventoryLoadId||n&&this.cosmetics!==null)return;this.setCatalogue(null),this.loadFailed=!0,this.ownershipState===`loading`&&(this.ownershipState=`error`)}finally{t===this.inventoryLoadId&&(this.isLoading=!1,this.updateFromSettings())}}async onUserMe(e){if(e!==!1){let t=w(),n=e.player.publicId;if(t!==null&&n!==void 0&&n!==t)return}e!==!1&&this.isModalOpen&&!this.isLoading&&this.ownershipState===`loaded`&&this.cosmetics!==null?(this.inventoryLoadId++,this.ownershipLoadId++,this.userMeResponse=e,this.updateFromSettings()):await this.loadInventory(e)}includedInSearch(e){return e.replace(/_/g,` `).toLowerCase().includes(this.search.toLowerCase())}handleSearch(e){this.search=e.target.value}resolvedItems(){if(this.resolvedCache?.cosmetics===this.cosmetics&&this.resolvedCache.userMeResponse===this.userMeResponse)return this.resolvedCache.items;let e=_e(this.cosmetics,this.userMeResponse,null);return this.resolvedCache={cosmetics:this.cosmetics,userMeResponse:this.userMeResponse,items:e},e}equippedSkin(){let e=this.resolvedItems(),t=this.userSettings.getSelectedSkinName();if(t!==null)return e.find(e=>e.type===`skin`&&e.relationship===`owned`&&e.cosmetic?.name===t)??null;let n=this.userSettings.getSelectedPatternName(this.cosmetics);return n===null?null:e.find(e=>e.type===`pattern`&&e.relationship===`owned`&&e.cosmetic?.name===n.name&&(e.colorPalette?.name??null)===(n.colorPalette?.name??null))??null}equippedFlag(){let e=this.userSettings.getFlag();return e===null?null:this.resolvedItems().find(t=>t.type===`flag`&&t.relationship===`owned`&&t.key===e)??this.countryFlagTiles.find(t=>t.key===e)??null}equippedCrown(){let e=this.userSettings.getSelectedCrownName();return e===null?null:this.resolvedItems().find(t=>t.type===`crown`&&t.relationship===`owned`&&t.cosmetic?.name===e)??null}effectSlotFor(e){if(e.type!==`effect`||e.cosmetic===null)return null;let t=e.cosmetic;return se(t)?t.attributes.nukeType:e.effectType??null}equippedEffects(){let e=this.userSettings.getSelectedEffects();return this.resolvedItems().filter(t=>t.type===`effect`&&t.relationship===`owned`&&t.cosmetic!==null&&this.effectSlotFor(t)!==null&&e[this.effectSlotFor(t)]===t.cosmetic.name)}equippedEffectIn(e){return this.equippedEffects().find(t=>this.effectSlotFor(t)===e)??null}loadoutNames(){return this.userSettings.getLoadouts().map(e=>e.name).sort()}hasEquippedCosmetic(){let e=this.userSettings.captureLoadout(``);return e.pattern!==null||e.flag!==null||e.crown!==null||Object.keys(e.effects).length>0}editedLoadout(){let e=this.userSettings.getActiveLoadout();if(e===null)return null;let t=this.userSettings.getLoadout(e);return t===null||Q(t,this.userSettings.captureLoadout(e))?null:e}renderLoadoutArea(){let e=this.loadoutNames(),t=this.editedLoadout();return v`<section
      data-inventory-loadout-area
      class="flex flex-col gap-2"
    >
      <h3
        class="px-1 text-xs font-black uppercase tracking-wider text-white/60"
      >
        ${g(`inventory.loadout_heading`)}
        <span class="font-semibold normal-case tracking-normal text-white/40"
          >· ${g(`inventory.loadout_on_device`)}</span
        >
      </h3>
      <inventory-loadout-select
        .names=${e}
        .active=${this.userSettings.getActiveLoadout()??``}
        .edited=${t!==null}
        .canAdd=${e.length<10}
        .canUnequip=${this.hasEquippedCosmetic()}
        .onSelect=${e=>this.applyLoadout(e)}
        .onAdd=${()=>this.addLoadout()}
        .onUpdate=${e=>this.updateLoadout(e)}
        .onDelete=${e=>this.deleteLoadout(e)}
        .onUnequipAll=${()=>this.unequipAll()}
      ></inventory-loadout-select>
    </section>`}applyLoadout(e){if(this.userSettings.getActiveLoadout()===e)return;let t=!1;this.recordingLook(()=>{t=this.userSettings.applyLoadout(e)}),t&&(this.showMessage(g(`inventory.loadout_applied`,{name:e})),this.updateFromSettings())}addLoadout(){let e=this.userSettings.addLoadout();e===null?this.showMessage(g(`inventory.loadout_limit`,{count:10})):(this.showMessage(g(`inventory.loadout_saved`,{name:e.name})),this.updateFromSettings())}updateLoadout(e){this.userSettings.saveLoadout(e),this.showMessage(g(`inventory.loadout_saved`,{name:e})),this.updateFromSettings()}deleteLoadout(e){this.userSettings.deleteLoadout(e),this.showMessage(g(`inventory.loadout_deleted`,{name:e})),this.updateFromSettings()}unequipAll(){this.recordingLook(()=>this.userSettings.unequipAll()),this.showMessage(g(`inventory.unequipped_all`)),this.updateFromSettings()}equippedKeyFor(e){switch(e){case`skins`:return this.equippedSkin()?.key??`pattern:default`;case`flags`:return this.equippedFlag()?.key??null;case`crowns`:return this.equippedCrown()?.key??null}}itemsFor(e){let t=this.resolvedItems();if(typeof e==`object`){let n=Ee(e.slot);return t.filter(t=>t.type===`effect`&&t.cosmetic!==null&&t.effectType===n&&this.effectSlotFor(t)===e.slot)}switch(e){case`skins`:return t.filter(e=>e.type===`pattern`||e.type===`skin`);case`flags`:return t.filter(e=>e.type===`flag`);case`crowns`:return t.filter(e=>e.type===`crown`)}}matchesSearch(e){return this.search===``?!0:e.cosmetic===null?!1:e.key.startsWith(`country:`)?this.includedInSearch(e.cosmetic.name)||this.includedInSearch(e.key.slice(8)):this.includedInSearch(e.cosmetic.name)||this.includedInSearch(E(e))}gridEntries(e){let t=typeof e==`object`?this.equippedEffectIn(e.slot)?.key??null:this.equippedKeyFor(e),n=new Map;for(let r of this.itemsFor(e)){let e=O(r,r.key===t);e!==null&&n.set(r,e)}let r=[...n.keys()].filter(e=>e.relationship===`owned`&&this.matchesSearch(e)),i=ae(r).map(e=>{let r=e.find(e=>e.key===t),i=r??e[0];return{resolved:i,variants:e,state:r?`equipped`:n.get(i),free:!1}});if(i.sort(D),e===`flags`){for(let e of this.countryFlagTiles)this.matchesSearch(e)&&i.push({resolved:e,variants:[e],state:e.key===t?`equipped`:`owned`,free:!0});i.sort(D)}return i}ownedCount(e){return ae(this.itemsFor(e).filter(e=>e.relationship===`owned`&&e.cosmetic!==null)).length}categoryWord(e){return g(`inventory.category_word.${e}`)}renderTile(e,t){return v`<inventory-item-tile
      .priceEpoch=${this.priceEpoch}
      .resolved=${e.resolved}
      .variants=${e.variants}
      .activeVariantKey=${e.resolved.key}
      .state=${e.state}
      .free=${e.free}
      .ownedOnly=${!0}
      .footerAction=${e.resolved.type===`pattern`&&e.resolved.cosmetic!==null?v`<colour-set-offer-badge
              class="block px-2 pb-2 empty:hidden"
              .pattern=${e.resolved.cosmetic}
              .palettes=${this.cosmetics?.colorPalettes??{}}
            ></colour-set-offer-badge>`:null}
      .onActivate=${e=>this.equip(e,t)}
      .onVariantActivate=${e=>this.equip(e,t)}
    ></inventory-item-tile>`}renderStoreTile(e){return v`<button
      type="button"
      data-inventory-store-tile
      class="no-game-portal flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/20 p-4 text-center text-sm font-bold text-sky-300 hover:border-white/40 hover:bg-white/5"
      @click=${()=>this.openStoreAt(e)}
    >
      <span
        >${g(`inventory.store_tile`,{category:this.categoryWord(e)})}</span
      >
      <span aria-hidden="true">→</span>
    </button>`}renderBrowseStore(e){return v`<button
      type="button"
      data-inventory-browse-store
      class="no-game-portal min-h-11 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-bold text-white hover:bg-white/10"
      @click=${()=>this.openStoreAt(e)}
    >
      ${g(`inventory.browse_store`)}
    </button>`}renderEmpty(e,t,n){return!n&&this.search===``?e===`skins`?v`<div
          data-inventory-empty="nothing"
          class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
        >
          <p class="text-sm text-white/70">
            ${g(`inventory.no_owned_skins`)}
          </p>
          ${this.renderBrowseStore(e)}
        </div>`:v`<div
        data-inventory-empty="filter"
        class="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center"
      >
        <p class="text-sm text-white/70">
          ${g(`inventory.empty_owned_${e}`)}
        </p>
        ${this.renderBrowseStore(e)}
      </div>`:t.length>0?S:v`<div
      data-inventory-empty="filter"
      class="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-6 text-center"
    >
      <p class="text-sm text-white/70">
        ${g(`inventory.no_search_results`)}
      </p>
      ${this.renderBrowseStore(e)}
    </div>`}renderGrid(e,t){let n=this.gridEntries(t),r=typeof t==`object`?t.slot:void 0,i=this.pages.page(`inventory-${r??e}`,this.search,n);return v`
      ${this.renderEmpty(e,n,e===`flags`||this.ownedCount(t)>0)}
      <div
        data-inventory-grid=${r??e}
        class="grid grid-cols-2 gap-3 pt-3"
      >
        ${i.items.map(e=>this.renderTile(e,r))} ${i.more}
        ${n.length>0?this.renderStoreTile(e):S}
      </div>
    `}renderCategory(e){let t=e===`skins`?this.equippedSkin():e===`flags`?this.equippedFlag():this.equippedCrown();return v`<div class="flex flex-col">
      ${this.renderItemsHeader(g(e===`skins`?`store.patterns`:`store.${e}`),this.ownedCount(e),t===null,()=>this.useDefault(e))}
      ${this.renderGrid(e,e)}
    </div>`}renderItemsHeader(e,t,n,r){return v`<div class="flex flex-col gap-2">
      <div class="flex items-baseline gap-2">
        <h2 class="text-base font-black uppercase tracking-wider text-white">
          ${e}
        </h2>
        <span data-inventory-owned-count class="text-xs text-white/50"
          >${t}</span
        >
        <button
          type="button"
          data-inventory-use-default
          ?disabled=${n}
          class="ml-auto min-h-11 text-xs font-semibold text-white/60 md:min-h-0 underline-offset-2 hover:text-white hover:underline disabled:cursor-default disabled:text-white/25 disabled:no-underline"
          @click=${r}
        >
          ${g(`inventory.use_default`)}
        </button>
      </div>
      <input
        data-inventory-search
        type="search"
        class="min-h-11 w-full min-w-0 rounded-md border border-white/10 bg-black/40 md:min-h-9 px-3 text-sm text-white placeholder-white/40 focus:border-white/30 focus:outline-none"
        placeholder=${g(`inventory.search_owned`)}
        aria-label=${g(`inventory.search_owned`)}
        .value=${this.search}
        @input=${this.handleSearch}
        @change=${this.handleSearch}
      />
    </div>`}setCatalogue(e){this.cosmetics=e,this.cardEditor.useCatalogue(e)}renderTopTabs(){let e=this.activeTab===Z,t=(e,t,n)=>v`<button
        type="button"
        role="tab"
        data-inventory-top-tab=${e}
        aria-selected=${n?`true`:`false`}
        class="-mb-px min-h-11 border-b-2 px-4 text-sm font-black uppercase tracking-wider transition-colors ${n?`border-sky-400 text-sky-300`:`border-transparent text-white/50 hover:text-white/80`}"
        @click=${()=>this.setActiveTab(e===`card`?Z:this.lastInGameTab)}
      >
        ${t}
      </button>`;return v`<div
      role="tablist"
      aria-label=${g(`inventory.title`)}
      class="mt-3 flex justify-center gap-2 border-b border-white/10"
    >
      ${t(`ingame`,g(`inventory.tab_in_game`),!e)}
      ${t(`card`,g(`inventory.tab_player_card`),e)}
    </div>`}renderHeaderSlot(){let e=this.userMeResponse!==!1;return v`
      <div class="relative flex shrink-0 flex-col">
        ${ye({title:g(`inventory.title`),onBack:()=>this.leaveThen(()=>this.close()),ariaLabel:g(`common.back`),rightContent:v`<o-button
            data-inventory-header-action
            class="no-game-portal"
            variant=${e?`primary`:`danger`}
            size="sm"
            .translationKey=${e?`main.store`:`common.not_logged_in`}
            @click=${()=>{e?this.openStore():m(`inventory`)}}
          ></o-button>`})}
        ${this.renderTopTabs()}
        ${Ae.name()===`crazygames`?v`<p
                data-inventory-steam-note
                class="mx-3 mt-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center text-sm font-semibold text-white/80"
              >
                ${g(`inventory.steam_more_customization`)}
              </p>`:S}
        <p
          data-inventory-status
          role="status"
          class="md:hidden ${this.statusMessage===``?`sr-only`:``} mx-3 mt-2 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-3 py-2 text-center text-sm font-semibold text-white"
        >
          ${this.statusMessage}
        </p>
      </div>
      ${this.renderCardGuard()}
      ${this.previewingCosmetic?v`<cosmetic-preview-modal
              .resolved=${this.previewingCosmetic}
              @close-preview=${()=>{this.previewingCosmetic=null}}
            ></cosmetic-preview-modal>`:S}
    `}renderLoading(){return v`<div
      data-inventory-state="loading"
      aria-busy="true"
      class="grid gap-4 p-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
    >
      <span class="sr-only">${g(`inventory.loading`)}</span>
      <div
        data-inventory-skeleton="map"
        class="h-[22rem] animate-pulse rounded-xl bg-white/5 md:h-[24rem]"
      ></div>
      <div data-inventory-skeleton="grid" class="grid grid-cols-2 gap-3">
        ${Array.from({length:6},()=>v`<div
              data-inventory-skeleton-tile
              class="aspect-[3/4] animate-pulse rounded-xl bg-white/5"
            ></div>`)}
      </div>
    </div>`}renderSignIn(){return v`<div data-inventory-sign-in>
      ${ze(()=>m(`inventory`),g(`inventory.sign_in_for_cosmetics`))}
    </div>`}renderBody(e){if(!this.isModalOpen)return v``;if(this.isLoading||this.ownershipState===`loading`)return this.renderLoading();if(this.loadFailed||this.ownershipState===`error`)return v`<div
        data-inventory-state="error"
        class="flex flex-col items-center gap-4 p-8 text-center text-red-300"
      >
        <p>${g(`inventory.load_failed`)}</p>
        <button
          type="button"
          data-inventory-retry
          ?disabled=${this.isLoading}
          class="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
          @click=${e=>{this.isLoading||(e.currentTarget.disabled=!0,this.loadInventory())}}
        >
          ${g(`inventory.retry`)}
        </button>
      </div>`;if(e===Z)return this.ownershipState===`guest`?this.renderSignIn():v`<inventory-card-tab
        class="block p-3"
        .editor=${this.cardEditor}
        .userMe=${this.userMeResponse===!1?null:this.userMeResponse}
        .cosmetics=${this.cosmetics}
        .priceEpoch=${this.priceEpoch}
        @open-store=${e=>this.openStore(e.detail.item??`card`)}
        @top-up=${e=>this.topUp(e)}
        @sign-in=${()=>this.leaveThen(()=>m(`store`))}
      ></inventory-card-tab>`;let t=ft.includes(e)?e:`skins`;return this.renderMapView(t,this.renderLoadoutArea())}mapEquipped(){let e={};for(let t of Y)e[t]=this.equippedEffectIn(t);return{skin:this.equippedSkin(),effects:e}}mapName(){let e=document.querySelector(`username-input`)?.getUsername?.()??``;return{name:e===``?g(`inventory.map_you`):e,flag:this.equippedFlag(),crown:this.equippedCrown()}}mapHotspots(e,t){let n=e===`effects`?this.openEffectSlot:null,r=(e,n,r)=>({key:e,label:n,x:t[e].x,y:t[e].y,active:r});return[r(`skin`,g(`inventory.slot_skin`),e===`skins`),r(`flag`,g(`inventory.slot_flag`),e===`flags`),r(`crown`,g(`inventory.slot_crown`),e===`crowns`),...[`structures`,`train`,`railroad`,`transportShipTrail`,`warship`,`nukeTrail`,`atom`].map(e=>r(e,g(`inventory.effect_slot.${e}`),n===e))]}pickMapPart(e){e===`skin`?this.setActiveTab(`skins`):e===`flag`?this.setActiveTab(`flags`):e===`crown`?this.setActiveTab(`crowns`):e===`card`?this.setActiveTab(Z):(this.setActiveTab(`effects`),this.openEffectSlot=e),this.updateComplete.then(()=>this.querySelector(`[data-map-items]`)?.scrollIntoView({behavior:`smooth`,block:`nearest`}))}renderMapView(e,t){!this.mapLookLoaded&&!this.mapLookFailed&&(this.mapLookLoaded=!0,ve(()=>import(`./InventoryMapLook-Box6U3rZ.js`).then(()=>this.requestUpdate(),e=>{console.warn(`Failed to load the inventory map view:`,e),this.mapLookLoaded=!1,this.mapLookFailed=!0}),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url));let n=customElements.get(`inventory-map-look`)?customElements.get(`inventory-map-look`).anchors:null,r=e===`effects`?this.openEffectSlot:null,i=e===`skins`?`skin`:e===`flags`?`flag`:e===`crowns`?`crown`:r===`hydro`||r===`mirvWarhead`?`atom`:r,a=r===`hydro`||r===`mirvWarhead`?r:`atom`;return v`
      ${this.ownershipState===`guest`?this.renderSignIn():S}
      <div class="flex flex-col gap-3 p-3">
        <inventory-boosters
          class="empty:hidden"
          .boosters=${this.userMeResponse===!1?void 0:this.userMeResponse.player.xpBoosters}
        ></inventory-boosters>
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-medium text-white/60"
            >${g(`inventory.map_hint`)}</span
          >
          <span class="ml-auto">${this.renderUndo()}</span>
        </div>
        <div
          class="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-start"
        >
          <div class="flex min-w-0 flex-col gap-3 md:sticky md:top-0">
            <div class="h-[22rem] md:h-[24rem]">
              ${n?v`<inventory-map-look
                      .equipped=${this.mapEquipped()}
                      .nukeSlot=${a}
                      .focusPart=${i}
                      .nameLabel=${this.mapName()}
                      .hotspots=${this.mapHotspots(e,n)}
                      .onPick=${e=>this.pickMapPart(e)}
                      .hoverPart=${this.mapHover}
                      .onHover=${e=>{this.mapHover=e}}
                    ></inventory-map-look>`:this.mapLookFailed?v`<div
                        data-inventory-map-failed
                        class="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-zinc-950 p-6 text-center text-sm font-semibold text-white/70"
                      >
                        ${g(`store.preview_error`)}
                        <button
                          type="button"
                          class="min-h-9 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-bold text-white hover:bg-white/10"
                          @click=${()=>{this.mapLookFailed=!1}}
                        >
                          ${g(`inventory.retry`)}
                        </button>
                      </div>`:v`<div
                        class="h-full w-full animate-pulse rounded-xl bg-white/5"
                      ></div>`}
            </div>
            ${this.renderSlotStrip(e)}
            <div>${t}</div>
          </div>
          <div data-map-items class="min-w-0 scroll-mt-3">
            ${e===`effects`?this.renderEffect(this.openEffectSlot):this.renderCategory(e)}
          </div>
        </div>
      </div>
    `}renderSlotStrip(e){let t=e===`effects`?this.openEffectSlot:null,n=e=>e?E(e):g(`inventory.slot_default`),r=(e,t,n,r,i=!1)=>v`<button
        type="button"
        data-map-slot=${e}
        aria-pressed=${r?`true`:`false`}
        title=${i?g(`inventory.map_not_on_map`):``}
        class="flex min-h-11 min-w-0 flex-col rounded-md border px-2 py-1 text-left transition-colors ${i?`border-dashed`:``} ${r?`border-sky-400 bg-white/10 ring-1 ring-sky-400`:this.mapHover===e?`border-white/15 bg-white/10`:`border-white/15 hover:bg-white/10`}"
        @click=${()=>this.pickMapPart(e)}
        @mouseenter=${()=>this.mapHover=e}
        @mouseleave=${()=>this.mapHover=null}
        @focus=${()=>this.mapHover=e}
        @blur=${()=>this.mapHover=null}
      >
        <span class="truncate text-[11px] leading-4 text-white/60"
          >${t}</span
        >
        <span class="truncate text-xs font-semibold leading-4 text-white"
          >${n}</span
        >
      </button>`,i=(e,i=!1)=>r(e,g(`inventory.effect_slot.${e}`),n(this.equippedEffectIn(e)),t===e,i);return v`<div data-map-slots class="flex flex-col gap-2">
      <div class="grid grid-cols-3 gap-1.5">
        ${r(`skin`,g(`inventory.slot_skin`),n(this.equippedSkin()),e===`skins`)}
        ${r(`flag`,g(`inventory.slot_flag`),n(this.equippedFlag()),e===`flags`)}
        ${r(`crown`,g(`inventory.slot_crown`),n(this.equippedCrown()),e===`crowns`)}
        ${[`transportShipTrail`,`warship`,`nukeTrail`,`atom`,`structures`,`train`,`railroad`].map(e=>i(e))}
        ${i(`hydro`,!0)} ${i(`mirvWarhead`,!0)}
      </div>
    </div>`}renderUndo(){let e=this.undoLooks.length;return v`<button
      type="button"
      data-inventory-undo
      ?disabled=${e===0}
      class="flex min-h-11 items-center gap-1.5 md:min-h-9 rounded-lg border px-3 text-xs font-bold ${e===0?`cursor-default border-white/5 text-white/30`:`border-white/20 text-white hover:bg-white/10`}"
      @click=${()=>this.undoLastChange()}
    >
      <svg
        viewBox="0 0 24 24"
        class="h-4 w-4"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M9 14 4 9l5-5"></path>
        <path d="M4 9h10a6 6 0 0 1 0 12h-3"></path>
      </svg>
      ${e===0?g(`inventory.undo`):g(`inventory.undo_count`,{count:e})}
    </button>`}renderEffect(e){return v`<div class="flex flex-col">
      ${this.renderItemsHeader(g(`inventory.effect_slot.${e}`),this.ownedCount({slot:e}),this.equippedEffectIn(e)===null,()=>this.useDefaultEffect(e))}
      ${this.renderGrid(`effects`,{slot:e})}
    </div>`}open(e){let t=this.modalConfig().tabs??[],n=(typeof e?.tab==`string`&&t.some(t=>t.key===e.tab)?e.tab:null)??(this.activeTab||t[0]?.key);super.open({...e,...n?{tab:n}:{}})}async onOpen(){if(this.ownershipState===`loading`||this.cosmetics===null&&!this.loadFailed){await this.loadInventory();return}this.updateFromSettings();let e=this.endedSaleToRefetch();e===null?ee():(this.refetchedForSaleEnd=e,oe()),await this.refreshCatalog()}async refreshCatalog(){let e=this.catalogChangeSeq,t=await this.loadCatalog().catch(()=>null);t&&this.isModalOpen&&e===this.catalogChangeSeq&&(this.setCatalogue(t),this.catalogFetchedAt=Date.now(),this.priceEpoch++)}salePromotions(){return this.resolvedItems().map(e=>e.cosmetic).filter(e=>e?.promotion!==void 0)}endedSaleToRefetch(){let e=Date.now(),t=null;for(let n of this.salePromotions()){let r=C(n);r===null||r>e||r<=this.catalogFetchedAt||(t===null||r>t)&&(t=r)}return t!==null&&t!==this.refetchedForSaleEnd?t:null}updated(e){super.updated(e),this.scheduleSaleEnd()}scheduleSaleEnd(){if(this.clearSaleEndTimer(),!this.isModalOpen||this.cosmetics===null)return;let e=Date.now(),t=1/0;for(let n of this.salePromotions()){let r=C(n);r!==null&&r>e&&r<t&&(t=r)}!Number.isFinite(t)||t-e>2**31-1||(this.saleEndTimer=setTimeout(()=>{this.saleEndTimer=null,this.priceEpoch++,this.refetchedForSaleEnd=t,oe(),this.refreshCatalog()},t-e+1))}clearSaleEndTimer(){this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null}onClose(){this.cardGuard!==null&&(this.cardGuard.resolve(!1),this.cardGuard=null),this.cardEditor.settle(),this.clearSaleEndTimer(),this.clearStatus(),this.search=``,this.previewingCosmetic=null,this.openEffectSlot=Y[0],this.undoLooks=[],this.pages.reset()}onTabEnter(e){this.search=``,ft.includes(e)&&(this.lastInGameTab=e)}openStore(e){this.leaveThen(()=>{this.close(),window.location.hash=e===void 0?`modal=store&tab=cosmetics&from=inventory`:e===`card`?`modal=store&tab=cosmetics&sub=card&from=inventory`:`modal=store&tab=cosmetics&item=${encodeURIComponent(e)}&from=inventory`})}openStoreAt(e){this.leaveThen(()=>{this.close(),window.location.hash=`modal=store&${pt[e]}&from=inventory`})}topUp(e){e.preventDefault();let{remember:t}=e.detail;this.leaveThen(()=>{t(),this.close(),window.location.hash=`modal=store&tab=packs&from=inventory`})}hasCardChanges(){return this.activeTab===Z&&this.cardEditor.changeCount()>0}confirmLeaveCard(){return this.hasCardChanges()?this.cardGuard===null?new Promise(e=>{let t=this.cardEditor.saveState===`saving`;this.cardGuard={resolve:e,saving:t},t&&this.afterBarSave()}):Promise.resolve(!1):Promise.resolve(!0)}async afterBarSave(){let e=this.cardGuard;e!==null&&(await this.cardEditor.whenSaved(),this.cardGuard?.resolve===e.resolve&&(this.cardEditor.changeCount()===0?(this.cardGuard=null,e.resolve(!0)):this.cardGuard={...e,saving:!1}))}leaveThen(e){this.hasCardChanges()?this.confirmLeaveCard().then(t=>{t&&e()}):e()}async chooseCardGuard(e){let t=this.cardGuard;if(t===null||t.saving)return;if(e===`keep`){this.cardGuard=null,t.resolve(!1);return}if(e===`discard`){this.cardEditor.discard(),this.cardGuard=null,t.resolve(!0);return}this.cardGuard={...t,saving:!0};let n=await this.cardEditor.save();this.cardGuard?.resolve===t.resolve&&(this.cardGuard=null),t.resolve(n)}renderCardGuard(){let e=this.cardGuard;if(e===null)return S;let t=this.cardEditor.changes();return v`<card-unsaved-dialog
      .count=${t.length}
      .lines=${t.map(e=>at(this.cosmetics,e))}
      .canSave=${e.saving||this.cardEditor.canSave()}
      .buyFirst=${this.cardEditor.unownedInChanges().length>0}
      .saving=${e.saving}
      .onChoose=${e=>void this.chooseCardGuard(e)}
    ></card-unsaved-dialog>`}confirmBeforeClose(){return this.confirmLeaveCard()}confirmRouteLeave(){return this.isModalOpen?this.confirmLeaveCard():Promise.resolve(!0)}setActiveTab(e){e===Z||this.activeTab!==Z?super.setActiveTab(e):this.hasCardChanges()?this.confirmLeaveCard().then(t=>{t?super.setActiveTab(e):ke.syncTab(this.routerName,Z)}):super.setActiveTab(e)}lookNow(){return this.userSettings.captureLoadout(this.userSettings.getActiveLoadout()??``)}recordingLook(e){let t=this.lookNow();e();let n=this.lookNow();t.name===n.name&&Q(t,n)||(this.undoLooks=[...this.undoLooks.slice(-29),t])}undoLastChange(){let e=this.undoLooks[this.undoLooks.length-1];e!==void 0&&(this.undoLooks=this.undoLooks.slice(0,-1),this.userSettings.applyLook(e),this.userSettings.setActiveLoadout(e.name===``?null:e.name),this.showMessage(g(`inventory.undone`)),this.updateFromSettings())}equip(e,t){let n=!1;this.recordingLook(()=>{n=this.applyEquip(e,t)}),n&&(this.showMessage(g(`inventory.item_equipped`,{name:me(e)})),this.updateFromSettings())}applyEquip(e,t){switch(e.type){case`pattern`:case`skin`:this.userSettings.setSelectedPatternName(d(e));break;case`flag`:this.userSettings.setFlag(e.key);break;case`crown`:this.userSettings.setSelectedCrownName(e.cosmetic?.name??void 0);break;case`effect`:{let n=t??this.effectSlotFor(e);if(n===null||e.cosmetic===null)return!1;this.userSettings.setSelectedEffectName(n,e.cosmetic.name);break}default:return!1}return!0}useDefault(e){this.recordingLook(()=>{e===`skins`?this.userSettings.setSelectedPatternName(void 0):e===`flags`?this.userSettings.clearFlag(!0):this.userSettings.setSelectedCrownName(void 0)}),this.updateFromSettings()}useDefaultEffect(e){this.recordingLook(()=>this.userSettings.setSelectedEffectName(e,void 0)),this.updateFromSettings()}clearStatus(){this.statusTimer!==null&&clearTimeout(this.statusTimer),this.statusTimer=null,this.statusMessage=``}showMessage(e){window.matchMedia?.(`(max-width: 767px)`).matches?(this.statusMessage=e,this.statusTimer!==null&&clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{this.statusTimer=null,this.statusMessage=``},2e3)):window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e,duration:2e3}}))}async refresh(){this.requestUpdate()}};h([_()],$.prototype,`search`,void 0),h([_()],$.prototype,`isLoading`,void 0),h([_()],$.prototype,`loadFailed`,void 0),h([_()],$.prototype,`ownershipState`,void 0),h([_()],$.prototype,`previewingCosmetic`,void 0),h([_()],$.prototype,`openEffectSlot`,void 0),h([_()],$.prototype,`mapHover`,void 0),h([_()],$.prototype,`mapLookFailed`,void 0),h([_()],$.prototype,`undoLooks`,void 0),h([_()],$.prototype,`priceEpoch`,void 0),h([_()],$.prototype,`statusMessage`,void 0),h([_()],$.prototype,`cardGuard`,void 0),$=h([e(`inventory-modal`)],$);export{$ as InventoryModal};