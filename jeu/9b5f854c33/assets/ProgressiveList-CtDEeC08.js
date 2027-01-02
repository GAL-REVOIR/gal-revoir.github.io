const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ColourSetOfferDialog-B-Z_NPjz.js","./index-TpVpnCcU.js","./rolldown-runtime-DRW34idl.js","./vendor-BC4nIBJN.js","./index-a2NKsp7L.css","./CapIcon-CPLp0mG-.js","./PlutoniumIcon-qFs_MVY_.js"])))=>i.map(i=>d[i]);
import{$s as e,Fo as t,Io as n,Qs as r,Vc as i,Xa as a,Ys as o,Zl as s,Zs as c,ac as l,ec as u,ko as d,nc as f}from"./index-TpVpnCcU.js";import"./PlayerCard-5RbcAAIM.js";import{n as p,t as m}from"./CosmeticPreview-CfIXUmn_.js";var h=36e5,g=class extends u{constructor(...e){super(...e),this.palettes={},this.loaded=null,this.tick=null,this.generation=0,this.reload=()=>{let e=++this.generation;t().then(t=>{e===this.generation&&(this.loaded=t)})}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.reload),this.reload(),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this.reload),this.clearTick()}clearTick(){this.tick!==null&&clearTimeout(this.tick),this.tick=null}offer(){return!this.pattern||this.loaded===null?null:n(this.loaded.offers,this.pattern.name,this.loaded.flares)}async open(e){e.stopPropagation();let t=this.offer(),n=this.loaded?.publicId??null;if(t===null||n===null){this.requestUpdate();return}let{showColourSetOffer:r}=await a(async()=>{let{showColourSetOffer:e}=await import(`./ColourSetOfferDialog-B-Z_NPjz.js`);return{showColourSetOffer:e}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url);await r(t,this.pattern,this.palettes,n)===`bought`&&(i(),window.location.reload())}updated(){if(this.clearTick(),!this.isConnected)return;let e=this.offer();if(e===null)return;let t=e.expiresAt-Date.now();this.tick=setTimeout(()=>this.requestUpdate(),t%h||h)}render(){let e=this.offer();if(e===null)return f;let t=Math.max(1,Math.ceil((e.expiresAt-Date.now())/h));return l`<button
      type="button"
      data-colour-set-badge
      class="mt-2 flex min-h-9 w-full items-center justify-center rounded-lg border border-amber-400/60 bg-amber-400/15 px-2 py-1 text-center text-xs font-bold text-amber-200 hover:bg-amber-400/25"
      @click=${e=>void this.open(e)}
    >
      ${s(`store.colour_set.badge`,{hours:t})}
    </button>`}};o([r({attribute:!1})],g.prototype,`pattern`,void 0),o([r({attribute:!1})],g.prototype,`palettes`,void 0),o([c()],g.prototype,`loaded`,void 0),g=o([e(`colour-set-offer-badge`)],g);var _={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`},v=class extends u{constructor(...e){super(...e),this.entry=null,this.view=null,this.note=``,this.returnFocusTo=null,this.onKeyDown=e=>{if(e.key===`Tab`){let t=[...this.querySelectorAll(`[role='dialog'] button:not([disabled])`)];if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&a||(e.preventDefault(),n.focus())}else e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),this.onClose?.())}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-card-preview-close]`)?.focus()}render(){let e=this.entry;if(e===null||this.view===null)return f;let t=d(e.type,e.item),n=String(e.item.rarity);return l`<div
      class="fixed inset-0 z-[10000] flex items-center justify-center p-4"
    >
      <div
        data-card-preview-backdrop
        class="absolute inset-0 bg-black/80"
        @click=${()=>this.onClose?.()}
      ></div>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-item-preview-title"
        class="relative flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900 p-4 text-white shadow-2xl sm:p-6"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col">
            <span
              class="text-[11px] font-black uppercase tracking-wider ${_[n]??_.common}"
              >${s(`cosmetics.${n}`)} ·
              ${s(`win_modal.loadout_type_${e.type}`)}</span
            >
            <h2
              id="card-item-preview-title"
              class="truncate text-xl font-black text-white"
            >
              ${t}
            </h2>
          </div>
          <button
            type="button"
            data-card-preview-close
            aria-label=${s(`inventory_card.preview_close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white hover:bg-white/10"
            @click=${()=>this.onClose?.()}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <player-card
          size="account"
          animated
          class="block w-full"
          .view=${this.view}
        ></player-card>
        ${this.note?l`<p class="text-xs text-white/60">${this.note}</p>`:f}
      </div>
    </div>`}};o([r({attribute:!1})],v.prototype,`entry`,void 0),o([r({attribute:!1})],v.prototype,`view`,void 0),o([r({type:String})],v.prototype,`note`,void 0),o([r({attribute:!1})],v.prototype,`onClose`,void 0),v=o([e(`card-item-preview`)],v);var y=24,b=class{constructor(e,t=y){this.host=e,this.pageSize=t,this.lists=new Map,this.watched=new Map,e.addController(this)}page(e,t,n){if(!m())return{items:n,more:f};let r=this.lists.get(e);return(r===void 0||r.key!==t)&&(r={key:t,limit:this.pageSize},this.lists.set(e,r)),n.length<=r.limit?{items:n,more:f}:{items:n.slice(0,r.limit),more:l`<div
        aria-hidden="true"
        data-progressive-sentinel=${e}
        class="col-span-full h-px"
      ></div>`}}hostUpdated(){for(let e of this.lists.keys()){let t=this.host.renderRoot.querySelector(`[data-progressive-sentinel="${e}"]`),n=this.lists.get(e),r=this.watched.get(e);if(r?.element===t&&r.state===n&&r.limit===n.limit||(r?.stop(),this.watched.delete(e),t===null))continue;let i=n.limit;this.watched.set(e,{element:t,state:n,limit:i,stop:p(t,t=>{t&&n===this.lists.get(e)&&n.limit===i&&(n.limit+=this.pageSize,this.host.requestUpdate())})})}}reset(){this.lists.clear(),this.stopWatching()}hostDisconnected(){this.stopWatching()}stopWatching(){for(let e of this.watched.values())e.stop();this.watched.clear()}};export{b as t};