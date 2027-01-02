import{$s as e,Qs as t,So as n,Ys as r,Zl as i,ac as a,ec as o,fo as s,nc as c,xo as l}from"./index-TpVpnCcU.js";import{n as u}from"./StripeInline-BG7UUT_b.js";import{a as d}from"./PlayerCard-5RbcAAIM.js";import"./CosmeticCard-DeYrMrOU.js";import"./CosmeticPreview-CfIXUmn_.js";import{t as f}from"./CosmeticPreviewBubble-C1PisFTk.js";import"./PlutoniumIcon-qFs_MVY_.js";function p(e){let t=t=>e.items.find(e=>e.type===t);return{background:t(`cardBackground`),title:t(`cardTitle`)}}function m(e,t,n,r){let{background:i,title:a}=p(e);return d({username:n,clanTag:null,badge:r,card:{background:i?.cosmetic?.name,title:a?.cosmetic?.name,trackers:[]}},t)}var h=class extends o{constructor(...e){super(...e),this.cardView=null,this.actionContent=c,this.previewable=!0}createRenderRoot(){return this}openPreview(e){this.dispatchEvent(new CustomEvent(`open-cosmetic-preview`,{bubbles:!0,composed:!0,detail:e}))}renderTile(e,t,r){let i=a`<div
        data-starter-art
        aria-hidden="true"
        class="flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/5 p-1.5"
      >
        ${e}
      </div>
      <span
        data-starter-label
        class="w-full px-1 py-2 text-center text-sm font-bold capitalize leading-tight text-white"
        >${t}</span
      >`,o=`flex h-full min-w-0 flex-col items-center justify-start rounded-xl border p-2`,s=r?n(r):`common`;return r&&this.previewable&&f(r)?a`<button
          type="button"
          data-starter-tile=${r.key}
          data-cosmetic-shell
          data-cosmetic-rarity=${s}
          class="${o} cursor-pointer outline-none transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/60"
          @click=${()=>this.openPreview(r)}
        >
          ${i}
        </button>`:a`<div
          data-starter-tile=${r?.key??`plutonium`}
          data-cosmetic-shell
          data-cosmetic-rarity=${s}
          class=${o}
        >
          ${i}
        </div>`}renderItem(e){return this.renderTile(a`<cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>`,l(e),e)}renderPlutonium(){return this.renderTile(a`<plutonium-icon .size=${56}></plutonium-icon>`,i(`store.starter_pack_plutonium`,{amount:this.view.pack.amount.toLocaleString()}))}priceBesideButton(){let e=this.view.pack.product?.price;return e!==void 0&&this.view.state===`buyable`&&u()&&s(e)!==null?e:null}renderBuyArea(){let e=this.view.state===`buyable`,t=this.view.pack.percentOff,n=this.priceBesideButton();return a`<div
      data-starter-buy
      class="flex min-w-0 flex-col gap-3 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-center"
    >
      ${e&&t!==void 0?a`<p data-starter-discount class="text-sm text-dawn-blue">
              <span class="block text-4xl font-black leading-tight text-white"
                >${i(`store.starter_pack_percent_off`,{percent:t})}</span
              >
              ${i(`store.starter_pack_compared`)}
            </p>`:c}
      ${n===null?c:a`<span
              data-pack-price
              class="text-3xl font-black leading-none text-white"
              >${n}</span
            >`}
      <div
        data-starter-action
        class="w-full [&_.purchase-sparkle-btn]:min-h-14 [&_.purchase-sparkle-btn]:text-2xl [&_.purchase-btn-wrap]:mt-0"
      >
        ${this.actionContent}
      </div>
      ${e?a`<p class="text-sm text-dawn-blue">
              ${i(`store.starter_pack_once`)}
            </p>`:c}
    </div>`}render(){let{pack:e,items:t}=this.view,{background:n,title:r}=p(this.view),o=t.filter(e=>e!==n&&e!==r);return a`<section
      aria-label=${e.displayName}
      class="mx-3 mt-3 grid grid-cols-1 gap-4 rounded-xl border border-aquarius/50 bg-gradient-to-br from-deep-navy via-deep-navy to-malibu-blue/50 p-4 shadow-[0_0_28px_rgba(63,169,245,0.25)] sm:grid-cols-[minmax(0,1fr)_minmax(11rem,15rem)] sm:gap-x-6 sm:p-5"
    >
      <div class="flex min-w-0 flex-col gap-1">
        <span
          class="text-xs font-black uppercase tracking-widest text-aquarius sm:text-sm"
          >${i(`store.starter_pack`)}</span
        >
        <h3 class="text-xl font-black leading-tight text-white sm:text-2xl">
          ${e.displayName}
        </h3>
        ${n||r?a`<player-card
                class="mt-2 block w-full"
                .view=${this.cardView}
              ></player-card>`:c}
      </div>
      ${this.renderBuyArea()}
      <div
        data-starter-items
        class="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-4"
      >
        ${o.map(e=>this.renderItem(e))} ${this.renderPlutonium()}
      </div>
    </section>`}};r([t({attribute:!1})],h.prototype,`view`,void 0),r([t({attribute:!1})],h.prototype,`cardView`,void 0),r([t({attribute:!1})],h.prototype,`actionContent`,void 0),r([t({attribute:!1})],h.prototype,`previewable`,void 0),h=r([e(`starter-pack-card`)],h);export{h as StarterPackCard,m as starterPackCardView};