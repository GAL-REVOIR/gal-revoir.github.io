import{$i as e,Ba as t,Bn as n,Gr as r,Ho as i,Hr as a,In as o,Ji as s,Jn as c,Js as l,Ki as u,Ln as d,Lr as ee,No as f,Nr as p,Qi as m,Rn as te,Rr as ne,Ua as re,Ur as ie,Vo as h,Vr as ae,Wr as g,Xi as _,Xr as oe,Yi as se,Ys as ce,Zi as v,Zr as y,_i as le,a as ue,ac as b,bi as de,ci as fe,do as pe,ea as me,fo as he,fs as x,gc as ge,gi as _e,i as ve,ia as S,ic as C,li as ye,mc as be,mo as xe,n as Se,nc as Ce,oi as we,qi as Te,qr as w,r as Ee,ri as T,si as De,so as Oe,t as ke,ta as E,ti as Ae,ui as je,uo as Me,vi as D,yi as Ne,zr as Pe}from"./index-CZPlNBPI.js";import{t as O}from"./PlayerCard-C0AMD4Dj.js";import{c as k,l as Fe}from"./CosmeticPreview-i-TG4X7d.js";import"./PlutoniumIcon-C2ax7jMJ.js";import"./CurrencyDisplay-Bj0unF82.js";import{t as A}from"./LeaderboardTribeTable-Dh-5GRI0.js";import{i as Ie,n as Le,o as Re,t as j}from"./StoreTracking-BbiWVAT-.js";import{n as M,t as N}from"./PurchaseButton-CqonhPbX.js";import"./InsufficientCurrencyDialog-BkNXqt7Y.js";import{t as P}from"./ProgressiveList-B_QhqdGk.js";var F={kind:`tab`,tab:`cosmetics`,subTab:`card`},ze=le.map(e=>[_e[e],e]),Be=1904;function Ve(e){return`unlockSource`in e&&e.unlockSource?!1:(e.priceHard??0)>0||(e.priceSoft??0)>0}function I(e){let t=[];for(let[n,r]of ze){let i=e?.[n]??{};for(let e of Object.values(i))Ve(e)&&de(r,e)&&t.push({type:r,item:e})}return t}var L=class extends e{constructor(...e){super(...e),this.cosmetics=null,this.flares=[],this.tracker=null,this.requestedItem=null,this.username=``,this.badge=null,this.selected=null,this.previewing=null}createRenderRoot(){return this}willUpdate(e){e.has(`requestedItem`)&&this.requestedItem===null&&(this.selected=null)}updated(){this.showRequested();let e=this.tracker;if(e!==null){for(let t of this.querySelectorAll(`[data-card-store-item]`))e.observe(t,t.dataset.cardStoreItem,F);e.releaseDetached()}}showRequested(){let e=this.requestedItem;if(e===null||e===this.selected)return;let t=[...this.querySelectorAll(`[data-card-store-item]`)].find(t=>t.dataset.cardStoreItem===e);t!==void 0&&(this.selected=e,t.scrollIntoView({block:`center`}),this.updateComplete.then(async()=>{await t.querySelector(`purchase-button`)?.updateComplete,t.scrollIntoView({block:`center`}),t.querySelector(`purchase-button button:not([disabled])`)?.focus({preventScroll:!0})}),this.dispatchEvent(new CustomEvent(`requested-item-shown`,{bubbles:!0,composed:!0})))}buy(e,t,n){return this.tracker?.click(`${e}:${t.name}`,F),w({type:e,cosmetic:t,colorPalette:null,relationship:`purchasable`,key:`${e}:${t.name}`},n,F)}preview(e,t){return e===`cardBackground`||e===`cardTitle`?S`<player-card
        size="thumb"
        .view=${O({username:``,clanTag:null,badge:null,card:{background:e===`cardBackground`?t.name:void 0,title:e===`cardTitle`?t.name:void 0,trackers:[]}},this.cosmetics)}
      ></player-card>`:S`<div
      class="grid h-16 w-40 place-items-center rounded-lg bg-black/30 px-2 text-center text-sm font-bold"
    >
      ${D(e,t)}
    </div>`}previewView(e,t){return O({username:this.username,clanTag:null,badge:this.badge,card:{background:e===`cardBackground`?t.name:void 0,title:e===`cardTitle`?t.name:void 0,trackers:e===`cardTracker`?[{stat:t.stat,value:Be}]:[]}},this.cosmetics)}closePreview(){this.previewing=null}renderPreview(){let e=this.previewing;return e===null?E:S`<card-item-preview
      .entry=${e}
      .view=${this.previewView(e.type,e.item)}
      .note=${e.type===`cardTracker`?t(`inventory_card.preview_sample`):``}
      .onClose=${()=>this.previewing=null}
    ></card-item-preview>`}render(){let e=I(this.cosmetics);if(e.length===0)return S`<p class="p-6 text-center text-white/60">
        ${t(`store.no_card_items`)}
      </p>`;let n=new Set(this.flares),r=ge(this.flares);return S`<div class="flex flex-wrap justify-center gap-3 p-3">
      ${e.map(({type:e,item:i})=>{let a=`${e}:${i.name}`,o=this.selected===a;return S`<div
          data-card-store-item=${a}
          data-cosmetic-shell
          data-cosmetic-rarity=${String(i.rarity)}
          ?data-card-store-selected=${o}
          class="flex w-44 flex-col gap-1.5 rounded-xl border-2 p-2 text-white ${o?`ring-4 ring-sky-400 ring-offset-2 ring-offset-black`:``}"
        >
          <button
            type="button"
            data-card-store-preview
            aria-label=${t(`inventory_card.preview`,{name:D(e,i)})}
            class="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            @click=${()=>this.previewing={type:e,item:i}}
          >
            ${this.preview(e,i)}
          </button>
          <span
            class="text-[10px] font-bold uppercase tracking-wider text-white/50"
            >${t(`win_modal.loadout_type_${e}`)}</span
          >
          <span class="truncate text-sm font-bold"
            >${D(e,i)}</span
          >
          ${!r&&(e===`cardTitle`||e===`cardTracker`)?S`<span
                  data-card-store-needs-card
                  class="text-[11px] font-bold text-amber-300"
                  >${t(`store.card_item_needs_background`)}</span
                >`:E}
          ${n.has(a)?S`<span
                  class="rounded-md bg-white/10 py-1 text-center text-xs font-bold"
                  >${t(`my_card.owned`)}</span
                >`:S`<purchase-button
                  .priceHard=${i.priceHard??null}
                  .priceSoft=${i.priceSoft??null}
                  .listPriceHard=${i.listPriceHard??null}
                  .listPriceSoft=${i.listPriceSoft??null}
                  .promotion=${i.promotion??null}
                  .rarity=${String(i.rarity)}
                  .itemName=${D(e,i)}
                  .onPurchaseHard=${()=>this.buy(e,i,`hard`)}
                  .onPurchaseSoft=${()=>this.buy(e,i,`soft`)}
                ></purchase-button>`}
        </div>`})}
      ${this.renderPreview()}
    </div>`}};s([v({attribute:!1})],L.prototype,`cosmetics`,void 0),s([v({attribute:!1})],L.prototype,`flares`,void 0),s([v({attribute:!1})],L.prototype,`tracker`,void 0),s([v({attribute:!1})],L.prototype,`requestedItem`,void 0),s([v({attribute:!1})],L.prototype,`username`,void 0),s([v({attribute:!1})],L.prototype,`badge`,void 0),s([_()],L.prototype,`selected`,void 0),s([_()],L.prototype,`previewing`,void 0),L=s([m(`card-store-grid`)],L);var R=20,z=2e3,B=class extends e{constructor(...e){super(...e),this.amount=100,this.currentPlacement=()=>{try{return this.placement?.()}catch{return}},this.buy=async()=>{let e=this.currentPlacement(),t=De(await ye({kind:`custom_currency`,hardAmount:this.amount,...e?{placement:e}:{}}),`store.custom_currency_purchase_success`);t!==null&&await u(t)},this.activateListener={capture:!0,handleEvent:e=>{try{let t=e.target;if(!(t instanceof Element)||t.closest(`purchase-button`)===null)return;this.onActivate?.()}catch{}}}}createRenderRoot(){return this}clamp(e){return Number.isFinite(e)?Math.min(z,Math.max(R,Math.floor(e))):R}get priceDollars(){return(this.amount/20).toFixed(2)}onSlider(e){this.amount=this.clamp(Number(e.target.value))}onInputChange(e){this.amount=this.clamp(Number(e.target.value))}render(){let e=`$${this.priceDollars}`;return S`
      <article
        data-custom-currency-card
        data-cosmetic-shell
        data-cosmetic-rarity="common"
        style="background:linear-gradient(to top, rgba(80,80,80,0.55) 0%, rgba(15,15,20,0.85) 100%);border-color:rgba(255,255,255,0.15)"
        class="relative flex h-full w-full flex-col items-center overflow-visible rounded-xl border border-white/20 transition-all duration-200 ease-out hover:-translate-y-1 hover:z-10 hover:shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      >
        <span
          data-custom-currency-name
          class="w-full whitespace-normal break-words px-3 pt-3 text-center text-sm font-bold leading-tight text-white"
          >${t(`store.custom_amount`)}</span
        >

        <div
          data-cosmetic-main
          class="group relative flex w-full flex-col items-center gap-2 rounded-xl px-3 pb-3 pt-2"
        >
          <div
            data-custom-currency-preview
            class="relative flex w-full aspect-square flex-col items-center justify-center gap-1 overflow-hidden rounded-lg bg-white/5 p-2"
          >
            <plutonium-icon class="block shrink-0" .size=${64}></plutonium-icon>
            <label for="custom-plutonium-amount" class="sr-only"
              >${t(`store.plutonium_amount`)}</label
            >
            <input
              id="custom-plutonium-amount"
              type="number"
              class="custom-plutonium-input w-full min-w-0 max-w-24 text-center bg-black/30 border border-green-500/30 rounded px-1 py-0.5 text-lg font-black leading-none text-green-400 outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400/40"
              aria-label=${t(`store.plutonium_amount`)}
              min=${R}
              max=${z}
              step="1"
              .value=${String(this.amount)}
              @change=${this.onInputChange}
            />
            <span
              class="text-[10px] font-bold leading-none text-white/50 uppercase"
              >${t(`cosmetics.hard`)}</span
            >
            <span
              data-custom-currency-price
              class="pt-0.5 text-sm font-bold leading-none text-blue-300"
              >${e}</span
            >
          </div>

          <input
            type="range"
            class="w-full accent-green-500 cursor-pointer"
            aria-label=${t(`store.plutonium_amount`)}
            min=${R}
            max=${z}
            step="1"
            .value=${String(this.amount)}
            @input=${this.onSlider}
          />
        </div>

        <div
          data-cosmetic-action
          class="mt-auto w-full px-3 pb-3 pt-2"
          @click=${this.activateListener}
        >
          <purchase-button
            class="block w-full"
            .dollarPrice=${e}
            .onPurchaseDollar=${this.buy}
            .inlineCheckout=${{request:{kind:`custom_currency`,hardAmount:this.amount},amountCents:this.amount*5,successMessageKey:`store.custom_currency_purchase_success`,placement:this.currentPlacement}}
          ></purchase-button>
        </div>
      </article>
    `}};s([_()],B.prototype,`amount`,void 0),s([v({attribute:!1})],B.prototype,`placement`,void 0),s([v({attribute:!1})],B.prototype,`onActivate`,void 0),B=s([m(`custom-currency-card`)],B);var V=class extends e{constructor(...e){super(...e),this.cosmetics=null,this.userMeResponse=!1,this.mode=`select`,this.affiliateCode=null,this.search=``,this.effectType=null,this.tabbed=!1,this.focusedKey=null,this.activeType=C[0],this.activeNukeType=b[0],this.userSettings=new i,this.renderedItems=[],this.pages=new P(this),this._onChange=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),window.addEventListener(`${h}:${f}`,this._onChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`${h}:${f}`,this._onChange)}createRenderRoot(){return this}select(e,n,r){this.userSettings.setSelectedEffectName(e,n??void 0),r!==void 0&&window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:t(`inventory.selected_cosmetic`,{name:k(r)}),duration:2e3}})),this.requestUpdate()}effectiveEffectType(){return this.tabbed?this.activeType:this.effectType??this.activeType}activeSlot(){let e=this.effectiveEffectType();return e===`nukeExplosion`?this.activeNukeType:e}resolvedItems(){let e=this.resolvedCache;if(e?.cosmetics===this.cosmetics&&e.userMeResponse===this.userMeResponse&&e.affiliateCode===this.affiliateCode)return e.items;let t=y(this.cosmetics,this.userMeResponse,this.affiliateCode);return this.resolvedCache={cosmetics:this.cosmetics,userMeResponse:this.userMeResponse,affiliateCode:this.affiliateCode,items:t},t}emitActiveSlot(e=this.resolvedItems()){let t=this.effectiveEffectType(),n=this.activeSlot(),r=this.userSettings.getSelectedEffectName(n),i=r?e.find(e=>e.type===`effect`&&e.effectType===t&&e.cosmetic?.name===r&&this.slotForTile(t,e)===n)??null:null;this.onActiveSlotChange?.({effectType:t,slot:n,resolved:i})}selectEffectType(e){this.activeType=e;let t=this.resolvedItems();this.emitActiveSlot(t),this.emitVisiblePurchaseItems(t)}selectNukeType(e){this.activeNukeType=e;let t=this.resolvedItems();this.emitActiveSlot(t),this.emitVisiblePurchaseItems(t)}slotForTile(e,t){return e===`nukeExplosion`?this.nukeTypeOf(t)??this.activeNukeType:e}matchesSearch(e){let t=this.search.trim().toLowerCase();if(!t)return!0;let n=e.cosmetic?.name;return n?n.toLowerCase().includes(t)||Ae(`effects`,n).toLowerCase().includes(t):!1}itemsForType(e,t){let n=e.filter(e=>e.type===`effect`&&e.cosmetic!==null&&e.effectType===t&&this.matchesSearch(e));return this.mode===`purchase`?n.filter(e=>e.relationship===`purchasable`):n.filter(e=>e.relationship===`owned`)}visiblePurchaseItems(e){let t=this.tabbed?this.activeType:this.effectType;return(t?[t]:C).flatMap(t=>{let n=this.itemsForType(e,t);return t===`nukeExplosion`?n.filter(e=>this.nukeTypeOf(e)===this.activeNukeType):n})}emitVisiblePurchaseItems(e){this.mode===`purchase`&&this.onVisiblePurchaseItemsChange?.(this.visiblePurchaseItems(e??this.resolvedItems()))}updated(e){(e.has(`cosmetics`)||e.has(`userMeResponse`)||e.has(`affiliateCode`)||e.has(`mode`)||e.has(`search`)||e.has(`effectType`)||e.has(`tabbed`))&&this.emitVisiblePurchaseItems(this.renderedItems)}renderTile(e,t){if(this.mode===`purchase`)return S`<cosmetic-card
        data-store-product
        data-cosmetic-key=${t.key}
        class="block h-full min-w-0"
        showNewBadge
        .resolved=${t}
        state=${t.key===this.focusedKey?`focused`:`idle`}
        .onActivate=${()=>this.onPurchaseFocus?.(t)}
        .actionContent=${this.renderPurchaseAction?.(t)??E}
      ></cosmetic-card>`;let n=t.cosmetic?.name??null,r=this.userSettings.getSelectedEffectName(e);return S`<cosmetic-card
      .resolved=${t}
      state=${n===null&&r===null||n!==null&&r===n?`equipped`:`idle`}
      .onActivate=${()=>this.select(e,n,t)}
    ></cosmetic-card>`}nukeTypeOf(e){let t=e.cosmetic;return t&&be(t)?t.attributes.nukeType:null}renderNukeTypeTabBar(){return S`
      <div class="flex items-center justify-center gap-2 px-4 pt-3">
        ${b.map(e=>S`<button
            class="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-colors ${this.activeNukeType===e?`bg-blue-600 text-white`:`bg-white/5 text-white/50 hover:text-white/80 hover:bg-white/10`}"
            @click=${()=>this.selectNukeType(e)}
          >
            ${t(`effects.nukeType.${e}`)}
          </button>`)}
      </div>
    `}renderTabBar(){return S`
      <div
        class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b border-white/10 px-4"
      >
        ${C.map(e=>S`<button
            class="-mb-px max-w-full shrink-0 whitespace-normal border-b-2 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${this.activeType===e?`border-malibu-blue text-aquarius`:`border-transparent text-white/40 hover:text-white/70`}"
            @click=${()=>this.selectEffectType(e)}
          >
            ${t(`effects.type.${e}`)}
          </button>`)}
      </div>
    `}renderUnequip(){if(this.mode!==`select`||!this.tabbed&&this.effectType===null)return E;let e=this.activeSlot();return S`<div class="flex justify-end px-4 pt-3">
      <button
        type="button"
        data-effects-unequip
        ?disabled=${this.userSettings.getSelectedEffectName(e)===null}
        class="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
        @click=${()=>this.select(e,null)}
      >
        ${t(`inventory.unequip`)}
      </button>
    </div>`}render(){let e=this.resolvedItems();this.renderedItems=e;let n=this.tabbed?this.activeType:this.effectType,r=n?[n]:C,i=n===`nukeExplosion`,a=r.map(t=>{let n=this.itemsForType(e,t);return t===`nukeExplosion`&&(n=n.filter(e=>this.nukeTypeOf(e)===this.activeNukeType)),{type:t,items:n}}).filter(e=>e.items.length>0),o;o=a.length===0?n&&this.mode===`select`?S`<p
              data-effects-empty=${n}
              class="px-4 pt-4 pb-8 text-center text-sm font-medium text-white/60"
            >
              ${t(`inventory.no_owned_effects_of_type`,{type:t(`effects.type.${n}`)})}
            </p>`:n?S`<div class="p-4"></div>`:S`<div
                class="text-white/40 text-sm font-bold uppercase tracking-wider text-center py-8"
              >
                ${t(`store.no_effects`)}
              </div>`:S`
        <div class="flex flex-col gap-4 p-4">
          ${a.map(e=>{let r=this.pages.page(`effects-${e.type}`,`${this.mode}:${this.activeNukeType}:${this.search}`,e.items);return S`
              <div class="flex flex-col">
                ${n?E:S`<h3
                        class="text-white/70 text-sm font-black uppercase tracking-wider px-2 pb-2 mb-2 border-b border-white/10"
                      >
                        ${t(`effects.type.${e.type}`)}
                      </h3>`}
                ${!n&&e.type===`nukeExplosion`?this.renderNukeTypeTabBar():E}
                <div
                  data-effects-items
                  class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                >
                  ${r.items.map(t=>this.renderTile(this.slotForTile(e.type,t),t))}
                  ${r.more}
                </div>
              </div>
            `})}
        </div>
      `;let s=i?this.renderNukeTypeTabBar():E,c=this.renderUnequip();return this.tabbed?S`${this.renderTabBar()}${s}${c}${o}`:S`${s}${c}${o}`}};s([v({attribute:!1})],V.prototype,`cosmetics`,void 0),s([v({attribute:!1})],V.prototype,`userMeResponse`,void 0),s([v({type:String})],V.prototype,`mode`,void 0),s([v({attribute:!1})],V.prototype,`affiliateCode`,void 0),s([v({type:String})],V.prototype,`search`,void 0),s([v({type:String})],V.prototype,`effectType`,void 0),s([v({type:Boolean})],V.prototype,`tabbed`,void 0),s([v({attribute:!1})],V.prototype,`onActiveSlotChange`,void 0),s([v({attribute:!1})],V.prototype,`onPurchaseFocus`,void 0),s([v({attribute:!1})],V.prototype,`onVisiblePurchaseItemsChange`,void 0),s([v({attribute:!1})],V.prototype,`renderPurchaseAction`,void 0),s([v({type:String})],V.prototype,`focusedKey`,void 0),s([_()],V.prototype,`activeType`,void 0),s([_()],V.prototype,`activeNukeType`,void 0),V=s([m(`effects-grid`)],V);var H=class extends e{constructor(...e){super(...e),this.linked=null,this._onUserMe=e=>{this.linked=x(e.detail)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this._onUserMe);let e=c();e!==null&&(this.linked=x(e.response))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`userMeResponse`,this._onUserMe)}render(){return this.linked===!1?S`<div class="no-game-portal flex items-center">
      <button
        class="px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-200 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 cursor-pointer hover:bg-red-500/30"
        data-i18n="common.not_logged_in"
        @click=${()=>{window.showPage?.(`page-account`)}}
      >
        ${t(`common.not_logged_in`)}
      </button>
    </div>`:S``}};s([_()],H.prototype,`linked`,void 0),H=s([m(`not-logged-in-warning`)],H);var U=class extends e{constructor(...e){super(...e),this.pack=null,this.actionContent=E,this.portal=null,this.onKeyDown=e=>{e.key===`Escape`&&this.close()},this.relayPreview=e=>{e.stopPropagation(),this.openPreview(e.detail)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.portal=document.createElement(`div`),document.body.appendChild(this.portal),window.addEventListener(`keydown`,this.onKeyDown)}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown),this.portal&&=(me(S``,this.portal),this.portal.remove(),null),super.disconnectedCallback()}close(){this.dispatchEvent(new CustomEvent(`close`))}openPreview(e){M(e)&&this.dispatchEvent(new CustomEvent(`open-cosmetic-preview`,{bubbles:!0,composed:!0,detail:e}))}render(){return this.portal&&me(this.pack?this.renderOverlay(this.pack):S``,this.portal),S``}renderOverlay(e){let n=e.cosmetic,r=e.packItems??[];return S`<div
      class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
      @click=${e=>{e.target===e.currentTarget&&this.close()}}
      @open-cosmetic-preview=${this.relayPreview}
    >
      <div
        data-pack-contents
        role="dialog"
        aria-label=${n.displayName}
        class="relative mx-4 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          aria-label=${t(`common.close`)}
          @click=${()=>this.close()}
          class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-xl leading-none text-white/50 transition-all hover:bg-white/10 hover:text-white"
        >
          ×
        </button>
        <h2 class="mb-1 pr-8 text-lg font-bold text-white">
          ${n.displayName}
        </h2>
        ${n.description?S`<p class="mb-4 text-sm text-white/60">
                ${n.description}
              </p>`:S`<div class="mb-4"></div>`}
        ${r.length===0?S`<p class="py-6 text-center text-sm text-white/50">
                ${t(`store.pack_no_items`)}
              </p>`:S`<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                ${r.map(e=>S`<div
                      data-pack-contents-item=${e.key}
                      class="flex min-w-0 flex-col items-center gap-1"
                    >
                      <cosmetic-card
                        class="block w-full"
                        .resolved=${e}
                        .onActivate=${e=>this.openPreview(e)}
                      ></cosmetic-card>
                      <span
                        data-pack-contents-type
                        class="text-[10px] font-bold uppercase tracking-wider text-white/50"
                        >${Fe(e)}</span
                      >
                    </div>`)}
              </div>`}
        ${this.actionContent===E?E:S`<div data-pack-contents-action class="mx-auto mt-4 max-w-xs">
                ${this.actionContent}
              </div>`}
      </div>
    </div>`}};s([v({attribute:!1})],U.prototype,`pack`,void 0),s([v({attribute:!1})],U.prototype,`actionContent`,void 0),U=s([m(`pack-contents-dialog`)],U);var W=class extends e{constructor(...e){super(...e),this.tribeName=``,this.stats=null,this.loadSeq=0}createRenderRoot(){return this}updated(e){e.has(`tribeName`)&&this.tribeName!==``&&this.load(this.tribeName)}async load(e){let t=++this.loadSeq;this.stats=null;let n=await Oe(e);t===this.loadSeq&&(this.stats=n)}renderFigures(e){return S`<div class="grid grid-cols-2 gap-2">
      <div
        class="bg-surface rounded-lg border border-white/10 px-3 py-2 flex flex-col"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-white/40"
        >
          ${t(`store.tribe_stats_games`)}
        </span>
        <span class="font-mono text-lg text-white">
          ${e.gamesAppeared.toLocaleString()}
        </span>
      </div>
      <div
        class="bg-surface rounded-lg border border-white/10 px-3 py-2 flex flex-col"
        title=${t(`leaderboard_modal.tribes_reach_value_tooltip`,{count:e.playerReach.toLocaleString()})}
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-white/40"
        >
          ${t(`leaderboard_modal.tribes_reach`)}
        </span>
        <span class="font-mono text-lg text-white">
          ${e.playerReach.toLocaleString()}
        </span>
      </div>
    </div>`}renderStats(e){let n=A(e.window.start),r=A(e.window.end),i=n!==null&&r!==null?t(`store.tribe_stats_window`,{days:e.window.days,start:n,end:r}):t(`store.tribe_stats_window_short`,{days:e.window.days});return S`<div class="flex flex-col gap-4">
      <div class="flex items-center gap-2 text-sm">
        <span class="text-white/40 font-medium">
          ${t(`store.tribe_stats_owner`)}
        </span>
        <player-name
          class="min-w-0"
          .username=${e.ownerUsername}
          .publicId=${e.ownerPublicId}
        ></player-name>
      </div>
      <section class="flex flex-col gap-2">
        <h3 class="text-xs font-bold uppercase tracking-wider text-white/60">
          ${i}
        </h3>
        ${this.renderFigures(e.window)}
      </section>
      <section class="flex flex-col gap-2">
        <h3 class="text-xs font-bold uppercase tracking-wider text-white/60">
          ${t(`store.tribe_stats_lifetime`)}
        </h3>
        ${this.renderFigures(e.lifetime)}
      </section>
    </div>`}renderBody(){return this.stats===null?te():this.stats===!1?S`<p class="text-sm font-medium text-red-400">
        ${t(`store.tribe_stats_failed`)}
      </p>`:this.renderStats(this.stats)}renderBoostedBadge(){if(this.stats===null||this.stats===!1)return E;let e=this.stats.activeBoosts;return e===0?E:S`<span
      class="shrink-0 text-xs font-bold text-amber-300 bg-amber-400/10 border border-amber-400/20 rounded px-2 py-0.5"
    >
      ${t(`store.tribe_stats_boosted`,{multiplier:e+1})}
    </span>`}render(){return S`<div class="flex flex-col gap-4">
      ${o({titleContent:S`<span
          class="text-white text-xl font-bold tracking-wide break-words hyphens-auto min-w-0 inline-flex items-center gap-2"
        >
          ${this.stats!==null&&this.stats!==!1?this.stats.name:this.tribeName} ${this.renderBoostedBadge()}
        </span>`,onBack:()=>this.dispatchEvent(new CustomEvent(`back`)),ariaLabel:t(`common.back`),padded:!1,showDivider:!1})}
      ${this.renderBody()}
    </div>`}};s([v({attribute:!1})],W.prototype,`tribeName`,void 0),s([_()],W.prototype,`stats`,void 0),W=s([m(`tribe-stats-view`)],W);var G,He=100,K={pending:`active`,live:`active`,rejected:`rejected`,revoked:`rejected`},Ue={active:{labelKey:`store.tribe_status_active`,classes:`bg-green-500/20 text-green-300 border-green-500/30`},rejected:{labelKey:`store.tribe_status_rejected`,classes:`bg-red-500/20 text-red-300 border-red-500/30`}},q=G=class extends e{constructor(...e){super(...e),this.userMeResponse=!1,this.data=null,this.purchasing=!1,this.notice=null,this.tribeNamesConfig=null,this.boostingId=null,this.boostNotice=null,this.insufficientInfo=null,this.statsName=null,this.loadStarted=!1,this.submit=async e=>{if(e.preventDefault(),this.purchasing)return;let n=this.input?.value.trim()??``;if(n.length===0){this.notice={kind:`error`,text:t(`store.tribe_name_required`)};return}if(this.hardBalance<0){this.notice={kind:`error`,text:this.debtText(-this.hardBalance)};return}this.purchasing=!0,this.notice=null;let r=await xe(n);if(this.purchasing=!1,r.ok){this.input&&(this.input.value=``),this.notice={kind:`success`,text:t(`store.tribe_purchase_live`,{name:r.data.displayName})},await this.refreshAfterPurchase();return}if(r.code===`debt`){this.notice={kind:`error`,text:t(`store.pack_debt`,{debt:r.debt})},await this.refreshAfterPurchase();return}if(r.code===`insufficient_balance`){let e=await this.refreshAfterPurchase(),r=this.price;if(r===null||e===!1){this.notice={kind:`error`,text:t(`store.purchase_failed`)};return}let i=G.hardBalanceOf(e),a=G.balanceOutcome(i,r);if(a!==`shortfall`){this.notice={kind:`error`,text:a===`debt`?this.debtText(-i):t(`store.purchase_failed`)};return}this.showInsufficient(n,r,i);return}if(r.code===`duplicate`){this.notice={kind:`error`,text:t(`store.tribe_duplicate`)};return}if(r.code===`rate_limited`){let e=r.retryAfterSeconds;this.notice={kind:`error`,text:e&&e>0?t(`store.tribe_rate_limited`,{seconds:e}):t(`store.purchase_failed`)};return}this.notice={kind:`error`,text:G.refusalText(r)}},this.boost=async e=>{let n=this.tribeNamesConfig;if(n===null||this.boostingId!==null)return;let r=n.boostPriceHard;if(this.hardBalance<0){this.boostNotice={kind:`error`,text:this.debtText(-this.hardBalance)};return}if(this.hardBalance<r){this.showInsufficient(e.displayName,r,this.hardBalance);return}if(!await Te(t(`store.tribe_boost_confirm`,{name:e.displayName,price:r,days:n.boostDurationDays}),{heading:t(`store.tribe_boost_heading`),variant:`warning`}))return;this.boostingId=e.id,this.boostNotice=null;let i=await re(e.id,crypto.randomUUID());if(this.boostingId=null,i.ok){this.boostNotice={kind:`success`,text:t(`store.tribe_boost_success`,{name:e.displayName})},await this.refreshAfterPurchase();return}if(i.code===`debt`){this.boostNotice={kind:`error`,text:t(`store.pack_debt`,{debt:i.debt})},await this.refreshAfterPurchase();return}if(i.code===`insufficient_balance`){let n=await this.refreshAfterPurchase();if(n===!1){this.boostNotice={kind:`error`,text:t(`store.tribe_boost_failed`)};return}let i=G.hardBalanceOf(n),a=G.balanceOutcome(i,r);if(a!==`shortfall`){this.boostNotice={kind:`error`,text:a===`debt`?this.debtText(-i):t(`store.tribe_boost_failed`)};return}this.showInsufficient(e.displayName,r,i);return}if(i.code===`not_found`){this.boostNotice={kind:`error`,text:t(`store.tribe_boost_gone`)},await this.load();return}this.boostNotice={kind:`error`,text:t(`store.tribe_boost_failed`)}}}createRenderRoot(){return this}updated(){!this.loadStarted&&this.userMeResponse!==!1&&(this.loadStarted=!0,this.load())}async load(){let[e,t]=await Promise.all([Me(),ne()]);this.data=e,this.tribeNamesConfig=t?.tribeNames??null}get price(){return this.tribeNamesConfig?.priceHard??null}get hardBalance(){return this.userMeResponse===!1?0:this.userMeResponse.player.currency?.hard??0}async refreshAfterPurchase(){await this.load(),he();let e=await pe();return e===!1?!1:(document.dispatchEvent(new CustomEvent(`userMeResponse`,{detail:e,bubbles:!0,cancelable:!0})),e)}static hardBalanceOf(e){return e===!1?0:e.player.currency?.hard??0}static balanceOutcome(e,t){return e<0?`debt`:t-e<=0?`unexplained`:`shortfall`}static refusalText(e){switch(e.code){case`length`:return t(`store.tribe_name_length`,{min:e.min,max:e.max});case`invalid_charset`:return t(`store.tribe_name_charset`);case`invalid_no_letter`:return t(`store.tribe_name_no_letter`);case`not_allowed`:return t(`store.tribe_name_not_allowed`);default:return t(`store.purchase_failed`)}}debtText(e){return t(`store.pack_debt`,{debt:String(e)})}showInsufficient(e,n,r){this.insufficientInfo={currency:t(`cosmetics.hard`),shortfall:Math.max(1,n-r),item:e,canTopUp:!0}}renderLoginPrompt(){return S`<div
      class="flex flex-col items-center justify-center gap-4 py-16 text-center"
    >
      <p class="text-white/60 font-medium">
        ${t(`store.tribes_login_required`)}
      </p>
      <button
        class="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer"
        @click=${()=>window.showPage?.(`page-account`)}
      >
        ${t(`main.sign_in`)}
      </button>
    </div>`}renderPurchaseCard(){let e=this.price;return S`<section
      class="bg-surface rounded-xl border border-white/10 p-6 flex flex-col gap-3"
    >
      <h3 class="text-lg font-bold text-white">
        ${t(`store.tribes_purchase_heading`)}
      </h3>
      <p class="text-white/60 text-sm leading-relaxed">
        ${t(`store.tribes_purchase_description`)}
      </p>
      <form class="flex flex-col sm:flex-row gap-2" @submit=${this.submit}>
        <label for="tribe-name-input" class="sr-only"
          >${t(`store.tribe_name_placeholder`)}</label
        >
        <input
          id="tribe-name-input"
          type="text"
          maxlength=${He}
          placeholder=${t(`store.tribe_name_placeholder`)}
          class="flex-1 min-w-0 bg-black/30 border border-white/10 rounded px-3 py-2 text-white outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/40"
          ?disabled=${this.purchasing}
        />
        <button
          type="submit"
          class="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded px-4 py-2 whitespace-nowrap transition-colors cursor-pointer"
          ?disabled=${this.purchasing||e===null}
        >
          ${t(`store.purchase_tribe_button`)}
          ${e===null?``:S`<span class="flex items-center gap-1">
                  <plutonium-icon .size=${18}></plutonium-icon>${e}
                </span>`}
        </button>
      </form>
      ${this.notice?S`<p
              class="text-sm font-medium ${this.notice.kind===`success`?`text-green-400`:`text-red-400`}"
            >
              ${this.notice.text}
            </p>`:``}
    </section>`}renderBoostStatus(e){let n=e.activeBoosts??0;if(n===0)return E;let r=n===1?t(`store.tribe_boost_count`):t(`store.tribe_boost_count_plural`,{count:n}),i=e.boostExpiresAt?new Date(e.boostExpiresAt):null,a=i!==null&&!Number.isNaN(i.getTime())?i.toLocaleDateString(void 0,{month:`short`,day:`numeric`}):null;return S`<span class="text-xs text-amber-300 mt-0.5">
      ${r}${a?S` ·
            ${t(`store.tribe_boost_next_expiry`,{date:a})}`:``}
    </span>`}renderBoostButton(e){let n=this.tribeNamesConfig;return n===null||K[e.status]!==`active`?E:S`<button
      class="shrink-0 flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider rounded px-2.5 py-1.5 transition-colors cursor-pointer"
      ?disabled=${this.boostingId!==null}
      @click=${()=>this.boost(e)}
    >
      ${t(`store.tribe_boost_button`)}
      <span class="flex items-center gap-0.5 normal-case">
        <plutonium-icon .size=${14}></plutonium-icon>${n.boostPriceHard}
      </span>
    </button>`}renderStatsButton(e){return K[e.status]===`active`?S`<button
      class="shrink-0 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs font-bold uppercase tracking-wider rounded px-2.5 py-1.5 transition-colors cursor-pointer"
      @click=${()=>this.statsName=e.displayName}
    >
      ${t(`store.tribe_stats_button`)}
    </button>`:E}renderTribeRow(e){let n=Ue[K[e.status]];return S`<div
      class="flex items-center justify-between gap-3 bg-surface rounded-lg border border-white/10 px-4 py-3"
    >
      <div class="flex flex-col min-w-0">
        <span class="font-bold text-white truncate">${e.displayName}</span>
        ${this.renderBoostStatus(e)}
        ${e.reviewReason?S`<span class="text-xs text-white/50 mt-0.5"
                >${e.reviewReason}</span
              >`:``}
      </div>
      <div class="shrink-0 flex items-center gap-2">
        ${this.renderStatsButton(e)} ${this.renderBoostButton(e)}
        <span
          class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${n.classes}"
        >
          ${t(n.labelKey)}
        </span>
      </div>
    </div>`}renderList(){if(this.data===null)return te();if(this.data===!1)return S`<p
        class="text-white/40 text-sm font-bold uppercase tracking-wider text-center py-8"
      >
        ${t(`store.tribes_load_failed`)}
      </p>`;let e=[...this.data.names].sort((e,t)=>(t.activeBoosts??0)-(e.activeBoosts??0));return e.length===0?S`<p
        class="text-white/40 text-sm font-bold uppercase tracking-wider text-center py-8"
      >
        ${t(`store.no_tribes`)}
      </p>`:S`<div class="flex flex-col gap-2">
      ${e.map(e=>this.renderTribeRow(e))}
    </div>`}render(){return this.userMeResponse===!1?this.renderLoginPrompt():this.statsName===null?S`<div
      class="p-6 lg:p-8 flex flex-col gap-6 max-w-2xl mx-auto w-full"
    >
      ${this.renderPurchaseCard()}
      <section class="flex flex-col gap-3">
        <h3
          class="text-sm font-bold uppercase tracking-wider text-white/60 px-1"
        >
          ${t(`store.your_tribes_heading`)}
        </h3>
        ${this.boostNotice?S`<p
                class="text-sm font-medium px-1 ${this.boostNotice.kind===`success`?`text-green-400`:`text-red-400`}"
              >
                ${this.boostNotice.text}
              </p>`:``}
        ${this.renderList()}
      </section>
      <insufficient-currency-dialog
        .info=${this.insufficientInfo}
        @close=${()=>this.insufficientInfo=null}
      ></insufficient-currency-dialog>
    </div>`:S`<div
        class="p-6 lg:p-8 flex flex-col gap-6 max-w-2xl mx-auto w-full"
      >
        <tribe-stats-view
          .tribeName=${this.statsName}
          @back=${()=>this.statsName=null}
        ></tribe-stats-view>
      </div>`}};s([v({attribute:!1})],q.prototype,`userMeResponse`,void 0),s([_()],q.prototype,`data`,void 0),s([_()],q.prototype,`purchasing`,void 0),s([_()],q.prototype,`notice`,void 0),s([_()],q.prototype,`tribeNamesConfig`,void 0),s([_()],q.prototype,`boostingId`,void 0),s([_()],q.prototype,`boostNotice`,void 0),s([_()],q.prototype,`insufficientInfo`,void 0),s([_()],q.prototype,`statsName`,void 0),s([se(`#tribe-name-input`)],q.prototype,`input`,void 0),q=G=s([m(`tribes-panel`)],q);var We=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`});function Ge(e){return We.format(e/100)}function Ke(e){return ce.options.includes(e)}function qe(e){return e!==void 0&&l.options.includes(e)}var Je=`(min-width: 40rem)`,Ye=`(min-width: 80rem)`;function Xe(){return typeof window.matchMedia!=`function`||window.matchMedia(Ye).matches?4:window.matchMedia(Je).matches?3:2}function Ze(e){return new Date(e).toLocaleTimeString(void 0,{hour:`2-digit`,minute:`2-digit`})}var Qe=[`new`,`sale`,`patterns`,`flags`,`crowns`,`card`];function $e(e){if(e.startsWith(`crown:`))return`crowns`;if(e.startsWith(`flag:`))return`flags`;let t=e.split(`:`)[0];return Ne(t)?`card`:`patterns`}var et=15e3,tt=8;function J(e){let t=Date.now();return(e?.promotions??[]).some(e=>new Date(e.endsAt).getTime()<=t)}function Y(e){return e.find(e=>e.some(e=>p(e.cosmetic)?.kind===`flash`))}function X(e){return e.some(e=>p(e.cosmetic)!==null)}function Z(e){return e.some(e=>ie(e.cosmetic))}function nt(e){return Math.max(...e.map(e=>g(e.cosmetic)??0))}function rt(e){return e.map(e=>({group:e,until:nt(e)})).sort((e,t)=>t.until-e.until).map(({group:e})=>e)}function Q(e){let t=Y(e),n=e.filter(e=>e!==t);return[...t?[t]:[],...n.filter(X),...n.filter(e=>!X(e))]}var $=class extends d{constructor(...e){super(...e),this.routerName=`store`,this.cosmetics=null,this.affiliateCode=null,this.userMeResponse=!1,this.authSettled=!1,this.cosmeticsSubTab=`patterns`,this.requestedItem=null,this.inspected=null,this.previewingCosmetic=null,this.visibleGroups=[],this.openedPack=null,this.pages=new P(this),this.featuredVisible=!1,this.featuredRowLength=4,this.rowQueries=[],this.firstOnOpen=!1,this.dealRollover=null,this.shownFlashPromotionId=null,this.featuredNewGroups=[],this.onRowLengthChange=()=>{let e=Xe();e!==this.featuredRowLength&&(this.featuredRowLength=e,this.isModalOpen&&this.activeTab===`featured`&&(this.selectVisible(this.groupsForTab(this.activeTab)),this.requestUpdate()))},this.onUserMeEvent=e=>{let t=e;this.onUserMe(t.detail)},this.onOpenCosmeticPreview=e=>{let t=e,n=e.target;n?.closest?.(`pack-contents-dialog`)||this.trackClick(t.detail,n),this.previewingCosmetic=t.detail,this.requestUpdate()},this.rowObserver=null,this.saleEndTimer=null,this.saleEndAt=0,this.newEndTimer=null,this.newEndAt=0,this.saleRetryTimer=null,this.saleRefetchGeneration=0,this.catalogRequest=0,this.settledCatalogRequest=0,this.alignFrame=null,this.purchasablesCache=null,this.tracker=null,this.openSource=null,this.openCounted=!1,this.customAmountPlacement=()=>this.placementFor(this.querySelector(`custom-currency-card`)??this),this.trackCustomAmountClick=()=>{try{let e=this.customAmountPlacement();e&&this.tracker?.click(j,e)}catch{}}}cardBadge(){let e=this.userMeResponse===!1?null:this.userMeResponse.player.progress;return e?{level:e.level,prestige:e.prestige,legend:e.legend}:null}modalConfig(){return this.affiliateCode?{showScrollToTop:!0}:{showScrollToTop:!0,tabs:[...this.featuredVisible?[{key:`featured`,label:t(`store.featured`)}]:[],{key:`packs`,label:t(`store.packs`)},{key:`subscriptions`,label:t(`store.subscriptions`)},{key:`bundles`,label:t(`store.bundles`)},{key:`cosmetics`,label:t(`store.cosmetics`)},{key:`effects`,label:t(`store.effects`)},{key:`tribes`,label:t(`store.tribes`)}]}}open(e){this.isModalOpen||(this.cosmetics=je()??this.cosmetics,this.featuredRowLength=Xe(),this.featuredVisible=this.cosmetics===null||ee()||J(this.cosmetics)||this.featuredHasContent(),this.firstOnOpen=!0),super.open(e)}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.onUserMeEvent);let e=c();if(e!==null&&this.onUserMe(e.response),this.addEventListener(`open-cosmetic-preview`,this.onOpenCosmeticPreview),typeof ResizeObserver<`u`&&(this.rowObserver??=new ResizeObserver(()=>N(this)),this.rowObserver.observe(this)),typeof window.matchMedia==`function`){this.rowQueries=[Je,Ye].map(e=>window.matchMedia(e));for(let e of this.rowQueries)e.addEventListener(`change`,this.onRowLengthChange)}}disconnectedCallback(){document.removeEventListener(`userMeResponse`,this.onUserMeEvent),this.removeEventListener(`open-cosmetic-preview`,this.onOpenCosmeticPreview),this.rowObserver?.disconnect();for(let e of this.rowQueries)e.removeEventListener(`change`,this.onRowLengthChange);this.rowQueries=[],this.tracker?.dispose(),this.tracker=null,this.alignFrame!==null&&cancelAnimationFrame(this.alignFrame),this.alignFrame=null,this.clearNewEnd(),this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null,this.saleRetryTimer!==null&&clearTimeout(this.saleRetryTimer),this.saleRetryTimer=null,this.saleRefetchGeneration++,this.dealRollover=null,this.shownFlashPromotionId=null,this.requestUpdate(),super.disconnectedCallback()}updated(e){super.updated(e),this.observeProducts(),N(this),!(typeof requestAnimationFrame>`u`)&&(this.alignFrame??=requestAnimationFrame(()=>{this.alignFrame=null,N(this)}))}async onUserMe(e){this.userMeResponse=e,this.authSettled=!0,await this.loadCatalog(),this.selectVisible(this.groupsForTab(this.activeTab)),await this.refresh()}renderHeader(){let e=this.userMeResponse===!1?void 0:this.userMeResponse.player.currency;return o({title:t(`store.title`),onBack:()=>this.close(),ariaLabel:t(`common.back`),rightContent:S`<div class="flex items-center gap-4">
        ${e?S`<currency-display
                .hard=${e.hard}
                .soft=${e.soft}
              ></currency-display>`:``}
        <not-logged-in-warning></not-logged-in-warning>
      </div>`})}resolvedPurchasables(){let e=[this.cosmetics,this.userMeResponse,this.affiliateCode],t=this.purchasablesCache;if(t&&t.inputs.every((t,n)=>t===e[n]))return t.items;let n=this.resolvePurchasables();return this.purchasablesCache={inputs:e,items:n},n}resolvePurchasables(){return ue(this.cosmetics,this.userMeResponse,this.affiliateCode)}cosmeticsGroups(e){let t=this.resolvedPurchasables(),n=ae(t.filter(e=>e.type===`pattern`||e.type===`skin`)),r=t.filter(e=>e.type===`flag`).map(e=>[e]),i=t.filter(e=>e.type===`crown`).map(e=>[e]);if(e===`sale`||e===`new`){let a=t.filter(e=>e.type===`effect`||e.type===`cosmeticPack`).map(e=>[e]),o=[...n,...r,...i,...a];return e===`sale`?Q(o.filter(X)):rt(o.filter(Z))}return e===`card`?[]:Q(e===`flags`?r:e===`crowns`?i:n)}featuredSections(){let e=this.cosmeticsGroups(`sale`),t=Y(e),n=e=>new Set(e.flatMap(e=>e.map(e=>e.key))),r=n(t?[t]:[]),i=this.cosmeticsGroups(`new`).filter(e=>!e.some(e=>r.has(e.key))).slice(0,this.featuredRowLength),a=n(i);return{deal:t,new:i,sale:e.filter(e=>e!==t&&!e.some(e=>r.has(e.key)||a.has(e.key))).slice(0,this.featuredRowLength)}}featuredHasContent(){let e=this.featuredSections();return e.deal!==void 0||e.new.length>0||e.sale.length>0}ownedFlashDeal(){if(this.userMeResponse===!1)return null;for(let e of y(this.cosmetics,this.userMeResponse,null)){if(e.relationship!==`owned`)continue;let t=p(e.cosmetic);if(t?.kind!==`flash`)continue;let n=e.cosmetic.promotion?.id;if(n===void 0)continue;let r=ke(this.cosmetics,n);if(r!==null)return{name:r,endsAt:t.endsAt,promotionId:n}}return null}groupsForTab(e){if(this.affiliateCode)return ae(this.resolvedPurchasables().filter(e=>{let t=e.cosmetic;return t!==null&&`affiliateCode`in t&&t.affiliateCode===this.affiliateCode}));if(e===`cosmetics`){let e=this.cosmeticsGroups(this.cosmeticsSubTab);return e.length===0&&(this.cosmeticsSubTab===`sale`||this.cosmeticsSubTab===`new`)&&this.cosmetics!==null&&this.settledCatalogRequest===this.catalogRequest?(this.cosmeticsSubTab=`patterns`,this.cosmeticsGroups(`patterns`)):e}if(e===`featured`){let e=this.featuredSections();return this.featuredNewGroups=e.new,[...e.deal?[e.deal]:[],...e.new,...e.sale]}return e===`effects`?this.resolvedPurchasables().filter(e=>e.type===`effect`).map(e=>[e]):e===`packs`?this.resolvedPurchasables().filter(e=>e.type===`pack`).map(e=>[e]):e===`bundles`?y(this.cosmetics,this.userMeResponse,this.affiliateCode).filter(e=>e.type===`cosmeticPack`&&(e.relationship!==`blocked`||this.ownedPackItemNames(e).length>0)).map(e=>[e]):e===`subscriptions`?y(this.cosmetics,this.userMeResponse,this.affiliateCode).filter(e=>e.type===`subscription`&&(e.relationship===`purchasable`||e.relationship===`owned`)).map(e=>[e]):[]}inspect(e){this.inspected=e,this.requestUpdate()}activate(e){this.trackClick(e,this.productFor(e)),e.type===`cosmeticPack`&&(this.openedPack=e),M(e)&&(this.previewingCosmetic=e),this.inspect(e)}placementFor(e){let t=e.closest(`[data-featured-section]`)?.dataset.featuredSection;if(qe(t))return{kind:`featured`,section:t};if(e.closest(`[data-store-flash]`))return{kind:`flash`};if(this.affiliateCode)return{kind:`affiliate`};let n=this.activeTab;if(Ke(n))return n===`cosmetics`?{kind:`tab`,tab:n,subTab:this.cosmeticsSubTab}:{kind:`tab`,tab:n}}observeProducts(){if(!(this.tracker===null||typeof IntersectionObserver>`u`)){this.tracker.releaseDetached();for(let e of this.querySelectorAll(`[data-store-product][data-cosmetic-key]`)){let t=e.dataset.cosmeticKey,n=this.placementFor(e);t&&n&&this.tracker.observe(e,t,n)}}}productFor(e){for(let t of this.querySelectorAll(`[data-store-product][data-cosmetic-key]`)){let n=t;if(t.dataset.cosmeticKey===e.key||n.resolved?.key===e.key||n.variants?.some(t=>t.key===e.key))return t}return null}trackClick(e,t){try{let n=this.placementFor(t??this);n&&this.tracker?.click(e.key,n)}catch{}}closePack(){this.openedPack=null,this.requestUpdate()}reconcileInspection(e){let t=e.flat(),n=this.requestedItem;if(n!==null){let e=t.find(e=>Re(e.key,n));if(e!==void 0){this.requestedItem=null,this.inspected=e;return}}let r=t.find(e=>e.key===this.inspected?.key);this.inspected=r??e[0]?.[0]??null}selectVisible(e){this.visibleGroups=e,this.reconcileInspection(e)}onTabEnter(e){this.selectVisible(this.groupsForTab(e)),this.requestUpdate()}visibleCosmeticsSubTabs(){let e=this.cosmeticsGroups(`new`).length>0,t=this.cosmeticsGroups(`sale`).length>0,n=I(this.cosmetics).length>0;return Qe.filter(r=>r===this.cosmeticsSubTab||(r!==`new`||e)&&(r!==`sale`||t)&&(r!==`card`||n))}setCosmeticsSubTab(e){this.cosmeticsSubTab=e,this.selectVisible(this.cosmeticsGroups(e)),this.requestUpdate()}ownedPackItemNames(e){return r(e.cosmetic,this.userMeResponse).map(t=>{let n=Pe(t,e.packItems??[]);return n?k(n):t.name})}renderStatus(e,t=!1){return S`<span
      data-store-status
      class="mt-2 flex min-h-11 w-full items-center justify-center rounded-lg border px-2 py-1.5 text-center font-bold ${t?`border-white/15 bg-white/5 text-xs text-white/60`:`border-emerald-500/40 bg-emerald-500/15 text-base text-emerald-300`}"
      >${e}</span
    >`}renderCardAction(e,n){if(e.type===`subscription`&&e.relationship===`owned`)return this.renderStatus(t(`store.subscribed`));if(e.type===`cosmeticPack`){if(e.relationship===`owned`)return this.renderStatus(t(`store.pack_owned`));if(e.relationship===`blocked`)return this.renderStatus(t(`store.pack_partially_owned`,{items:this.ownedPackItemNames(e).join(`, `)}),!0)}return this.renderPurchaseAction(e,n)}renderCosmeticCards(e=this.visibleGroups,t=!1,n=`block h-full min-w-0`,r=`card`,i=!0){return S`${e.map(e=>{let a=e.find(e=>e.key===this.inspected?.key),o=a??e[0],s=i?this.renderCardAction(o,t):E;return S`<cosmetic-card
        data-store-product
        data-cosmetic-key=${e[0].key}
        class=${n}
        previewSize=${r}
        showNewBadge
        .resolved=${e[0]}
        .variants=${e.length>1||e[0].type===`pattern`||e[0].type===`skin`?e:[]}
        .activeVariantKey=${o.key}
        .actionContent=${s}
        state=${a?`focused`:`idle`}
        .onActivate=${e=>this.activate(e)}
        .onVariantActivate=${e=>this.inspect(e)}
      ></cosmetic-card>`})}`}renderPurchaseAction(e,n){let r=e.cosmetic,i=e.relationship===`purchasable`,a=i&&(e.type===`pack`||e.type===`subscription`)?r?.product??null:null,o=i&&e.type===`subscription`&&a===null?Ge(e.cosmetic.priceMonthly):``,s=i&&r?T(r,`hard`):null,c=i&&r?T(r,`soft`):null,l=()=>{try{return this.placementFor(this.productFor(e)??this)}catch{return}},u=t=>w(e,t,l()),d=e.type===`pack`&&a!==null&&r?.name!==void 0?we(a.price):null;return S`<purchase-button
      .product=${a}
      .dollarPrice=${o}
      .inlineCheckout=${d===null?null:{request:{kind:`currency_pack`,packName:r.name},amountCents:d,successMessageKey:`store.currency_pack_purchase_success`,placement:l}}
      .priceHard=${s?.price??null}
      .priceSoft=${c?.price??null}
      .listPriceHard=${s?.listPrice??null}
      .listPriceSoft=${c?.listPrice??null}
      .promotion=${r?.promotion??null}
      .rarity=${r?.rarity??`common`}
      .itemName=${k(e)}
      .dollarLabelKey=${e.type===`subscription`&&n?`store.switch_button`:``}
      .priceSuffix=${e.type===`subscription`?t(`store.price_per_month`):``}
      .onPurchaseDollar=${a||o?()=>u(`dollar`):void 0}
      .onPurchaseHard=${s===null?void 0:()=>u(`hard`)}
      .onPurchaseSoft=${c===null?void 0:()=>u(`soft`)}
    ></purchase-button>`}renderBrowserLayout(e,t=`grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4`){return S`<div data-store-browser class="grid grid-cols-1 gap-4 p-3">
      <div data-store-grid class=${t}>${e}</div>
    </div>`}renderBrowser(e,n){let r=this.pages.page(`store-grid`,`${this.affiliateCode??``}:${this.activeTab}:${this.cosmeticsSubTab}`,e),i=e.length===0?n.trailingContent?S``:S`<div
              class=${`${n.emptyClass??`col-span-full`} py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40`}
            >
              ${t(n.emptyTranslationKey)}
            </div>`:this.renderCosmeticCards(r.items,n.userHasSubscription,n.cardClass,n.previewSize);return this.renderBrowserLayout(S`${i}${r.more}${n.trailingContent??``}`,n.gridClass)}renderCosmeticsPanel(){let e=this.visibleCosmeticsSubTabs(),n=this.cosmeticsSubTab===`sale`?Y(this.visibleGroups):void 0,r=this.cosmeticsSubTab===`flags`?`store.no_flags`:this.cosmeticsSubTab===`crowns`?`store.no_crowns`:this.cosmeticsSubTab===`new`?`store.no_new_items`:this.cosmeticsSubTab===`sale`?`store.no_sale_items`:`store.no_skins`;return S`
      <div
        class="flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-white/10 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>button:first-of-type]:ms-auto [&>button:last-of-type]:me-auto"
      >
        ${e.map(e=>S`<button
            data-store-subtab=${e}
            class="-mb-px flex items-center gap-1.5 shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${this.cosmeticsSubTab===e?`border-malibu-blue text-aquarius`:`border-transparent text-white/40 hover:text-white/70`}"
            @click=${()=>this.setCosmeticsSubTab(e)}
          >
            ${e===`sale`?S`<span
                    class="h-2 w-2 rounded-full bg-aquarius shadow-[0_0_6px_var(--color-aquarius)]"
                    aria-hidden="true"
                  ></span>`:E}${t(e===`sale`?`store.on_sale`:e===`new`?`store.new_tab`:`store.${e}`)}
          </button>`)}
      </div>
      ${this.cosmeticsSubTab===`card`?S`<card-store-grid
              .cosmetics=${this.cosmetics}
              .flares=${this.userMeResponse===!1?[]:this.userMeResponse.player.flares??[]}
              .tracker=${this.tracker??null}
              .requestedItem=${this.requestedItem}
              .username=${this.userMeResponse===!1?``:this.userMeResponse.player.username??``}
              .badge=${this.cardBadge()}
              @requested-item-shown=${()=>this.requestedItem=null}
            ></card-store-grid>`:n?S`${this.renderFlashHero(n)}
              ${(()=>{let e=this.visibleGroups.filter(e=>e!==n);return e.length>0?this.renderBrowser(e,{emptyTranslationKey:r}):E})()}`:this.renderBrowser(this.visibleGroups,{emptyTranslationKey:r})}
      ${this.renderPackDialog()}
    `}renderFlashHero(e,n=!1){let r=e.map(e=>p(e.cosmetic)).find(e=>e!==null);if(!r)return S``;let i=e.find(e=>e.key===this.inspected?.key)??e[0],a=t(`store.flash_sale_hero_title`,{name:k(e[0]),percent:r.percentOff}),o=this.renderCosmeticCards([e],!1,void 0,`card`,!1),s=e=>S`<span
        class="flex items-baseline gap-2 rounded-lg bg-black/30 px-3 py-2 text-xs font-bold uppercase tracking-wider text-dawn-blue"
      >
        ${t(`store.flash_ends_in`)}
        <sale-countdown
          class="${e} font-black normal-case tracking-normal tabular-nums text-white"
          format="clock"
          .endsAt=${r.endsAt}
        ></sale-countdown>
      </span>`;return n?S`<section
        data-featured-section="deal"
        class="mx-3 mt-3 flex min-h-56 flex-row items-center gap-4 rounded-xl border border-aquarius/50 bg-gradient-to-br from-deep-navy via-deep-navy to-malibu-blue/50 p-4 shadow-[0_0_28px_rgba(63,169,245,0.25)] sm:min-h-72 sm:items-stretch"
      >
        <div class="w-32 shrink-0 sm:w-52">${o}</div>
        <div
          class="flex min-w-0 flex-1 flex-col items-start justify-center gap-2 sm:gap-3"
        >
          <span
            class="text-xs font-black uppercase tracking-widest text-aquarius sm:text-sm"
          >
            ${t(`store.flash_sale`)}
          </span>
          <span class="text-lg font-black leading-tight text-white sm:text-2xl"
            >${a}</span
          >
          <span class="hidden max-w-sm text-sm text-dawn-blue sm:block"
            >${t(`store.flash_sale_hero_body`)}</span
          >
          <div
            data-store-flash-buy
            class="w-full max-w-xs [&_button]:min-h-11 [&_button]:text-lg sm:[&_button]:min-h-14 sm:[&_button]:text-2xl [&_s]:text-sm [&_s]:text-white/75 sm:[&_s]:text-base"
          >
            ${this.renderCardAction(i,!1)}
          </div>
          ${s(`text-xl sm:text-2xl`)}
          <span data-featured-deal-at class="text-xs text-dawn-blue"
            >${t(`store.featured_next_deal_at`,{time:Ze(r.endsAt)})}</span
          >
        </div>
      </section>`:S`<section
      data-store-flash
      class="mx-3 mt-3 flex flex-col items-center gap-4 rounded-xl border border-aquarius/50 bg-gradient-to-br from-deep-navy via-deep-navy to-malibu-blue/50 p-4 shadow-[0_0_28px_rgba(63,169,245,0.25)] sm:flex-row sm:items-stretch"
    >
      <div class="w-44 shrink-0 sm:w-52">${o}</div>
      <div
        class="flex flex-1 flex-col items-center justify-center gap-3 text-center sm:items-start sm:text-left"
      >
        <span
          class="flex items-center gap-1.5 text-sm font-black uppercase tracking-widest text-aquarius"
        >
          ${t(`store.flash_sale`)}
        </span>
        <span class="text-2xl font-black leading-tight text-white"
          >${a}</span
        >
        <span class="max-w-sm text-sm text-dawn-blue"
          >${t(`store.flash_sale_hero_body`)}</span
        >
        <!-- The price, and the way to pay it, beside the offer at full size
             rather than small on the card: the card above carries none. -->
        <div
          data-store-flash-buy
          class="w-full max-w-xs [&_button]:min-h-14 [&_button]:text-2xl [&_s]:text-base [&_s]:text-white/75"
        >
          ${this.renderCardAction(i,!1)}
        </div>
        ${s(`text-2xl`)}
      </div>
    </section>`}renderFeatured(){if(this.cosmetics===null)return this.catalogRequest>0&&this.settledCatalogRequest===this.catalogRequest?this.renderFeaturedError():this.renderFeaturedLoading();let e=this.featuredSections(),n=this.renderFeaturedDeal(e.deal);return n===E&&e.new.length===0&&e.sale.length===0?this.catalogRequest!==this.settledCatalogRequest||this.saleRetryTimer!==null?this.renderFeaturedLoading():S`<div
        data-featured-empty
        class="py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40"
      >
        ${t(`store.featured_empty`)}
      </div>`:S`<div data-featured class="pb-3">
        ${n} ${this.renderFeaturedRow(`new`,e.new)}
        ${this.renderFeaturedRow(`sale`,e.sale)}
      </div>
      ${this.renderPackDialog()}`}renderFeaturedDeal(e){let n=e===void 0?this.ownedFlashDeal():null;if(e===void 0&&n===null&&this.dealRollover!==null){let e=this.dealRollover.height;return S`<div
        data-featured-section="deal"
        data-featured-rollover
        style=${e===null?E:`height: ${e}px`}
        class="mx-3 mt-3 flex flex-col items-center justify-center rounded-xl bg-white/5 ${e===null?`min-h-56 sm:min-h-72`:``}"
      >
        <div
          class="h-28 w-full max-w-md animate-pulse rounded-lg bg-white/5"
        ></div>
        <p
          class="mt-3 text-sm font-bold uppercase tracking-wider text-white/40"
        >
          ${t(`store.featured_next_deal_loading`)}
        </p>
      </div>`}return e===void 0?n===null?E:(this.shownFlashPromotionId=n.promotionId,S`<div
        data-featured-section="deal"
        data-featured-deal-owned
        class="mx-3 mt-3 flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm sm:flex-row sm:items-center sm:gap-3"
      >
        <span class="min-w-0 font-semibold text-dawn-blue sm:flex-1"
          >${t(`store.featured_deal_owned`,{name:n.name})}</span
        >
        <span
          class="flex flex-wrap items-baseline gap-x-2 text-xs font-bold uppercase tracking-wider text-dawn-blue"
        >
          ${t(`store.featured_next_deal_in`)}
          <sale-countdown
            class="text-base font-black normal-case tracking-normal tabular-nums text-white"
            format="clock"
            .endsAt=${n.endsAt}
          ></sale-countdown>
          <span data-featured-deal-at class="font-semibold normal-case"
            >${t(`store.featured_next_deal_at`,{time:Ze(n.endsAt)})}</span
          >
        </span>
      </div>`):(this.shownFlashPromotionId=e.map(e=>e.cosmetic?.promotion?.id).find(e=>e!==void 0)??null,this.renderFlashHero(e,!0))}renderFeaturedRow(e,n){if(n.length===0)return E;let r=`store-featured-${e}-heading`;return S`<div data-featured-section=${e}>
      <div
        class="mx-3 mt-4 flex items-center justify-between gap-3 border-b border-white/10 pb-2"
      >
        <h3
          id=${r}
          class="text-sm font-black uppercase tracking-wider text-white/70"
        >
          ${t(e===`new`?`store.new_tab`:`store.on_sale`)}
        </h3>
        <button
          data-featured-see-all=${e}
          aria-describedby=${r}
          class="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-white/10"
          @click=${()=>this.openCosmeticsSubTab(e)}
        >
          ${t(`store.see_all`)}
        </button>
      </div>
      <div
        data-featured-grid
        class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 xl:grid-cols-4"
      >
        ${n.map(e=>this.renderCosmeticCards([e],!1,`block h-full min-w-0`))}
      </div>
    </div>`}renderFeaturedLoading(){let e=e=>e===2?`hidden sm:block`:e===3?`hidden xl:block`:``;return S`<div data-featured-loading aria-busy="true">
      <span class="sr-only">${t(`common.loading`)}</span>
      <div
        class="mx-3 mt-3 min-h-56 animate-pulse rounded-xl bg-white/5 sm:min-h-72"
      ></div>
      <div class="mx-3 mt-4 h-6 w-32 animate-pulse rounded bg-white/5"></div>
      <div class="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 xl:grid-cols-4">
        ${[0,1,2,3].map(t=>S`<div
              class="${e(t)} aspect-square animate-pulse rounded-xl bg-white/5"
            ></div>`)}
      </div>
    </div>`}renderFeaturedError(){return S`<div
      data-featured-error
      class="flex flex-col items-center gap-4 p-8 text-center text-red-300"
    >
      <p>${t(`store.load_failed`)}</p>
      <button
        data-featured-retry
        class="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white"
        @click=${()=>void this.retryCatalog()}
      >
        ${t(`store.retry`)}
      </button>
    </div>`}async retryCatalog(){let e=this.loadCatalog();this.requestUpdate(),await e,this.selectVisible(this.groupsForTab(this.activeTab)),this.requestUpdate()}renderEffectGrid(){return S`<effects-grid
      mode="purchase"
      tabbed
      .cosmetics=${this.cosmetics}
      .userMeResponse=${this.userMeResponse}
      .affiliateCode=${this.affiliateCode}
      .focusedKey=${this.inspected?.key??null}
      .onPurchaseFocus=${e=>this.activate(e)}
      .renderPurchaseAction=${e=>this.renderPurchaseAction(e,!1)}
      .onVisiblePurchaseItemsChange=${e=>{this.selectVisible(e.map(e=>[e])),this.requestUpdate()}}
    ></effects-grid>`}renderPackGrid(){return this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_packs`,trailingContent:S`<custom-currency-card
        data-store-product
        data-cosmetic-key=${j}
        class="block w-[calc(50%-0.5rem)] max-w-48 shrink-0 sm:w-48"
        .placement=${this.customAmountPlacement}
        .onActivate=${this.trackCustomAmountClick}
      ></custom-currency-card>`,gridClass:`flex flex-wrap items-stretch justify-center content-start gap-4 p-4 sm:p-8`,cardClass:`block w-[calc(50%-0.5rem)] max-w-48 shrink-0 sm:w-48`,emptyClass:`w-full py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40`})}renderBundleGrid(){return S`${this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_bundles`})}${this.renderPackDialog()}`}renderPackDialog(){return!this.openedPack||this.previewingCosmetic?``:S`<pack-contents-dialog
      .pack=${this.openedPack}
      .actionContent=${this.renderCardAction(this.openedPack,!1)}
      @close=${()=>this.closePack()}
    ></pack-contents-dialog>`}renderSubscriptionGrid(){let e=this.userMeResponse!==!1&&Ce(this.userMeResponse.player)!==null,t=this.visibleGroups.length===1;return this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_subscriptions`,userHasSubscription:e,gridClass:`flex flex-wrap items-stretch justify-center content-start gap-4 p-4 sm:p-8`,cardClass:t?`block w-full max-w-xs shrink-0`:`block w-[calc(50%-0.5rem)] max-w-48 shrink-0 sm:w-48`,previewSize:t?`detail`:`card`,emptyClass:`w-full py-8 text-center text-sm font-bold uppercase tracking-wider text-white/40`})}renderSaleBanner(){let e=Se(this.cosmetics);this.scheduleSaleEnd(e),this.scheduleNewEnd();let t=ve(e,this.cosmetics,this.resolvedPurchasables());return t.length===0?``:S`<sale-banner
      class="block px-3 pt-2"
      .sales=${t}
      .cosmetics=${this.cosmetics}
      @open-sale=${()=>this.openCosmeticsSubTab(`sale`)}
    ></sale-banner>`}openCosmeticsSubTab(e){this.cosmeticsSubTab=e,this.activeTab===`cosmetics`?this.setCosmeticsSubTab(e):this.setActiveTab(`cosmetics`)}scheduleSaleEnd(e){let t=Date.now(),n=this.saleEndTimer!==null&&this.saleEndAt<=t;if(this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null,!this.isModalOpen||!n&&e.length===0)return;let r=n?t:Math.min(...e.map(e=>new Date(e.endsAt).getTime()));this.saleEndAt=r;let i=Math.min(Math.max(r-t,0),2**31-1);this.saleEndTimer=setTimeout(()=>{this.saleEndTimer=null,this.beginDealRollover(),this.refetchAfterSaleEnd(0)},i)}beginDealRollover(){if(!this.isModalOpen||this.affiliateCode!==null)return;let e=Date.now();if(!(this.cosmetics?.promotions??[]).some(t=>t.kind===`flash`&&new Date(t.endsAt).getTime()<=e&&t.id===this.shownFlashPromotionId))return;let t=this.querySelector(`[data-featured-section="deal"]`);this.dealRollover={height:t?t.getBoundingClientRect().height:null},this.requestUpdate()}endDealRollover(){this.dealRollover!==null&&(this.dealRollover=null,this.shownFlashPromotionId=null,this.requestUpdate())}scheduleNewEnd(){let e=Date.now(),t=this.newEndTimer!==null&&this.newEndAt<=e||this.activeTab===`cosmetics`&&this.cosmeticsSubTab===`new`&&this.affiliateCode===null&&this.visibleGroups.some(e=>!Z(e))||this.activeTab===`featured`&&this.affiliateCode===null&&this.featuredNewGroups.some(e=>!Z(e));if(!this.isModalOpen){this.clearNewEnd();return}let n=this.resolvedPurchasables().flatMap(t=>{let n=g(t.cosmetic);return n!==null&&n>e?[n]:[]});if(!t&&n.length===0){this.clearNewEnd();return}let r=t?0:Math.min(Math.min(...n)-e,2**31-1);!t&&this.newEndTimer!==null&&this.newEndAt===e+r||(this.clearNewEnd(),this.newEndAt=e+r,this.newEndTimer=setTimeout(()=>{this.newEndTimer=null,(this.activeTab===`cosmetics`||this.activeTab===`featured`)&&this.affiliateCode===null&&this.selectVisible(this.groupsForTab(this.activeTab));for(let e of this.querySelectorAll(`cosmetic-card`))e.requestUpdate();this.requestUpdate()},r))}clearNewEnd(){this.newEndTimer!==null&&clearTimeout(this.newEndTimer),this.newEndTimer=null}async loadCatalog(){let e=++this.catalogRequest;try{return await this.fetchCatalog(e)}finally{e===this.catalogRequest&&(this.settledCatalogRequest=e)}}async fetchCatalog(e){let t=await ne();return e===this.catalogRequest&&(this.cosmetics=t??this.cosmetics,this.dealRollover!==null&&(this.featuredSections().deal!==void 0||this.ownedFlashDeal()!==null)&&this.endDealRollover()),t}async refetchAfterSaleEnd(e){let t=this.saleRefetchGeneration;a();let n=await this.loadCatalog();!this.isModalOpen||t!==this.saleRefetchGeneration||(this.selectVisible(this.groupsForTab(this.activeTab)),this.requestUpdate(),(n===null||J(this.cosmetics))&&e<tt?(this.saleRetryTimer!==null&&clearTimeout(this.saleRetryTimer),this.saleRetryTimer=setTimeout(()=>{this.saleRetryTimer=null,this.refetchAfterSaleEnd(e+1)},et)):this.endDealRollover())}renderHeaderSlot(){return S`${this.renderHeader()} ${this.renderSaleBanner()}
    ${this.previewingCosmetic?S`<cosmetic-preview-modal
            .resolved=${this.previewingCosmetic}
            @close-preview=${()=>{this.previewingCosmetic=null,this.requestUpdate()}}
          ></cosmetic-preview-modal>`:``}`}renderBody(e){if(this.affiliateCode)return this.renderAffiliateGrid();switch(e){case`featured`:return this.featuredVisible?this.renderFeatured():this.renderPackGrid();case`cosmetics`:return this.renderCosmeticsPanel();case`bundles`:return this.renderBundleGrid();case`effects`:return this.renderEffectGrid();case`subscriptions`:return this.renderSubscriptionGrid();case`tribes`:return this.renderTribeGrid();default:return this.renderPackGrid()}}renderTribeGrid(){return this.authSettled?S`<tribes-panel
      .userMeResponse=${this.userMeResponse}
    ></tribes-panel>`:S``}renderAffiliateGrid(){return this.renderBrowser(this.visibleGroups,{emptyTranslationKey:`store.no_affiliate_items`})}async onOpen(e){this.tracker??=new Le,this.tracker.beginPageView(),this.noteOpenSource(e),fe();let t=typeof e?.affiliateCode==`string`?e.affiliateCode:null;this.affiliateCode=t,this.requestedItem=typeof e?.item==`string`?e.item:null,this.requestedItem!==null&&(this.cosmeticsSubTab=$e(this.requestedItem)),(e?.sub===`sale`||e?.sub===`new`)&&(this.cosmeticsSubTab=e.sub),e?.sub===`card`&&(this.cosmeticsSubTab=`card`),this.chooseOpeningTab(e,t),(oe()||this.cosmetics===null)&&await this.loadCatalog(),J(this.cosmetics)&&this.refetchAfterSaleEnd(0),this.selectVisible(this.groupsForTab(this.activeTab)),await this.refresh()}chooseOpeningTab(e,t){let n=this.firstOnOpen;if(this.firstOnOpen=!1,t===null){let t=this.modalConfig().tabs??[],r=typeof e?.tab==`string`&&t.some(t=>t.key===e.tab),i=typeof e?.sub==`string`||typeof e?.item==`string`;!r&&i?n?this.activeTab=`cosmetics`:this.setActiveTab(`cosmetics`):!r&&n&&(this.activeTab=this.featuredVisible?`featured`:`packs`)}this.activeTab===`featured`&&!this.featuredVisible&&(this.activeTab=`packs`)}noteOpenSource(e){if(this.openCounted){e?.from!==void 0&&queueMicrotask(()=>this.dropFromParam());return}try{let t=this.openSource!==null;if((!t||e!==void 0)&&(this.openSource=Ie(e)),t)return;queueMicrotask(()=>{this.openSource===null||this.openCounted||(this.openCounted=!0,this.tracker?.open(this.openSource),this.dropFromParam())})}catch{}}dropFromParam(){try{n.syncArgs(this.routerName,{from:``})}catch{}}onClose(){this.openSource=null,this.openCounted=!1,this.tracker?.flush(),this.dealRollover=null,this.shownFlashPromotionId=null,this.saleEndTimer!==null&&clearTimeout(this.saleEndTimer),this.saleEndTimer=null,this.clearNewEnd(),this.saleRetryTimer!==null&&clearTimeout(this.saleRetryTimer),this.saleRetryTimer=null,this.saleRefetchGeneration++;for(let e of this.querySelectorAll(`inline-checkout`))e.closeCardModal();this.querySelector(`card-store-grid`)?.closePreview(),this.affiliateCode=null,this.openedPack=null,this.previewingCosmetic=null,this.pages.reset(),this.requestedItem=null,this.selectVisible(this.groupsForTab(this.activeTab))}async refresh(){this.requestUpdate()}};s([_()],$.prototype,`authSettled`,void 0),$=s([m(`store-modal`)],$);export{$ as StoreModal,Ee as saleCoversEverything,Q as saleFirst,$e as subTabForItem};