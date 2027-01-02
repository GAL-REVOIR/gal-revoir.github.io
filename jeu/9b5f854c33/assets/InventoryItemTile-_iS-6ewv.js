import{$s as e,Qs as t,So as n,Ya as r,Ys as i,Zl as a,ac as o,ec as s,nc as c,ro as l,wo as u,xo as d}from"./index-TpVpnCcU.js";import"./CapIcon-CPLp0mG-.js";import{n as f}from"./CosmeticPreviewBubble-C1PisFTk.js";import"./CosmeticPreview-CfIXUmn_.js";import{t as p}from"./CurrencyDisplay-Zco4ujY8.js";import"./PlutoniumIcon-qFs_MVY_.js";function m(e){let t=e.cosmetic?.unlockSource;return typeof t?.label==`string`&&t.label!==``?t.label:null}function h(e,t){return e.relationship===`owned`?t?`equipped`:`owned`:m(e)===null?e.relationship===`purchasable`?`forSale`:null:`earned`}var g={legendary:0,oneofone:0,epic:1,rare:2,uncommon:3,common:4},_={equipped:0,unsaved:0,owned:1,forSale:2,earned:2};function v(e,t){return _[e.state]-_[t.state]||(g[n(e.resolved)]??4)-(g[n(t.resolved)]??4)}var y=o`<svg
  aria-hidden="true"
  viewBox="0 0 16 16"
  class="h-3 w-3 shrink-0 fill-current"
>
  <path
    d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm2 0h4V5a2 2 0 1 0-4 0v2Z"
  />
</svg>`,b=0,x={common:`border-white/15`,uncommon:`border-green-400/40`,rare:`border-sky-400/40`,epic:`border-purple-400/40`,legendary:`border-orange-400/45`,oneofone:`border-orange-400/45`},S={uncommon:`bg-green-400`,rare:`bg-sky-400`,epic:`bg-purple-400`,legendary:`bg-orange-400`,oneofone:`bg-orange-400`},C={common:`rgba(255,255,255,0.03)`,uncommon:`rgba(74,222,128,0.08)`,rare:`rgba(56,189,248,0.1)`,epic:`rgba(192,132,252,0.1)`,legendary:`rgba(251,146,60,0.12)`,oneofone:`rgba(251,146,60,0.12)`},w={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`,oneofone:`text-orange-300`},T=class extends s{constructor(...e){super(...e),this.state=`owned`,this.variants=[],this.activeVariantKey=null,this.free=!1,this.ownedOnly=!1,this.priceEpoch=0,this.note=null,this.artwork=null,this.onPreview=null,this.footerAction=null,this.tileId=`inventory-tile-${++b}`}createRenderRoot(){return this}get active(){return this.variants.find(e=>e.key===this.activeVariantKey)??this.resolved}updated(){this.dataset.itemState=this.state}renderPrice(e,t){let n=e===`hard`;return o`<span
      data-tile-price=${e}
      class="flex min-h-7 items-center justify-center gap-1 rounded-md border px-1.5 text-xs font-bold ${n?`border-emerald-500/40 bg-emerald-500/10 text-emerald-300`:`border-orange-500/40 bg-orange-500/10 text-orange-300`}"
    >
      ${n?o`<plutonium-icon .size=${14}></plutonium-icon>`:o`<cap-icon .size=${14}></cap-icon>`}
      <span class="sr-only"
        >${a(n?`inventory.price_hard`:`inventory.price_soft`)}</span
      >
      <span>${p(t.price)??t.price}</span>
      ${t.listPrice===null?c:o`<s data-tile-list-price class="font-semibold opacity-60"
              ><span class="sr-only">${a(`store.sale_was`)} </span
              >${p(t.listPrice)??t.listPrice}</s
            >`}
    </span>`}renderFooter(e){if(this.note){let e=this.state===`equipped`?`text-sky-300`:this.state===`unsaved`?`border border-dashed border-white bg-black/30 text-white`:`bg-white/10 text-white/80`;return o`<span
        data-tile-footer
        class="flex min-h-7 items-center justify-center gap-1 rounded-md px-2 text-center text-xs font-bold ${e}"
        >${this.state===`equipped`?o`<span aria-hidden="true">✓</span>`:c}${this.note}</span
      >`}switch(this.state){case`equipped`:return o`<span data-tile-footer class="sr-only"
          >${a(`inventory.equipped`)}</span
        >`;case`unsaved`:return o`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center rounded-md border border-dashed border-white bg-black/30 px-2 text-xs font-bold text-white"
          >${a(`inventory.state_unsaved`)}</span
        >`;case`owned`:return this.ownedOnly?o`<span data-tile-footer class="sr-only"
            >${a(this.free?`inventory.free`:`inventory.state_owned`)}</span
          >`:o`<span
          data-tile-footer
          class="flex min-h-7 items-center justify-center px-2 text-xs font-semibold text-white/60"
          >${a(this.free?`inventory.free`:`inventory.state_owned`)}</span
        >`;case`earned`:return o`<span
          data-tile-footer
          data-tile-unlock
          class="flex min-h-7 items-center justify-center gap-1 rounded-md border border-dashed border-white/40 px-2 text-center text-xs font-semibold text-white/80"
          >${y}<span class="sr-only"
            >${a(`inventory.earned_only`)} </span
          >${m(e)??``}</span
        >`;case`forSale`:{let t=e.cosmetic,n=t?l(t,`hard`):null,r=t?l(t,`soft`):null,i=n?.saleLabel??r?.saleLabel??null;return o`<span data-tile-footer class="flex flex-col gap-1">
          ${i?o`<span
                  data-tile-sale-label
                  class="truncate text-center text-xs font-bold uppercase tracking-wide text-white"
                  >${i}</span
                >`:c}
          <span class="flex flex-wrap justify-center gap-1">
            ${n?this.renderPrice(`hard`,n):c}
            ${r?this.renderPrice(`soft`,r):c}
          </span>
        </span>`}}}renderSwatches(){let e=this.variants.filter(e=>e.colorPalette!==null||e.type===`pattern`&&e.cosmetic!==null);if(e.length<2)return c;let t=this.active.key;return o`<div
      data-tile-swatches
      class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex aspect-[4/3] items-end justify-start pb-1 pl-1"
    >
      <div
        class="pointer-events-auto flex flex-wrap justify-center gap-1 rounded-full bg-black/65 px-2.5 py-1.5"
      >
        ${e.map(e=>{let n=e.colorPalette,i=n?r(`territory_patterns.color_palette`,n.name):a(`territory_patterns.pattern.default`),s=n?.primaryColor??`#ffffff`,c=n?.secondaryColor??`#000000`,l=e.key===t;return o`<button
            type="button"
            data-variant-key=${e.key}
            title=${i}
            aria-label=${i}
            aria-pressed=${l?`true`:`false`}
            class="-m-2 flex h-11 w-11 items-center justify-center rounded-full"
            @click=${t=>{t.stopPropagation(),this.onVariantActivate?.(e)}}
          >
            <span
              aria-hidden="true"
              class="h-4 w-4 rounded-full border border-white/30 ${l?`ring-2 ring-white`:``}"
              style="background:${s};box-shadow:inset -6px -6px 0 ${c}"
            ></span>
          </button>`})}
      </div>
    </div>`}renderExtras(e){if(this.onPreview){let t=this.onPreview;return o`<div
        data-tile-extras
        class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex justify-end"
      >
        <button
          type="button"
          data-tile-preview
          aria-label=${a(`inventory_card.preview`,{name:d(e)})}
          title=${a(`inventory_card.preview`,{name:d(e)})}
          class="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white hover:bg-black/80 md:h-8 md:w-8"
          @click=${e=>{e.stopPropagation(),t()}}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="h-4 w-4 fill-current"
          >
            <path
              d="M2 2h5v2H4v3H2V2Zm7 0h5v5h-2V4H9V2ZM2 9h2v3h3v2H2V9Zm10 0h2v5H9v-2h3V9Z"
            />
          </svg>
        </button>
      </div>`}if(e.cosmetic===null||this.artwork!==null)return c;let t=e.cosmetic;return o`<div
      data-tile-extras
      class="pointer-events-none absolute left-2.5 right-2.5 top-2.5 aspect-[4/3]"
    >
      <cosmetic-info
        .artist=${t.artist}
        .aiDisclosed=${t.aiDisclosed}
        .rarity=${n(e)}
        .colorPalette=${e.colorPalette?.name}
      ></cosmetic-info>
      <cosmetic-preview-bubble
        class="pointer-events-auto"
        .resolved=${e}
      ></cosmetic-preview-bubble>
    </div>`}render(){if(!this.resolved)return c;let e=this.active,t=n(e),r=d(e),i=this.state===`equipped`;return o`<div
      data-tile-shell
      data-tile-rarity-tier=${t}
      class="relative flex h-full flex-col overflow-visible rounded-xl border ${i?`border-sky-400 ring-1 ring-sky-400`:x[t]??x.common} ${this.state===`unsaved`?`outline-2 outline-dashed outline-white outline-offset-2`:``}"
      style="background: linear-gradient(to bottom, ${C[t]??C.common}, transparent 70%), rgb(17,17,22)"
    >
      ${S[t]?o`<span
              aria-hidden="true"
              class="pointer-events-none absolute inset-x-3 top-0 h-[3px] rounded-b-full ${S[t]}"
            ></span>`:c}
      ${i?o`<span
              data-tile-check
              aria-hidden="true"
              class="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-black text-white ring-2 ring-slate-950"
              >✓</span
            >`:c}
      <button
        type="button"
        data-tile-main
        aria-label=${r}
        aria-describedby="${this.tileId}-rarity ${this.tileId}-state"
        aria-pressed=${i?`true`:`false`}
        class="flex flex-1 flex-col gap-1.5 rounded-xl p-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        @click=${()=>this.onActivate?.(e)}
      >
        <div
          class="@container relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-black/30 p-1"
        >
          ${this.artwork??o`<cosmetic-preview .resolved=${e}></cosmetic-preview>`}
          ${f(e)}
        </div>
        <span
          data-tile-rarity
          id="${this.tileId}-rarity"
          class="truncate text-[11px] font-black uppercase tracking-wider ${w[t]??w.common}"
          >${u(e)}</span
        >
        <span
          data-tile-name
          class="line-clamp-2 text-sm font-bold capitalize leading-tight text-white"
          >${r}</span
        >
        <span id="${this.tileId}-state" class="mt-auto"
          >${this.renderFooter(e)}</span
        >
      </button>
      ${this.renderExtras(e)} ${this.renderSwatches()}
      ${this.footerAction??c}
    </div>`}};i([t({attribute:!1})],T.prototype,`resolved`,void 0),i([t({type:String})],T.prototype,`state`,void 0),i([t({attribute:!1})],T.prototype,`variants`,void 0),i([t({type:String})],T.prototype,`activeVariantKey`,void 0),i([t({type:Boolean})],T.prototype,`free`,void 0),i([t({type:Boolean})],T.prototype,`ownedOnly`,void 0),i([t({type:Number})],T.prototype,`priceEpoch`,void 0),i([t({type:String})],T.prototype,`note`,void 0),i([t({attribute:!1})],T.prototype,`artwork`,void 0),i([t({attribute:!1})],T.prototype,`onPreview`,void 0),i([t({attribute:!1})],T.prototype,`footerAction`,void 0),i([t({attribute:!1})],T.prototype,`onActivate`,void 0),i([t({attribute:!1})],T.prototype,`onVariantActivate`,void 0),T=i([e(`inventory-item-tile`)],T);export{m as i,v as n,h as r,y as t};